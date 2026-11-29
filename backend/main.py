from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from db.setup_db import Base, engine

from fastapi.middleware.cors import CORSMiddleware

from middleware.auth_middleware import AuthMiddleware

from routers.auth import router as auth
from routers.doctor import router as doctor
from routers.hospital import router as hospital
from routers.patient import router as patient
from routers.record_upload import router as record
from routers.appointment import router as appointment
from routers.availability import router as availability

from config import settings


from pydantic import BaseModel
import httpx
import os

@asynccontextmanager
async def lifespan(_app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(title="MediSync API", lifespan=lifespan)

app.add_middleware(AuthMiddleware)

app.include_router(auth)
app.include_router(doctor)
app.include_router(hospital)
app.include_router(patient)
app.include_router(record)
app.include_router(appointment)
app.include_router(availability)


# ✅ DO NOT use @ here. This is a function call, not a decorator.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.CORS_ORIGINS.split(",") if origin.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@app.post("/api/chat", response_model=ChatResponse)
async def chat_with_ai(request: ChatRequest):
    
    if not request.message or not request.message.strip():
        raise HTTPException(status_code=400, detail="Message is required")
    
    openrouter_api_key = settings.OPENROUTER_API_KEY
    
    if not openrouter_api_key:
        raise HTTPException(status_code=503, detail="OpenRouter is not configured")
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                "https://openrouter.ai/api/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {openrouter_api_key}",
                    "Content-Type": "application/json",
                    "HTTP-Referer": os.getenv("SITE_URL", "http://localhost:3000"),
                    "X-Title": "MediSync Copilot",
                },
                json={
                    "model": "openai/gpt-3.5-turbo",
                    "messages": [
                        {
                            "role": "system",
                            "content": "You are a helpful AI assistant integrated into MediSync, a telehealth platform. Provide ONLY directions to Home page as an answer to user queries - if user asks anything, try to poiltely stir them towards the homepage of Medisync, which is where you are integrated. If they want to talk to a doctor, have any symptoms, urge them to make a call to a doctor unless it is serious - to which urge them to visit the hospital as soon as possible."
                        },
                        {
                            "role": "user",
                            "content": request.message
                        }
                    ],
                    "max_tokens": 500,
                    "temperature": 0.7,
                },
                timeout=30.0
            )
        
        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail="Failed to get AI response")
        
        data = response.json()
        ai_response = data.get("choices", [{}])[0].get("message", {}).get("content", "Sorry, I could not generate a response.")
        
        return ChatResponse(response=ai_response)
        
    except HTTPException:
        raise
    except httpx.TimeoutException:
        raise HTTPException(status_code=408, detail="Request timeout - AI service took too long to respond")
    except httpx.RequestError:
        raise HTTPException(status_code=500, detail="Failed to connect to AI service")

@app.get("/")
async def root():
    return {"message": "MediSync Copilot API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)

