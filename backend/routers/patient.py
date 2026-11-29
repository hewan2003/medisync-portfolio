from fastapi import Depends, HTTPException, APIRouter, Request, Response, Query
from starlette import status
from typing import Annotated, Optional, List
import requests
from datetime import date, datetime, timedelta

from db.models.unavailable_slot import UnavailableSlot
from db.models.appointment import Appointment
from db.models.doctor import Doctor
from db.models.user import User
from db.models.patient_tracker import HealthTracker
from db.models.hospital import Hospital
from db.setup_db import SessionLocal
from db.dependency import get_db

from sqlalchemy.orm import Session
from sqlalchemy import or_

from schemas.appointment import AppointmentResponse, AppointmentCreate
from schemas.tracker import TrackerCreate
from schemas.user import DoctorOut

from routers.auth import get_user
from utils.fhir import update_patient_fhir, FHIR_BASE_URL, get_auth_headers

from pydantic import BaseModel
from typing import Optional

class DoctorInfo(BaseModel):
    name: str
    specialty: str
    rating: float
    yearsExperience: int
    image: Optional[str] = None

class AppointmentInfo(BaseModel):
    id: int
    doctor: DoctorInfo
    appointment: dict
    location: str
    notes: Optional[str] = None


router = APIRouter(prefix='/patient', tags=['Patient'])

db_dependency = Annotated[Session, Depends(get_db)]

@router.post('/make_my_doctor/{doctor_id}')
def make_my_doctor(doctor_id: int, request: Request, db: db_dependency):

    user = request.state.user

    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Unauthorized')
    
    user_id = user['id']

    user = db.query(User).filter(User.id == user_id).first()

    if not User:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail= 'User not found')
    
    doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()

    if not doctor:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail = 'Doctor not found')
    
    if user in doctor.patients:
        return {'message': 'Doctor already assigned to patient'}
    
    doctor.patients.append(user)

    db.commit()

    return {'message': 'doctor assigned to patient'}

@router.put('/detail')
async def update_detail( request: Request, db: db_dependency):

    user = request.state.user

    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Unauthorized')
    
    user_id = user['id']

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='User not found')
    
    patient_id = user.fhir_patient_id
    

    #info = await request.json()

    info= {
        "first": "Hewan",
        "last": "Gete",
        "phone": "0506980713",
        "gender": "female",
        "birthdate": "2003-07-01",
        "address": "American University of Ras Al Khaimah, RAK, UAE"
    }

    fhir_patient = {
            "resourceType": "Patient",
            "id": patient_id,
            "name": [{
                "use": "official",
                "family": info['last'],
                "given": [info['first']]
            }],
            "telecom": [{
                "system": "phone",
                "value": info['phone'],
                "use": "mobile"
            }],
            "gender": info['gender'],
            "birthDate": info['birthdate'],
            "address": [{
                "text": info['address']
            }]
        }

    response = update_patient_fhir(patient_id, fhir_patient)

    if response.status_code in (200, 201):
        return {"message": "FHIR patient updated successfully"}
    else:
        print('reponse detail:', response.text)
        return {"error": "Update failed", "details": response.text}

@router.get('/record')
def get_my_record(request: Request, db: db_dependency):
    user = request.state.user

    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='User not found')
    
    patient_id = user['id']

    patient = db.query(User).filter(User.id == patient_id).first()

    patient_fhir_id= patient.fhir_patient_id

    
    enc_resp = requests.get(f"{FHIR_BASE_URL}/Encounter?subject=Patient/{patient_fhir_id}", headers=get_auth_headers())

    if not enc_resp.ok:
        raise HTTPException(status_code=500, detail="Failed to fetch encounters")

    return enc_resp.json()

@router.get('record/encounter/{encouter_id}')
def get_encounter_documents(encounter_id: str, request:Request, db: db_dependency):
    #this route needs proctection: a check if the user is indeed checking its own record
    resource_types = ['Condition', 'MedicationRequest', 'DiagnosticReport', 'CarePlan', 'Observation']
    results = {}
    headers = get_auth_headers()
    for rtype in resource_types:
        url = f"{FHIR_BASE_URL}/{rtype}?encounter={encounter_id}"
        resp = requests.get(url, headers=headers)
        results[rtype] = [entry['resource'] for entry in resp.json().get('entry', [])]

    return results



@router.post("/", response_model=AppointmentResponse)
def book_appointment(
    data: AppointmentCreate,
    db: Session = Depends(get_db),
    current_patient=Depends(get_user)
):
    existing = db.query(UnavailableSlot).filter_by(
        doctor_id=data.doctor_id,
        date=data.date,
        start_time=data.start_time,
        end_time=data.end_time
    ).first()

    if existing:
        raise HTTPException(status_code=400, detail="Slot not available")

    appointment = Appointment(
        doctor_id=data.doctor_id,
        patient_id=current_patient.id,
        date=data.date,
        start_time=data.start_time,
        end_time=data.end_time,
        type = data.type,
        note =data.note
    )

    url = appointment.generate_meeting_name()
    appointment.meeting_name= url
    db.add(appointment)

    # Mark as unavailable
    blocked = UnavailableSlot(
        doctor_id=data.doctor_id,
        date=data.date,
        start_time=data.start_time,
        end_time=data.end_time
    )
    db.add(blocked)

    db.commit()
    db.refresh(appointment)
    make_my_doctor(data.doctor_id)
    return appointment


@router.post('/tracker')
def update_tracker(data: TrackerCreate,
                   db: db_dependency,
                   current_user = Depends(get_user)):
    new_rec = HealthTracker(
        patient_id=current_user.id,  # using model attribute
        systolic_bp=data.systolic_bp,
        diastolic_bp=data.diastolic_bp,
        blood_sugar=data.blood_sugar
    )
    db.add(new_rec)
    db.commit()
    db.refresh(new_rec)
    return new_rec


@router.get('/tracker')
def get_healthtracker(db: db_dependency, current_user = Depends(get_user)):
    patient_id = current_user.id  # consistent access

    health_record = db.query(HealthTracker).filter(
        HealthTracker.patient_id == patient_id,
    ).all()

    return health_record

@router.get('/tracker/weekly')
def get_weekly_healthtracker(db: db_dependency, current_user = Depends(get_user)):
    patient_id = current_user.id  # ✅ assuming get_user returns an object, not dict
    one_week_ago = datetime.now() - timedelta(days=7)

    # Filter for records from the last 7 days
    weekly_records = (
        db.query(HealthTracker)
        .filter(
            HealthTracker.patient_id == patient_id,
            HealthTracker.recorded_at >= one_week_ago
        )
        .order_by(HealthTracker.recorded_at.desc())  # latest first
        .all()
    )

    return weekly_records

@router.get("/search_engine", response_model=List[DoctorOut])
def search_doctors(
    name: Optional[str] = Query(None, description="Search by doctor name"),
    speciality: Optional[str] = Query(None, description="Search by specialization"),
    hospital: Optional[str] = Query(None, description="Search by hospital"),
    location: Optional[str] = Query(None, description="Search by location"),
    db: Session = Depends(get_db),
    current_user=Depends(get_user),
):
    if not current_user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Unauthorized"
        )

    query = db.query(Doctor).join(Doctor.user).join(Doctor.hospital)

    # ✅ FIXED: Call .ilike() on the database columns, not the parameters
    if name:
        # Search in both first_name and last_name fields
        query = query.filter(
            Doctor.user.has(
                or_(
                    User.first_name.ilike(f"%{name}%"),
                    User.last_name.ilike(f"%{name}%")
                )
            )
        )
    if speciality:
        query = query.filter(Doctor.speciality.ilike(f"%{speciality}%"))
    if hospital:
        # Replace 'Hospital.name' with your actual Hospital model column name
        query = query.filter(Doctor.hospital.has(Hospital.name.ilike(f"%{hospital}%")))
    if location:
        # Replace 'Hospital.location' with your actual Hospital model column name  
        query = query.filter(Doctor.hospital.has(Hospital.location.ilike(f"%{location}%")))

    doctors = query.all()

    if not doctors:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="No doctors found"
        )

    return [
        DoctorOut(
            name=f"{doc.user.first_name} {doc.user.last_name}",  # Combine first and last name
            speciality=doc.speciality,
            hospital=doc.hospital.name,
            location=doc.hospital.location,
        )
        for doc in doctors
    ]
    
@router.get("/appointments/upcoming")
def get_upcoming_appointments(
    request: Request,
    db: Session = Depends(get_db)
):
    user_data = getattr(request.state, "user", None)
    if not user_data or not user_data.get("id"):
        raise HTTPException(status_code=401, detail="Unauthorized")

    patient_id = user_data["id"]
    today = date.today()

    appointments = (
        db.query(Appointment)
        .join(Doctor, Appointment.doctor_id == Doctor.id)
        .filter(Appointment.user_id == patient_id)
        .filter(Appointment.date >= today)
        .all()
    )

    result = []
    for app in appointments:
        result.append({
            "appointment_id": app.id,
            "doctor_name": f"{app.doctor.user.first_name} {app.doctor.user.last_name}",
            "speciality": app.doctor.speciality,
            "date": app.date,
            "time": app.start_time,
            "duration": (datetime.combine(date.today(), app.end_time) - 
                        datetime.combine(date.today(), app.start_time)).seconds // 60,  # in minutes
            "hospital": app.doctor.hospital.name,
            "type": app.type,
            "note": app.notes,
        })
    return result


@router.get("/call_history")
def get_call_history(db: db_dependency, current_user = Depends(get_user)):
    call_history = db.query(Appointment).filter(
        Appointment.user_id == current_user.id,
        Appointment.status == 'completed',
        Appointment.type == 'video'
    ).all()
    
    history_list = []
    for call in call_history:
        # Calculate duration properly
        if call.end_time and call.start_time:
            duration = (datetime.combine(date.today(), call.end_time) - 
                       datetime.combine(date.today(), call.start_time)).seconds // 60
        else:
            duration = 0
            
        history_list.append({
            "id": call.id,
            "doctor_id": call.doctor_id,
            "time": call.start_time.strftime("%H:%M") if call.start_time else None,
            "date": call.date.strftime("%Y-%m-%d") if call.date else None,
            "duration": f"{duration} min",
            "type": call.type,
            "status": call.status,
            "note": call.notes,
            "doctor": {
                "name": f"{call.doctor.user.first_name} {call.doctor.user.last_name}" if call.doctor and call.doctor.user else "Unknown Doctor",
                "specialty": call.doctor.specialty if call.doctor else "General Practice",
            },
            "hospital": call.doctor.hospital.name if call.doctor and call.doctor.hospital else "Unknown Hospital"
        })
    
    return {"call_history": history_list}
