from datetime import datetime
from sqlalchemy.orm import Session
from apscheduler.schedulers.background import BackgroundScheduler
from db.models.appointment import Appointment
from db.models.user import User
from db.models.doctor import Doctor
from db.models.patient_tracker import HealthTracker
from db.models.ai_insight import AIInsight

import json
from typing import Annotated
from fastapi import Depends
from db.dependency import get_db

from routers.doctor import get_patient_conditions, get_patient_medications

from utils.medgemma import call_medgemma_analysis
db_dependency = Annotated[Session, Depends(get_db)]

def delete_expired_appointment(db: db_dependency):
    now = datetime.now()
    db.query(Appointment).filter(Appointment.end_time < now).delete()
    db.commit()



def generate_aiinsight(db: Session):
    # Step 1: Get all users
    users = db.query(User).filter(User.is_active_tracker==True).all()

    all_insights = []

    for user in users:

        # Step 3: Get the latest health record
        health_record = (
            db.query(HealthTracker)
            .filter(HealthTracker.patient_id == user.id)
            .order_by(HealthTracker.recorded_at.desc())
            .first()
        )

        # Step 4: Get current diagnosis/condition
        conditions = get_patient_conditions(user.fhir_patient_id)

        # Step 5: Get active medications
        medications = get_patient_medications(user.fhir_patient_id)

        # Step 6: Structure the insight for AI

        # Build structured insight payload
        insight_payload = {
            "health_record": health_record.to_dict() if health_record else None,
            "diagnosis": [d.to_dict() for d in conditions],
            "medications": [m.to_dict() for m in medications]
        }

        # Step 2: Generate doctor-focused analysis
        doctor_prompt = (
            "You are a medical AI assistant. Given the following patient data, "
            "produce a detailed medical analysis for a doctor. Include possible differential diagnoses, "
            "risk factors, and any relevant treatment considerations.\n\n"
            f"Patient Data: {json.dumps(insight_payload)}"
        )
        doctor_insight = call_medgemma_analysis(prompt=doctor_prompt)

        # Step 3: Generate patient-focused analysis
        patient_prompt = (
            "You are a medical AI assistant. Given the following patient data, "
            "produce an easy-to-understand health summary for the patient. "
            "Avoid medical jargon, and provide practical next steps.\n\n"
            f"Patient Data: {json.dumps(insight_payload)}"
        )
        patient_insight = call_medgemma_analysis(prompt=patient_prompt)

        # Step 4: Store both results
        all_insights.append({
            "patient_id": user.id,
            "doctor_analysis": doctor_insight,
            "patient_analysis": patient_insight
        })

    return all_insights


scheduler = BackgroundScheduler()
#scheduler.add_job(delete_expired_appointment, 'interval', minutes = 5)
scheduler.add_job(generate_aiinsight, 'interval', days = 7)

scheduler.start()