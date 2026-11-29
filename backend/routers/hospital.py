from fastapi import APIRouter, Request, HTTPException, Depends
from starlette import status
from typing import Annotated

from db.models.doctor import Doctor
from db.models.user import User
from db.models.hospital import Hospital

from sqlalchemy.orm import Session
from db.setup_db import SessionLocal
from db.dependency import get_db

from utils.fhir import create_practitioner_on_fhir


router = APIRouter(prefix='/hospital', tags=['Hospital'])
#add dependency here

db_dependency = Annotated[Session, Depends(get_db)]
@router.post('/add_doctor/{user_id}')
def add_doctor(user_id: int, request: Request, db: db_dependency):
    hospital = request.state.user
    if not hospital:
        raise HTTPException(status_code=401, detail='UNAUTHORIZED')
    
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=400, detail='User not found')
    
    # Create FHIR Practitioner and get ID
    try:
        fhir_id = create_practitioner_on_fhir(user)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
    user.role = 'doctor'
    new_doctor = Doctor(
        id=user_id,
        hospital_id=hospital['id'],
        fhir_id=fhir_id
    )
    
    db.add(new_doctor)
    db.commit()

    return {"message": "Doctor added successfully", "fhir_id": fhir_id}






