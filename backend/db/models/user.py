# models/user.py
from sqlalchemy import Column, Integer, String, Table, ForeignKey, Boolean, DATE
from sqlalchemy.orm import relationship
from ..setup_db import Base
from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    fhir_patient_id = Column(String, nullable=True)  
    role = Column(String, default='user', nullable=False)  
    
    doctors = relationship("Doctor", secondary="doctor_patient", back_populates="patients")
    health_records = relationship("HealthTracker", back_populates="patient", cascade="all, delete-orphan")
    appointments = relationship("Appointment", back_populates="user", cascade="all, delete-orphan")

    is_active_tracker = Column(Boolean, default=False)

    # Personal info
    first_name = Column(String)
    last_name = Column(String)
    gender = Column(String)
    dob = Column(DATE)

    # Contact info
    phone_no = Column(String)  # Better as String (supports country codes, +, -)
    email = Column(String, unique=True, index=True)
    address = Column(String)

    # Emergency contact
    emergency_name = Column(String)
    emergency_relationship = Column(String)
    emergency_phone = Column(String)

    insurance = Column(String)
    
# Many-to-Many table for doctor-patient relationships
doctor_patient = Table(
    'doctor_patient',
    Base.metadata,
    Column('doctor_id', Integer, ForeignKey('doctors.id')),
    Column('patient_id', Integer, ForeignKey('users.id'))
)
# -------------------------------
# Mocked Pydantic models for API
# -------------------------------
class DoctorInfo(BaseModel):
    id: int
    name: str
    profile_image: Optional[str] = "https://via.placeholder.com/150"
    rating: Optional[float] = 4.5
    years_experience: Optional[int] = 5


class AppointmentOut(BaseModel):
    id: int
    doctor: DoctorInfo
    date: str   # frontend can keep this as string for display
    time: str
    bookedOn: Optional[str] = datetime.utcnow().isoformat()  # mock created_at