from fastapi import APIRouter, Query, HTTPException, Response
from utils.agora import generate_agora_token
from db.models.appointment import Appointment
from db.models.call_history import CallHistory

from sqlalchemy.orm import Session
from typing import Annotated
from fastapi import Depends
from db.dependency import get_db

from routers.auth import get_user
from datetime import datetime

from schemas.appointment import CallHistoryCreate

db_dependency = Annotated[Session, Depends(get_db)]


router = APIRouter(prefix='/appointment', tags=['Appointment'])

@router.get("/generate-token")
def get_agora_token(channel_name: str = Query(...), uid: int = Query(...)):
    token = generate_agora_token(channel_name, uid)
    return {
        "token": token,
        "uid": uid
    }

@router.get("/join-meeting/{appointment_id}")
def join_meeting(appointment_id, db: db_dependency):
    appointment = db.query(Appointment).get(appointment_id)
    if not appointment:
        raise HTTPException(400, "Appointment expired or not found")
    
    # Generate or fetch meeting link
    meeting_url = appointment.meeting_name
    return {"meeting_url": meeting_url}


@router.post("/call-history/{appointment_id}")
async def save_call_history(data: CallHistoryCreate, db: db_dependency):

    app = db.query(Appointment).filter(Appointment.id == data.appointment_id).first()
    app.status = 'completed'
    new_call_history = CallHistory(
        appointment_id=data.appointment_id,
        patient_id=data.patient_id,
        doctor_id=data.doctor_id,
        duration_seconds=data.duration_seconds
    )
    db.add(new_call_history)
    db.commit()  

    return {"message": "Call history saved", "duration": data.duration_seconds}

@router.patch("/appointments/{appointment_id}/cancel")
def update_appointment_status(appointment_id: int, db: db_dependency):
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    


    appointment.status = 'canceled'
    db.commit()
    return {"message": f"Appointment status updated to 'canceled' "}

@router.get('/approve_user/{meeting_url}')
def approve_to_join(meeting_url: str, db: db_dependency, current_user = Depends(get_user)):
    user_id = current_user.id

    app = db.query(Appointment).filter(Appointment.meeting_name == meeting_url).first()

    if app.user_id == user_id or app.doctor_id == user_id:
        return True
    return False
