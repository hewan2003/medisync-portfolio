from datetime import timedelta, time, datetime
from fastapi import APIRouter, Depends, HTTPException
from typing import Annotated

from schemas.slot import WeeklyAvailabilityCreate, WeeklyAvailabilityResponse 
from db.models.timeslot import WeeklyAvailability
from db.models.unavailable_slot import UnavailableSlot


from sqlalchemy.orm import Session
from starlette import status
from db.setup_db import SessionLocal
from db.dependency import get_db
from routers.auth import get_user

router = APIRouter(prefix='/availability', tags=['Availability'])

db_dependency = Annotated[Session, Depends(get_db)]


@router.post('/weekly')
def set_weekly_availability(
    data: WeeklyAvailabilityCreate,
    db: db_dependency,
    current_doctor = Depends(get_user)
):
    
    db.query(WeeklyAvailability).filter(
        WeeklyAvailability.doctor_id == current_doctor.id
        ).delete()
    
    new_availability = []

    for day in data.days:
        slot = WeeklyAvailability(
            doctor_id = current_doctor.id,
            day_of_week = day.day_of_week,
            start_time = day.start_time,
            end_time = day.end_time
        )
        db.add(slot)
        new_availability.append(slot)
        db.commit()
    
    for s in new_availability:
        db.refresh(s)

    return new_availability


@router.get('/week/{doctor_id}')
def get_available_slots_for_week(
    doctor_id: int,
    week_start: str,
    db:db_dependency,
    current_user = Depends(get_user)
):
    try:
        # Parse the week start date
        week_start_date = datetime.strptime(week_start, "%Y-%m-%d").date()
        week_end_date = week_start_date + timedelta(days=6)
        
        # Get the doctor's weekly availability template
        template = db.query(WeeklyAvailability).filter(
            WeeklyAvailability.doctor_id == doctor_id
        ).all()
        
        generated_slots = []
        
        for t in template:
            # Calculate the specific date for this day of week in the requested week
            # day_of_week is 0=Monday, 6=Sunday
            slot_date = week_start_date + timedelta(days=t.day_of_week)
            
            # Only include slots within the requested week
            if week_start_date <= slot_date <= week_end_date:
                generated_slots.append({
                    'date': slot_date,
                    'start_time': t.start_time.strftime("%H:%M") if isinstance(t.start_time, time) else t.start_time,
                    'end_time': t.end_time.strftime("%H:%M") if isinstance(t.end_time, time) else t.end_time,
                    'day_of_week': t.day_of_week
                })
        
        # Get blocked slots for this doctor in the requested week
        blocked = db.query(UnavailableSlot).filter(
            UnavailableSlot.doctor_id == doctor_id,
            UnavailableSlot.date >= week_start_date,
            UnavailableSlot.date <= week_end_date
        ).all()
        
        # Filter out slots that are blocked
        final_slots = []
        for slot in generated_slots:
            is_blocked = False
            
            for block in blocked:
                # Convert to comparable time objects if needed
                block_start = block.start_time
                block_end = block.end_time
                slot_start = slot['start_time']
                slot_end = slot['end_time']
                
                # If times are time objects, convert to strings for comparison
                if isinstance(block_start, time):
                    block_start = block_start.strftime("%H:%M")
                if isinstance(block_end, time):
                    block_end = block_end.strftime("%H:%M")
                if isinstance(slot_start, time):
                    slot_start = slot_start.strftime("%H:%M")
                if isinstance(slot_end, time):
                    slot_end = slot_end.strftime("%H:%M")
                
                # Check if this slot is completely blocked
                if (block.date == slot['date'] and 
                    block_start == slot_start and 
                    block_end == slot_end):
                    is_blocked = True
                    break
            
            if not is_blocked:
                final_slots.append(slot)
        
        return final_slots
        
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid date format. Use YYYY-MM-DD.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
