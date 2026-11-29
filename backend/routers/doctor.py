from fastapi import Depends, HTTPException, APIRouter, Request,UploadFile, File, Form
from typing import List, Optional
from middleware.role_middleware import role_required
import base64
from PIL import Image
import io 

from db.models.user import User
from db.models.user import doctor_patient
from db.models.doctor import Doctor
from db.models.hospital import Hospital
from db.models.appointment import Appointment
from db.models.ai_insight import AIInsight
from db.models.call_history import CallHistory
#from db.models.patient_record import Records

from sqlalchemy.orm import Session
from starlette import status
from db.setup_db import SessionLocal
from db.dependency import get_db
from routers.auth import get_user

from typing import Annotated
from datetime import datetime, timedelta, date


from utils.fhir import get_auth_headers, FHIR_BASE_URL, create_family_history
from utils.dicom import DICOM_BASE_URL
from utils.medgemma import call_medgemma3, call_medgemma_analysis
import requests

from schemas.medgemma import Prompt

#from record_upload import get_all_medical_images

router = APIRouter(prefix='/doctor',
                   tags= ['Doctors'],
                   dependencies=[Depends(role_required(['doctor']))])

db_dependency = Annotated[Session, Depends(get_db)]


@router.get('/doctor_dashboard_details')
async def doctor_details(request: Request, db: db_dependency): 
    user = request.state.user

    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail= 'Unauthorized from the docotrs detail function')
    
    doctor_id = user['id']

    doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()

    hospital = db.query(Hospital).filter(Hospital.id == doctor.hospital_id ).first()
    
    
    hospital_name = hospital.name
    patients_number = db.query(User).join(doctor_patient).filter(
        doctor_patient.c.doctor_id == doctor.id).count()
    appointments = doctor.appointments
    today_appointments = get_todays_appointments(doctor_id, db)
    week_appointments = get_week_appointment(doctor_id, db)
    
    
    response = {
        'hospital_name' : hospital_name,
        'patients_number' : patients_number,
        'todays_appt' : today_appointments

    }

    return response

@router.get('/patients')
def get_patients(request: Request, db: db_dependency, current_doctor = Depends(get_user)):

    # Step 1: Get patient IDs linked to the doctor
    patients = db.query(User).join(doctor_patient).filter(
        doctor_patient.c.doctor_id == current_doctor.id
    ).all()

    # Step 2: Extract IDs from tuples

    # Step 3: Query records using those IDs
    patients_data = []
    for patient in patients:
        #patient_resp = requests.get(f"{FHIR_BASE_URL}/Patient/{p}", headers=get_auth_headers())
        #patient = patient_resp.json()

        # Calculate age from birthDate
        if patient.dob: 
            birthdate = patient.dob
            age = date.today().year - birthdate.year
        else:
            age = None

        # Get Conditions (diagnoses)
        #cond_resp = requests.get(f"{FHIR_BASE_URL}/Condition?patient={p}", headers=get_auth_headers())
        
        #conditions = get_patient_conditions(patient.fhir_patient_id)
        
        #records = get_encounter_documents(patient.fhir_patient_id)
        patients_data.append({
            "patient_id": patient.id,
            "name": f'{patient.last_name} {patient.first_name}',
            "age": age,
            "gender": patient.gender,
            "conditions":'None',
            #'medical_record': records
        })
    return patients_data

@router.get('/record/{patient_id}')
async def get_encounters(patient_id: int, request: Request, db: db_dependency) -> list[dict]:

    patient = db.query(User).filter(User.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    
    patient_fhir_id = patient.fhir_patient_id


    enc_resp = requests.get(
        f"{FHIR_BASE_URL}/Encounter?subject=Patient/{patient_fhir_id}",
        headers=get_auth_headers()
    )

    if not enc_resp.ok:
        raise HTTPException(status_code=500, detail="Failed to fetch encounters")

    encounters = []
    data = enc_resp.json()
    
    for entry in data.get("entry", []):
        resource = entry.get("resource", {})
        
        title = resource.get("type", [{}])[0].get("text", "Unknown")  # Encounter type
        date = resource.get("period", {}).get("start", "Unknown")
        note = resource.get("reasonCode", [{}])[0].get("text", "No note")

        doctor_name = "Unknown"
        speciality = "Unknown"
        hospital = resource.get("serviceProvider", {}).get("display", "Unknown")

        # Extract doctor info
        participants = resource.get("participant", [])
        for p in participants:
            actor_ref = p.get("individual", {}).get("reference")
            if actor_ref and actor_ref.startswith("Practitioner/"):
                # Get practitioner resource to find name and speciality
                practitioner_resp = requests.get(f"{FHIR_BASE_URL}/{actor_ref}", headers=get_auth_headers())
                if practitioner_resp.ok:
                    practitioner = practitioner_resp.json()
                    # Name
                    name_list = practitioner.get("name", [])
                    if name_list:
                        name_parts = name_list[0]
                        doctor_name = " ".join(filter(None, [
                            name_parts.get("prefix", [""])[0] if name_parts.get("prefix") else "",
                            name_parts.get("given", [""])[0] if name_parts.get("given") else "",
                            name_parts.get("family", "")
                        ])).strip()
                    # Speciality
                    if "qualification" in practitioner and practitioner["qualification"]:
                        speciality = practitioner["qualification"][0].get("code", {}).get("text", "Unknown")

        encounters.append({
            "title": title,
            "date": date,
            "doctor_name": doctor_name,
            "speciality": speciality,
            "hospital": hospital,
            "note": note
        })
    
    return encounters

@router.get('{patient_id}/encounter/{encounter_id}')
async def get_encounter_documents(patient_id: int, encounter_id: str, request:Request, db: db_dependency):
    doctor = request.state.user

    if not doctor:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail = 'Unauthorized')
    
    doctor_id = doctor['id']

    can_access = check_record_access(patient_id, doctor_id, db)

    if not can_access:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail = 'Unauthorized! can not access this patient data')

    resource_types = ['Condition', 'MedicationRequest', 'DiagnosticReport', 'CarePlan', 'Observation']
    results = {}
    headers = get_auth_headers()
    for rtype in resource_types:
        url = f"{FHIR_BASE_URL}/{rtype}?encounter={encounter_id}"
        resp = requests.get(url, headers=headers)
        results[rtype] = [entry['resource'] for entry in resp.json().get('entry', [])]

    return results


@router.put("/approve/{app_id}")
def approve_appointment(
    app_id: int,
    db: db_dependency,
    current_doctor=Depends(get_user)
):
    # Step 1: Find the appointment
    app = db.query(Appointment).filter(
        Appointment.id == app_id,
        Appointment.doctor_id == current_doctor.id
    ).first()

    if not app:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Appointment not found for this doctor"
        )

    # Step 2: Update status
    app.status = "confirmed"
    db.commit()
    db.refresh(app)

    return {"message": "Appointment approved successfully", "appointment_id": app.id}


@router.post("/med-gemma")
async def text_medgemma(
    prompt: str = Form(...),
    files: Optional[List[UploadFile]] = File(None)
):
    urls = []

    if files:
        for file in files:
            file_bytes = await file.read()
            if file.content_type not in {"image/jpeg", "image/png", "image/webp"}:
                raise HTTPException(status_code=415, detail="Use a JPEG, PNG, or WebP image")
            encoded = base64.b64encode(file_bytes).decode("ascii")
            urls.append(f"data:{file.content_type};base64,{encoded}")

    # Call your MedGemma function with text + images
    response = call_medgemma3(prompt, urls)

    return {"prompt": prompt, "response": response}

def get_todays_appointments(doctor_id, db):
    now = datetime.now()
    start_of_day = datetime(now.year, now.month, now.day)
    end_of_day = start_of_day + timedelta(days =1)

    return db.query(Appointment).filter(
        Appointment.doctor_id == doctor_id,
        Appointment.scheduled_time >= start_of_day,
        Appointment.scheduled_time < end_of_day
    ).order_by(Appointment.scheduled_time).all()


def get_week_appointment(doctor_id, db: db_dependency):
    today = datetime.now()
    start_of_week = today - timedelta(days=today.weekday())
    start_of_week = start_of_week.replace(hour=0, minute=0, second=0, microsecond=0)

    end_of_week = start_of_week + timedelta(days = 7)

    appointments = db.query(Appointment).filter(
        Appointment.doctor_id == doctor_id,
        Appointment.scheduled_time >= start_of_week,
        Appointment.scheduled_time < end_of_week
    ).count()

    return appointments


def check_record_access(patient_id: int, doctor_id: int, db: db_dependency):
    patient = db.query(User).filter(User.id == patient_id).first()

    for doctor in patient.doctors:
        if doctor.id == doctor_id:
            return True
    
    return False


@router.post("/med-gemma-ana")
async def text_medgemma():
    answer =  call_medgemma_analysis('analyze patients weekly blood sugar level: 150, 169 , 140, 135,160,140,135. make it a weekly report for a doctor. make recommedation like this if relevant:Current glucose patterns suggest potential for better control with adjusted Metformin timing or dosage.Evidence Points:Post-meal glucose spikes consistently &gt;180 mg/dL. Good tolerance to current dose, No significant GI side effects reported. AI Recommendation:Consider splitting dose to 500mg with breakfast and dinner')
    return answer

@router.get('/ai_insights')
def get_all_aiinsights(db: db_dependency, current_doctor=Depends(get_user)):
    

    patients = current_doctor.patients
    patient_ids = [p.id for p in patients]

    rows = (
        db.query(AIInsight.patient_id, AIInsight.doctor_analysis)
        .filter(AIInsight.patient_id.in_(patient_ids))
        .all()
    )

    ai_insight = {}
    for patient_id, analysis in rows:
        ai_insight.setdefault(patient_id, []).append(analysis)

    return ai_insight


@router.get('/ai_insights/{patient_id}')
def get_aiinsight(patient_id: int, db: db_dependency, current_doctor=Depends(get_user)):
    

    insights = (
        db.query(AIInsight.doctor_analysis)
        .filter(AIInsight.patient_id == patient_id)
        .all()
    )
    insights_list = [i[0] for i in insights]

    return {"patient_id": patient_id, "ai_insights": insights_list}

@router.get('/upcoming_app_number')
def get_upcoming_app(db:db_dependency, current_doctor = Depends(get_user)):
    apps_no = db.query(Appointment).filter(Appointment.doctor_id == current_doctor.id, Appointment.status == 'approved').count()
    return apps_no

@router.get('/appointments')
def get_upcoming_app(db: db_dependency, current_doctor = Depends(get_user)):
    # get all appointments for this doctor
    apps = (
        db.query(Appointment)
        .filter(Appointment.doctor_id == current_doctor.id, Appointment.status == 'requested')
        .all()
    )

    appointments = []
    for app in apps:
        appointments.append({
            "patient_name": f"{app.user.first_name} {app.user.last_name}",  
            "date": app.date,
            'time': app.start_time,
            "duration": (
                datetime.combine(date.today(), app.end_time) - 
                datetime.combine(date.today(), app.start_time)
            ),
            "note": app.notes,
            "type": app.type,
            "status": app.status,
            "meeting_name": app.meeting_name
        })

    return {"appointments": appointments}

@router.get('/appointments/scheduled')
def get_upcoming_app(db: db_dependency, current_doctor = Depends(get_user)):
    # get all appointments for this doctor
    apps = (
        db.query(Appointment)
        .filter(Appointment.doctor_id == current_doctor.id, Appointment.status == 'confirmed')
        .all()
    )

    appointments = []
    for app in apps:
        appointments.append({
            'id': app.id,
            "patient_name": f"{app.user.first_name} {app.user.last_name}",  
            "date": app.date,
            'time': app.start_time,
            "duration": (
                datetime.combine(date.today(), app.end_time) - 
                datetime.combine(date.today(), app.start_time)
            ),
            "note": app.notes,
            "type": app.type,
            "status": app.status,
            "meeting_name": app.meeting_name
        })

    return {"appointments": appointments}


@router.get("/call_history")
def get_call_history(db: db_dependency, current_doctor = Depends(get_user)):
    # Fetch all call history entries for this doctor
    #call_history = (
    #    db.query(CallHistory)
        #.filter(CallHistory.doctor_id == current_doctor.id)
        #.all()
    #)"""
    call_history= db.query(Appointment).filter(Appointment.doctor_id == current_doctor.id , Appointment.status == 'completed', Appointment.type == 'video').all()

    history_list = []
    for call in call_history:
        history_list.append({
            "id": call.id,
            "patient_id": call.user_id,
            "time": call.start_time,
            "patient_name": f"{call.user.first_name} {call.user.last_name}" if call.user else None,
            "date": call.date ,
            "duration_minutes": (
                datetime.combine(date.today(), call.end_time) - 
                datetime.combine(date.today(), call.start_time)
            ),
            "note": call.notes
        })

    return {"call_history": history_list}



@router.get('/patient_record/{patient_id}')
def patient_whole_record(patient_id: int, db: db_dependency):
    patient = db.query(User).filter(User.id == patient_id).first()

    if not patient:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail= 'Patient not found!')

    basic_info ={
        'name': f'{patient.first_name} {patient.last_name}',
        'dob': patient.dob,
        'gender': patient.gender,
        'blood_type': patient.blood_type,
        'condition': get_patient_conditions(patient.fhir_patient_id),
        'insurance': patient.insurance

    }

    contact_info = {
        'phone': patient.phone_no,
        'email': patient.email,
        'address': patient.address
    }

    emergency_contact = {
        'name': patient.emergency_name,
        'relationship' : patient.emergency_relationship,
        'contact': patient.emergency_phone 
    }

    family_history = get_patient_family_history(patient.fhir_patient_id)
    allergy = get_patient_allergies(patient.fhir_patient_id)
    active_medication = get_active_medications(patient.fhir_patient_id)

    record_detail = [basic_info, contact_info, emergency_contact, family_history, allergy, active_medication]
    return record_detail


@router.get('/images/{encounter_id}')
def get_all_medical_images(encounter_id: str):
    """
    Fetch all rendered medical images for a given Encounter ID
    and return them as base64 strings in JSON.
    """

    # Step 1 – Search ImagingStudy in FHIR by encounter
    fhir_url = f"{FHIR_BASE_URL}/ImagingStudy?encounter={encounter_id}"
    resp = requests.get(fhir_url, headers=get_auth_headers())

    if resp.status_code != 200:
        raise HTTPException(status_code=resp.status_code, detail=resp.text)

    data = resp.json()
    if "entry" not in data or not data["entry"]:
        raise HTTPException(status_code=404, detail="No ImagingStudy found for this encounter")

    images = []

    # Step 2 – Loop through all ImagingStudies found
    for entry in data["entry"]:
        study = entry["resource"]

        try:
            study_uid = study["identifier"][0]["value"]  # StudyInstanceUID
        except (KeyError, IndexError):
            continue  # Skip if no UID

        # Step 3 – Loop through all series and instances
        for series in study.get("series", []):
            series_uid = series.get("uid")
            for instance in series.get("instance", []):
                sop_uid = instance.get("uid")

                # Build DICOMweb rendered URL
                dicomweb_url = (
                    f"{DICOM_BASE_URL}"
                    f"/dicomWeb/studies/{study_uid}/series/{series_uid}/instances/{sop_uid}/rendered"
                )

                # Step 4 – Request rendered image
                img_resp = requests.get(dicomweb_url, headers=get_auth_headers())

                if img_resp.status_code == 200:
                    # Convert to base64 string
                    img_base64 = base64.b64encode(img_resp.content).decode("utf-8")
                    images.append({
                        "study_uid": study_uid,
                        "series_uid": series_uid,
                        "sop_uid": sop_uid,
                        "image_base64": img_base64
                    })

    if not images:
        raise HTTPException(status_code=404, detail="No rendered images found")

    return {"images": images}



@router.get('/encounter/{encounter_id}')
async def get_encounter_details(encounter_id: str, patient_id: int, doctor_id, request: Request, db: db_dependency):
    # Check access
    can_access = check_record_access(patient_id, doctor_id, db)
    if not can_access:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Unauthorized! cannot access this patient data')

    # Get patient's FHIR ID
    patient = db.query(User).filter(User.id == patient_id).first()
    if not patient or not patient.fhir_patient_id:
        raise HTTPException(status_code=404, detail='Patient not found in FHIR')
    
    fhir_patient_id = patient.fhir_patient_id
    headers = get_auth_headers()

    # Fetch Encounter
    enc_resp = requests.get(f"{FHIR_BASE_URL}/Encounter/{encounter_id}", headers=headers)
    if not enc_resp.ok:
        raise HTTPException(status_code=500, detail="Failed to fetch encounter")
    
    encounter = enc_resp.json()
    
    detail = {
        "title": encounter.get('type', [{}])[0].get('text'),
        "date": encounter.get('period', {}).get('start'),
        "doctor_name": None,
        "speciality": None,
        "hospital": encounter.get('serviceProvider', {}).get('display'),
        "chief_complaint": encounter.get('reasonCode', [{}])[0].get('text'),
        "diagnosis": [],
        "secondary_diagnosis": [],
        "clinical_notes": [],
        "follow_up": None,
        "lab_results": [],
        "imaging": [],
        "medications": [],
        "vital_signs": []
    }

    # Doctor info
    participants = encounter.get('participant', [])
    if participants:
        individual = participants[0].get('individual', {})
        detail["doctor_name"] = individual.get('display')
        roles = participants[0].get('role', [{}])
        if roles and roles[0].get('coding'):
            detail["speciality"] = roles[0]['coding'][0].get('display')

    # Diagnoses
    diagnoses = encounter.get('diagnosis', [])
    for i, diag in enumerate(diagnoses):
        cond_text = diag.get('condition', {}).get('display') or diag.get('condition', {}).get('reference')
        if i == 0:
            detail["diagnosis"].append(cond_text)
        else:
            detail["secondary_diagnosis"].append(cond_text)

    # Clinical notes
    notes = encounter.get('note', [])
    for note in notes:
        detail["clinical_notes"].append(note.get('text'))

    # Follow-up
    follow_up = encounter.get('appointment', [])
    if follow_up:
        detail["follow_up"] = follow_up[0].get('reference')

    # Lab Results
    lab_resp = requests.get(f"{FHIR_BASE_URL}/Observation?patient={fhir_patient_id}&encounter={encounter_id}", headers=headers)
    if lab_resp.ok:
        for obs in lab_resp.json().get('entry', []):
            obs_resource = obs['resource']
            test_name = obs_resource.get('code', {}).get('text')
            test_date = obs_resource.get('effectiveDateTime')
            result = obs_resource.get('valueQuantity', {})
            detail["lab_results"].append({
                "test_name": test_name,
                "date": test_date,
                "result": f"{result.get('value')} {result.get('unit')}" if result else None
            })



    # Medications
    med_resp = requests.get(f"{FHIR_BASE_URL}/MedicationRequest?patient={fhir_patient_id}&encounter={encounter_id}", headers=headers)
    if med_resp.ok:
        for med in med_resp.json().get('entry', []):
            med_resource = med['resource']
            med_name = med_resource.get('medicationCodeableConcept', {}).get('text')
            dosage = med_resource.get('dosageInstruction', [{}])[0]  # take first instruction
            dose = dosage.get('doseQuantity', {})
            timing = dosage.get('timing', {}).get('repeat', {}).get('frequency')
            instructions = dosage.get('text')
            detail["medications"].append({
                "name": med_name,
                "size": f"{dose.get('value')} {dose.get('unit')}" if dose else None,
                "frequency": timing,
                "instructions": instructions,
                "date": med_resource.get('authoredOn'),
                "status": med_resource.get('status')
            })

    # Vital Signs
    obs_resp = requests.get(f"{FHIR_BASE_URL}/Observation?patient={fhir_patient_id}&category=vital-signs&encounter={encounter_id}", headers=headers)
    if obs_resp.ok:
        for obs in obs_resp.json().get('entry', []):
            obs_resource = obs['resource']
            detail["vital_signs"].append({
                "type": obs_resource.get('code', {}).get('text'),
                "value": obs_resource.get('valueQuantity', {}).get('value'),
                "unit": obs_resource.get('valueQuantity', {}).get('unit'),
                "date": obs_resource.get('effectiveDateTime')
            })

    return detail

def get_patient_conditions(fhir_patient_id: str) -> list[str]:
    """
    Fetch all conditions for a patient from the FHIR store.
    Returns a list of condition display names.
    """
    url = f"{FHIR_BASE_URL}/Condition"
    params = {"patient": fhir_patient_id}
    headers = get_auth_headers()

    response = requests.get(url, params=params, headers=headers)
    response.raise_for_status()

    conditions = []
    data = response.json()
    print (data)
    for entry in data.get("entry", []):
        condition_display = (
            entry.get("resource", {})
            .get("code", {})
            .get("coding", [{}])[0]
            .get("display")
        )
        if condition_display:
            conditions.append(condition_display)

    return conditions

def get_active_medications(fhir_patient_id: str) -> list[dict]:
    """
    Fetch all active medications for a patient from the FHIR store.
    Returns a list of dicts with medication name, date, and frequency.
    """
    url = f"{FHIR_BASE_URL}/MedicationRequest"
    params = {"patient": fhir_patient_id}
    headers = get_auth_headers()

    response = requests.get(url, params=params, headers=headers)
    response.raise_for_status()

    medications = []
    data = response.json()

    for entry in data.get("entry", []):
        resource = entry.get("resource", {})

        # Only include active medications
        if resource.get("status") != "active":
            continue

        # Get medication display name
        display_name = None
        if "medicationCodeableConcept" in resource:
            display_name = (
                resource["medicationCodeableConcept"]
                .get("coding", [{}])[0]
                .get("display")
            )
        elif "medicationReference" in resource:
            med_ref = resource["medicationReference"].get("reference")
            if med_ref:
                med_resp = requests.get(f"{FHIR_BASE_URL}/{med_ref}", headers=headers)
                if med_resp.status_code == 200:
                    med_data = med_resp.json()
                    display_name = (
                        med_data.get("code", {})
                        .get("coding", [{}])[0]
                        .get("display")
                    )

        # Get date of prescription
        date = resource.get("authoredOn")

        # Get dosage/frequency
        frequency = None
        if "dosageInstruction" in resource and len(resource["dosageInstruction"]) > 0:
            dosage = resource["dosageInstruction"][0]
            frequency = dosage.get("text")  # often a human-readable string

        if display_name:
            medications.append({
                "name": display_name,
                "date": date,
                "frequency": frequency
            })

    return medications

def get_patient_family_history(fhir_patient_id: str) -> list[str]:
    """
    Fetch all family medical history conditions for a patient from the FHIR store.
    Returns a list of condition display names.
    """
    url = f"{FHIR_BASE_URL}/FamilyMemberHistory"
    params = {"patient": fhir_patient_id}
    headers = get_auth_headers()

    response = requests.get(url, params=params, headers=headers)
    response.raise_for_status()

    family_history = []
    bundle = response.json()

    if "entry" in bundle:
        for entry in bundle["entry"]:
            resource = entry["resource"]
            condition = resource.get("condition", [])
            for c in condition:
                code = c.get("code", {})
                if "text" in code:
                    family_history.append(code["text"])

    return family_history

def get_patient_allergies(fhir_patient_id: str) -> list[str]:
    """
    Fetch all recorded allergies for a patient from the FHIR store.
    Returns a list of allergy display names.
    """
    url = f"{FHIR_BASE_URL}/AllergyIntolerance"
    params = {"patient": fhir_patient_id}
    headers = get_auth_headers()

    response = requests.get(url, params=params, headers=headers)
    response.raise_for_status()

    allergies = []
    bundle = response.json()

    if "entry" in bundle:
        for entry in bundle["entry"]:
            resource = entry["resource"]
            code = resource.get("code", {})
            if "text" in code:
                allergies.append(code["text"])

    return allergies


