from sqlalchemy import Column, Integer, String, ForeignKey, Date, Time, UniqueConstraint
from sqlalchemy.orm import relationship
from ..setup_db import Base

class AIInsight(Base):
    __tablename__ = 'ai_insights'

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey('users.id'), index=True)
    patient_analysis = Column(String)
    doctor_analysis = Column(String)