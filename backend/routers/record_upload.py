from fastapi import Depends, HTTPException, APIRouter, Request, Response, File, UploadFile
from starlette import status
from typing import Annotated
import shutil
from pathlib import Path
from tempfile import TemporaryDirectory
import requests
import base64


from db.models.doctor import Doctor
from db.models.user import User

from sqlalchemy.orm import Session
from db.setup_db import SessionLocal
from db.dependency import get_db

from routers.auth import get_user
from schemas.fhir import  EncounterData
from utils.fhir import (
    create_careplan_fhir, create_condition_fhir, create_diagnostic_report_fhir, 
    create_encounter_fhir, create_medication_request_fhir, create_imaging_study,
    FHIR_BASE_URL, get_auth_headers, PROJECT_ID, LOCATION, DATASET_ID, create_family_history, create_allergy, create_encounter_with_resources
    )
from utils.dicom import upload_dicom_to_cloud,DICOM_STORE_ID


from schemas.fhir import ConditionCreate, EncounterCreate, CarePlanCreate, MedicationRequestCreate, DiagnosticReportCreate


router = APIRouter(prefix='/record', tags=['Record'])

db_dependency = Annotated[Session, Depends(get_db)]



@router.post('/condition/{patient_id}/{encounter_id}')
async def create_condition(
    patient_id: int,
    encounter_id: str,
    request: Request,
    condition_data: ConditionCreate,
    db: db_dependency
):
    # 1. Authorization check
    user = request.state.user
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Unauthorized')

    doctor_id = user['id']
    doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    doctor_fhir_id = doctor.fhir_id if doctor else None

    # 2. Get patient
    patient = db.query(User).filter(User.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Patient not found')

    patient_fhir_id = patient.fhir_patient_id


    info = condition_data.dict()

    response = create_condition_fhir(patient_fhir_id, encounter_id, info)

    # 4. Return result
    if response.status_code == 201:
        return {
            "message": "Condition created successfully",
            "id": response.json().get("id")
        }
    else:
        raise HTTPException(
            status_code=response.status_code,
            detail={"error": "Failed to create Condition", "details": response.text}
        )



@router.post('/careplan/{patient_id}')
async def create_careplan(
    patient_id: int,
    request: Request,
    careplan_data: CarePlanCreate,
    db: db_dependency
):
    # 1. Authorization check
    user = request.state.user
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Unauthorized')
    
    doctor_id = user['id']
    doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    doctor_fhir_id = doctor.fhir_id if doctor else None

    # 2. Get patient
    patient = db.query(User).filter(User.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Patient not found')
    patient_fhir_id = patient.fhir_patient_id

    # 3. Build FHIR CarePlan payload
    careplan_info = careplan_data.dict()

    try:
        response = create_careplan_fhir(patient_fhir_id, encounter_id, careplan_info)
    except HTTPException as e:
        return {"error": str(e.detail)}

    # 4. Return result
    if response.status_code in (200, 201):
        return {
            "message": "CarePlan created successfully",
            "id": response.json().get("id")
        }
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"error": "Creation failed", "details": response.text})
    


@router.post("/medicationrequest/{patient_id}/{encounter_id}")
async def create_medication_request(patient_id: int,encounter_id: int, med_request: MedicationRequestCreate, request: Request, db: db_dependency):
    user = request.state.user
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Unauthorized")

    doctor_id = user["id"]
    doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    if not doctor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Doctor not found")
    doctor_fhir_id = doctor.fhir_id

    patient = db.query(User).filter(User.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Patient not found")
    patient_fhir_id = patient.fhir_patient_id

    # Assuming encounter_id is optional or you can fetch/create one
    encounter_id = "demo-encounter-id"

    response = create_medication_request_fhir(patient_fhir_id, doctor_fhir_id, encounter_id, med_request)

    if response.status_code in (200, 201):
        return {"message": "MedicationRequest created successfully", "id": response.json().get("id")}
    else:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail={"error": "Failed to create MedicationRequest", "details": response.text})
    

@router.post("/diagnosticreport/{patient_id}/{encounter_id}")
async def create_diagnostic_report(patient_id: int,encounter_id: int,  diag_request: DiagnosticReportCreate, request: Request, db: db_dependency):
    user = request.state.user
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Unauthorized")

    doctor_id = user["id"]
    doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    if not doctor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Doctor not found")
    doctor_fhir_id = doctor.fhir_id

    patient = db.query(User).filter(User.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Patient not found")
    patient_fhir_id = patient.fhir_patient_id

    # Assuming encounter_id is optional or you can fetch/create one
    encounter_id = "demo-encounter-id"

    response = create_diagnostic_report_fhir(patient_fhir_id, doctor_fhir_id, encounter_id, diag_request)

    if response.status_code in (200, 201):
        return {"message": "DiagnosticReport created successfully", "id": response.json().get("id")}
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"error": "Failed to create DiagnosticReport", "details": response.text}
        )
    


@router.post('/encounter/{patient_id}')
async def create_encounter(
    patient_id: int,
    request: Request,
    encounter_data: EncounterData,
    db: db_dependency
):
    # 1. Authorization check
    user = request.state.user
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Unauthorized')
    
    doctor_id = user['id']
    doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    if not doctor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Doctor not found')
    doctor_fhir_id = doctor.fhir_id

    # 2. Get patient
    patient = db.query(User).filter(User.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Patient not found')
    patient_fhir_id = patient.fhir_patient_id

    # 3. Build FHIR Encounter payload
    encounter_info = encounter_data.dict()
    try:
        encounter_resp = create_encounter_fhir(patient_fhir_id, str(doctor_fhir_id), encounter_info)
    except HTTPException as e:
        raise HTTPException(status_code=e.status_code, detail=e.detail)


    encounter_data = encounter_resp.json()  # now it's a dict
  
    if encounter_data.get("id"):
        encounter_id = encounter_data["id"]

        # 4. Create primary Condition (diagnosis)
        print('------------------',  encounter_info["diagnosis"])
        if  encounter_info["diagnosis"]:            
            try:
                create_condition_fhir(patient_fhir_id, encounter_id,  encounter_info["diagnosis"])
            except HTTPException as e:
                # Optionally log failure but continue
                print("Condition creation failed:", e.detail)

        # 5. Create secondary Condition if exists
        if  encounter_info["secondary_diagnosis"]: 
            try:
                create_condition_fhir(patient_fhir_id, encounter_id, encounter_info["secondary_diagnosis"])
            except HTTPException as e:
                print("Secondary condition creation failed:", e.detail)
        if encounter_info["medications"]: 
            # 6. Create medications if any
            for med in encounter_info["medications"]:
                try:
                    create_medication_request_fhir(patient_fhir_id, str(doctor_fhir_id), encounter_id, med)
                except HTTPException as e:
                    print("Medication creation failed:", e.detail)

        return {
            "message": "Encounter, conditions, and medications processed successfully",
            "encounter_id": encounter_id
        }

    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"error": "Encounter creation failed", "details": encounter_resp}
        )

@router.post('/medical_image/{patient_id}/{encounter_id}')
async def upload_doc(patient_id: int, encounter_id: str,   request: Request, db: db_dependency, file: UploadFile = File(...)):
    import pydicom

    user= request.state.user

    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='User not found')

    user_id = user['id']

    patient_fhir = db.query(User.fhir_patient_id).filter(User.id == patient_id).first()
    if patient_fhir:
        patient_fhir = patient_fhir[0]

    if not patient_fhir:
        raise HTTPException(status_code=404, detail="Patient record not found")

    with TemporaryDirectory() as temporary_dir:
        filepath = Path(temporary_dir) / "image.dcm"
        with filepath.open("wb") as destination:
            shutil.copyfileobj(file.file, destination)

        try:
            dataset = pydicom.dcmread(filepath)
            study_uid = str(dataset.StudyInstanceUID)
            series_uid = str(dataset.SeriesInstanceUID)
            sop_uid = str(dataset.SOPInstanceUID)
        except (OSError, AttributeError, pydicom.errors.InvalidDicomError) as error:
            raise HTTPException(status_code=400, detail="Invalid DICOM image") from error

        upload_dicom_to_cloud(filepath)

    fhir_response = create_imaging_study(patient_fhir, encounter_id, study_uid, series_uid, sop_uid)
    return {"message": "Upload successful", "fhir": fhir_response}


@router.get("/familyhistory/{patient_id}")
async def get_family_history(patient_id: int, request: Request, db: db_dependency):

    patient = db.query(User.fhir_patient_id).filter(User.id == patient_id).first()

    if not patient:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail= 'Patient not found')
    
    body = await request.json()
    response = create_family_history(patient,body.get('relationship'), body.get('condition'))

    return response

@router.post("/allergy/{patient_id}")
async def create_allergy(patient_id: int, request: Request, db: db_dependency):
    user = request.state.user
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Unauthorized")
    
    patient = db.query(User).filter(User.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    body = await request.json()
    allergy_text = body.get("allergy")
    if not allergy_text:
        raise HTTPException(status_code=400, detail="Missing allergy text")

    response = create_allergy(patient.fhir_patient_id)
    return response




@router.post("/new_encounter/{patient_id}", response_model=dict)
async def create_encounter(
        patient_id: int,
        encounter,
        db: db_dependency,
        current_doctor=Depends(get_user)
):
    # Fetch FHIR IDs
    patient_fhir = db.query(User.fhir_patient_id).filter(User.id == patient_id).scalar()
    doctor_fhir = db.query(Doctor.fhir_id).filter(Doctor.id == current_doctor.id).scalar()

    if not patient_fhir:
        raise HTTPException(status_code=404, detail="Patient FHIR ID not found")
    if not doctor_fhir:
        raise HTTPException(status_code=404, detail="Doctor FHIR ID not found")

    try:
        response = create_encounter_fhir(patient_fhir, doctor_fhir, encounter)
    except requests.HTTPError as e:
        raise HTTPException(status_code=e.response.status_code, detail=e.response.text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    return {
        "message": "Encounter created in FHIR store",
        "encounter_id": response["encounter_id"]
    }

@router.post("/vitals/{encounter_id}")
async def post_vitals(encounter_id: str, vitals_data: dict):
    """
    vitals_data example:
    {
        "blood_pressure": "120/80",
        "heart_rate": 75,
        "temperature": 37.0,
        "respiratory_rate": 18,
        "weight": 70
    }
    """
    url = f"{FHIR_BASE_URL}/Observation"
    headers = get_auth_headers()

    observation = {
        "resourceType": "Observation",
        "status": "final",
        "category": [{"coding": [{"system": "http://terminology.hl7.org/CodeSystem/observation-category", "code": "vital-signs"}]}],
        "code": {"text": "Vital Signs"},
        "subject": {"reference": f"Encounter/{encounter_id}"},
        "effectiveDateTime": vitals_data.get("date_time"),  # optional
        "component": [
            {"code": {"text": "Blood Pressure"}, "valueString": vitals_data.get("blood_pressure")},
            {"code": {"text": "Heart Rate"}, "valueQuantity": {"value": vitals_data.get("heart_rate"), "unit": "beats/min"}},
            {"code": {"text": "Temperature"}, "valueQuantity": {"value": vitals_data.get("temperature"), "unit": "C"}},
            {"code": {"text": "Respiratory Rate"}, "valueQuantity": {"value": vitals_data.get("respiratory_rate"), "unit": "breaths/min"}},
            {"code": {"text": "Weight"}, "valueQuantity": {"value": vitals_data.get("weight"), "unit": "kg"}}
        ]
    }

    response = requests.post(url, headers=headers, json=observation)
    if not response.ok:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    
    return response.json()


# POST lab result
@router.post("/lab-results/{encounter_id}")
async def post_lab_result(encounter_id: str, lab_data: dict):
    """
    lab_data example:
    {
        "test_name": "Complete Blood Count",
        "result": "Normal",
        "date": "2025-08-24T12:00:00Z"
    }
    """
    url = f"{FHIR_BASE_URL}/Observation"
    headers = get_auth_headers()

    observation = {
        "resourceType": "Observation",
        "status": "final",
        "category": [{"coding": [{"system": "http://terminology.hl7.org/CodeSystem/observation-category", "code": "laboratory"}]}],
        "code": {"text": lab_data.get("test_name")},
        "subject": {"reference": f"Encounter/{encounter_id}"},
        "effectiveDateTime": lab_data.get("date"),
        "valueString": lab_data.get("result")
    }

    response = requests.post(url, headers=headers, json=observation)
    if not response.ok:
        raise HTTPException(status_code=response.status_code, detail=response.text)

    return response.json()
