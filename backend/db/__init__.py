# init_db.py

from .setup_db import Base, engine
from .models.user import User
from .models.doctor import Doctor
from .models.hospital import Hospital
from .models.appointment import Appointment
from .models.patient_tracker import HealthTracker
from .models.timeslot import WeeklyAvailability
from .models.unavailable_slot import UnavailableSlot
from .models.ai_insight import AIInsight
from .models.call_history import CallHistory


def init_db():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    print("All tables dropped and re-created successfully.")

if __name__ == "__main__":
    init_db()
