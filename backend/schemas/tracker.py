from datetime import datetime
from pydantic import BaseModel

class TrackerCreate(BaseModel):
    recorded_at: datetime
    systolic_bp : int | None
    diastolic_bp : int | None
    blood_sugar : float | None