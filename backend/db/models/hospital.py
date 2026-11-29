from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from ..setup_db import Base

class Hospital(Base):
    __tablename__ = 'hospitals'

    id = Column(Integer,ForeignKey('users.id'), primary_key=True, index=True  )
    name = Column(String, nullable=False)
    location = Column(String)

    # Many-to-many: users (doctors, patients, nurses, etc.)
    """users = relationship(
        "User",
        secondary= 'user_hospital_association',
        back_populates="hospitals"
    )"""

    # One-to-many: doctors directly assigned to this hospital
    doctors = relationship("Doctor", back_populates="hospital")

    def set_doctor(self, db, user):
        """
        Promote a user to doctor and assign them to this hospital.
        Assumes the Doctor model uses user.id as its primary key.
        """
        from models.doctor import Doctor  # import here to avoid circular import

        if user.role != 'doctor':
            user.role = 'doctor'

        existing_doctor = db.query(Doctor).filter(Doctor.id == user.id).first()

        if not existing_doctor:
            new_doctor = Doctor(id=user.id, hospital_id=self.id)
            db.add(new_doctor)
            db.commit()
            db.refresh(new_doctor)
            return new_doctor
        else:
            # update hospital if needed
            existing_doctor.hospital_id = self.id
            db.commit()
            return existing_doctor
