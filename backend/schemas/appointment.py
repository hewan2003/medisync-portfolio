from datetime import date, time
from pydantic import BaseModel, Field

class AppointmentCreate(BaseModel):
    doctor_id: int
    date: date
    start_time: time
    end_time: time
    type: str
    note: str | None

class AppointmentResponse(BaseModel):
    id: int
    doctor_id: int
    patient_id: int
    date: date
    start_time: time
    end_time: time

    class Config:
        from_attributes = True

class CallHistoryCreate(BaseModel):
    appointment_id: int
    patient_id: int
    doctor_id: int
    duration_seconds: int = Field(..., gt=0, lt=8*3600)  # >0 and < 8 hours
