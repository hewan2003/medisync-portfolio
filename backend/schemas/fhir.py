from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class ConditionCreate(BaseModel):
    code: str = Field(..., description="SNOMED CT / ICD-10 code")
    display: str = Field(..., description="Condition name")
    clinicalStatus: str = Field(..., description="Clinical status (e.g., active, resolved)")
    onsetDate: Optional[str] = Field(None, description="ISO8601 onset date")
    note: Optional[str] = Field(None, description="Additional notes")


class EncounterCreate(BaseModel):
    status: str = Field(..., description="Encounter status (e.g., planned, finished)")
    class_code: str = Field(..., description="Encounter class code (e.g., AMB, EMER)")
    start: str = Field(..., description="Start time in ISO8601 format")
    end: Optional[str] = Field(None, description="End time in ISO8601 format")
    reason: Optional[str] = Field(None, description="Reason for the encounter")


class CarePlanCreate(BaseModel):
    status: str = Field(..., description="CarePlan status (e.g., active, completed)")
    intent: str = Field(..., description="Intent of the care plan (e.g., plan, proposal)")
    category_code: str = Field(..., description="Category code for the care plan")
    title: str = Field(..., description="Title of the care plan")
    description: Optional[str] = Field(None, description="Description of the plan")
    startDate: Optional[str] = Field(None, description="Start date in ISO8601 format (YYYY-MM-DD)")
    endDate: Optional[str] = Field(None, description="End date in ISO8601 format (YYYY-MM-DD)")
    note: Optional[str] = Field(None, description="Additional notes")


class MedicationRequestCreate(BaseModel):
    status: str = Field(..., description="MedicationRequest status (e.g., active, completed)")
    intent: str = Field(..., description="Intent of the request (e.g., order, plan)")
    medication_code: str = Field(..., description="Code of the medication (RxNorm)")
    medication_display: str = Field(..., description="Display name of the medication")
    dosage_text: str = Field(..., description="Dosage instructions in text form")
    dosage_frequency: Optional[int] = Field(None, description="Number of times to take per period")
    dosage_period: Optional[int] = Field(None, description="Period length (e.g., 1)")
    dosage_period_unit: Optional[str] = Field("d", description="Unit of period (e.g., d for day)")
    route_code: Optional[str] = Field("oral", description="Route code for administration")
    route_display: Optional[str] = Field("Oral route", description="Route display name")
    dose_value: Optional[float] = Field(None, description="Dose quantity value")
    dose_unit: Optional[str] = Field(None, description="Dose unit (e.g., mg)")
    dispense_start: Optional[str] = Field(None, description="Dispense start date (YYYY-MM-DD)")
    dispense_end: Optional[str] = Field(None, description="Dispense end date (YYYY-MM-DD)")
    repeats_allowed: Optional[int] = Field(None, description="Number of repeats allowed")
    quantity_value: Optional[float] = Field(None, description="Quantity to dispense")
    quantity_unit: Optional[str] = Field(None, description="Unit of the quantity")
    supply_duration_value: Optional[float] = Field(None, description="Expected supply duration")
    supply_duration_unit: Optional[str] = Field(None, description="Unit of supply duration (days, weeks, etc.)")


class MedicationRequestCreate(BaseModel):
    status: str
    intent: str
    medication_code: str
    medication_display: str
    dosage_text: str
    dosage_frequency: Optional[int] = None
    dosage_period: Optional[int] = None
    dosage_period_unit: Optional[str] = "d"
    route_code: Optional[str] = "oral"
    route_display: Optional[str] = "Oral route"
    dose_value: Optional[float] = None
    dose_unit: Optional[str] = None
    dispense_start: Optional[str] = None
    dispense_end: Optional[str] = None
    repeats_allowed: Optional[int] = None
    quantity_value: Optional[float] = None
    quantity_unit: Optional[str] = None
    supply_duration_value: Optional[float] = None
    supply_duration_unit: Optional[str] = None

class DiagnosticReportCreate(BaseModel):
    status: str
    category_code: str
    code: str
    code_display: str
    effective_datetime: str  # ISO8601 format
    issued_datetime: str     # ISO8601 format
    conclusion: Optional[str] = None


class Medication(BaseModel):
    name: str
    size: Optional[str]
    frequency: Optional[str]
    instruction: Optional[str]
    date: Optional[datetime]
    status: Optional[str]

class ClinicalNotes(BaseModel):
    assessment: Optional[str]
    follow_up: Optional[str]
    next_appointment: Optional[datetime]

class EncounterCreate(BaseModel):
    patient_fhir_id: str
    doctor_fhir_id: str
    chief_complaint: str
    diagnosis: str
    secondary_diagnosis: Optional[str] = None
    clinical_notes: ClinicalNotes
    medications: Optional[List[Medication]] = []
# ---------------- Condition Schema ----------------
class ConditionData(BaseModel):
    clinicalStatus: str   # e.g. "active"
    code: str             # SNOMED or ICD-10 code
    display: str          # human-readable name
    note: Optional[str] = None


# ---------------- Medication Schema ----------------
class MedicationData(BaseModel):
    status: str                  # e.g. "active"
    intent: str                  # e.g. "order"
    medication_display: str      # human-readable med name
    dosage_text: Optional[str] = None
    dosage_frequency: Optional[int] = None
    dosage_period: Optional[float] = None
    dosage_period_unit: Optional[str] = None
    route_code: Optional[str] = None
    route_display: Optional[str] = None
    dose_value: Optional[float] = None
    dose_unit: Optional[str] = None

    repeats_allowed: Optional[int] = None
    quantity_value: Optional[float] = None
    quantity_unit: Optional[str] = None
    supply_duration_value: Optional[float] = None
    supply_duration_unit: Optional[str] = None


# ---------------- Encounter Schema ----------------
class EncounterData(BaseModel):

    status: str                 # e.g. "in-progress"
    class_code: str             # e.g. "AMB" for Ambulatory
    reason: str                 # reason for visit / chief complaint

    # Primary diagnosis
    diagnosis: ConditionData

    # Secondary diagnosis (optional)
    secondary_diagnosis: Optional[ConditionData] = None

    # Medications
    medications: List[MedicationData] = []
    
