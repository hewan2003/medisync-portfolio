from sqlalchemy.orm import relationship
from ..setup_db import Base

# models/weekly_availability.py
from sqlalchemy import Column, Integer, Time, ForeignKey



class WeeklyAvailability(Base):
    __tablename__ = "weekly_availability"

    id = Column(Integer, primary_key=True, index=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id"), nullable=False, index=True)
    day_of_week = Column(Integer, nullable=False)  # 0=Monday, 6=Sunday
    start_time = Column(Time, nullable=False)
    end_time = Column(Time, nullable=False)

    doctor = relationship("Doctor", back_populates="weekly_availability")

