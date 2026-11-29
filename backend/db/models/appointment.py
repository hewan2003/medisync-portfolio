from sqlalchemy import Column, Integer, String, ForeignKey, Date, Time, UniqueConstraint
from sqlalchemy.orm import relationship
from ..setup_db import Base
import uuid

class Appointment(Base):
    __tablename__ = 'appointments'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    doctor_id = Column(Integer, ForeignKey('doctors.id'), nullable=True)
    
    status = Column(String, default='requested')
    date = Column(Date, nullable=False)
    start_time = Column(Time, nullable=False)
    end_time = Column(Time, nullable=False)
    notes = Column(String, nullable=True)
    type = Column(String) #in person or video call

    # URL-friendly, unique meeting name 
    meeting_name = Column(String, unique=True, nullable=False, index=True)

    user = relationship("User", foreign_keys=[user_id], back_populates="appointments")
    doctor = relationship("Doctor", foreign_keys=[doctor_id],back_populates="appointments")

    def generate_meeting_name(self):
        """Create a unique meeting name."""
        base = f"{self.user.first_name.lower()}-{self.user.last_name.lower()}"
        unique_code = str(uuid.uuid4())[:8]  # short UUID
        self.meeting_name = f"{base}-{unique_code}"
