from sqlalchemy import Column, Integer, ForeignKey, DateTime, Float
from sqlalchemy.orm import relationship
from ..setup_db import Base
from datetime import datetime


class HealthTracker(Base):
    __tablename__ = "health_tracker"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    patient = relationship("User", back_populates="health_records")

    systolic_bp = Column(Integer)
    diastolic_bp = Column(Integer)
    blood_sugar = Column(Float)

    recorded_at = Column(DateTime, default=datetime.now, index=True)