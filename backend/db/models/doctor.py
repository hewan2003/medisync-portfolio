from sqlalchemy import Column, Integer, ForeignKey, String
from sqlalchemy.orm import relationship
from ..setup_db import Base

class Doctor(Base):
    __tablename__ = 'doctors'

    id = Column(Integer, ForeignKey('users.id'), primary_key=True, index= True)  # maps to User.id
    hospital_id = Column(Integer, ForeignKey('hospitals.id'), nullable=False)

    user = relationship("User")  # Get full user info (name, email, etc.)
    hospital = relationship("Hospital", back_populates="doctors")
    speciality = Column(String)

    # Patients linked to this doctor
    patients = relationship("User", secondary="doctor_patient", back_populates="doctors")
    fhir_id = Column(String)



    # Appointments assigned to this doctor
    appointments = relationship("Appointment", back_populates="doctor")

    # Available time slots (optional model you can create)
    weekly_availability = relationship("WeeklyAvailability", back_populates="doctor", cascade="all, delete-orphan")
    unavailable_slots = relationship("UnavailableSlot", back_populates="doctor", cascade="all, delete-orphan")
    
    #assesments = relationship('Assessment', back_populates= 'doctor')
