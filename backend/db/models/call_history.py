from sqlalchemy import Integer, ForeignKey, Column
from sqlalchemy.orm import relationship
from ..setup_db import Base

class CallHistory(Base):
    __tablename__ = 'callhistory'

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey('users.id'), index=True)
    doctor_id = Column(Integer, ForeignKey('doctors.id'), index=True)
    appointment_id = Column(Integer, ForeignKey('appointments.id'))
    duration = Column(Integer)

    patient = relationship("User", foreign_keys=[patient_id])
    doctor = relationship("Doctor", foreign_keys=[doctor_id])
    appointment = relationship("Appointment", foreign_keys=[appointment_id])