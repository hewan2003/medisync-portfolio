from datetime import date, time
from pydantic import BaseModel
from typing import List

class DayAvailability(BaseModel):
    day_of_week: int
    start_time: time
    end_time: time


class WeeklyAvailabilityCreate(BaseModel):
    days: List[DayAvailability]

class WeeklyAvailabilityResponse(BaseModel):
    id: int
    doctor_id: int
    day_of_week:int
    start_time: time
    end_time: time

    class Config:
        from_attributes = True

class AvailableSlotResponse(BaseModel):
    date: date
    start_time: time
    end_time: time
"""    
class SingleSlot(BaseModel):
    start_time: time
    end_time: time


class SlotsForDay(BaseModel):
    date: date
    slots: List[SingleSlot]


class MultipleDaysSlotsCreate(BaseModel):
    days: List[SlotsForDay]


class AvailableSlotResponse(BaseModel):
    id: int
    doctor_id: int
    date: date
    start_time: time
    end_time: time
"""

