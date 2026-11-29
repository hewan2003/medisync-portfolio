from pydantic import BaseModel

class Prompt(BaseModel):
    prompt: str | None
    encounter_id: str | None