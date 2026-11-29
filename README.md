# MediSync

MediSync is a team-built telehealth prototype. It connects a doctor directory and appointment booking with patient and clinician dashboards, video consultations, and medical-record workflows.

## What to explore

| Workflow | Implementation |
| --- | --- |
| Account and scheduling | Next.js screens and FastAPI routes for signup, login, doctor search, availability, and appointments |
| Teleconsultation | Agora video interface and backend token generation |
| Records and imaging | Google Cloud Healthcare integrations for FHIR records and DICOM images |
| AI assistance | An OpenRouter navigation assistant and a Vertex AI MedGemma prototype for reviewing synthetic cases |

The [Next.js frontend](frontend) calls the [FastAPI backend](backend). SQLAlchemy stores app data in a local SQLite database by default. This portfolio snapshot provides example configuration and starts with an empty database. Use synthetic data when trying the prototype.

## Run locally

Use Python 3.10 or later and Node.js 20 or later. Start the API and web app in separate terminals.

**API**

```bash
cd backend
python -m venv .venv
# Activate .venv using your shell, then install dependencies.
python -m pip install -r requirements.txt
```

Copy `backend/.env.example` to `backend/.env` and set `SECRET_KEY` using the output of `python -c "import secrets; print(secrets.token_urlsafe(32))"`. From `backend`, start the API with `python -m uvicorn main:app --reload --port 8001`. The API reference is at [localhost:8001/docs](http://localhost:8001/docs).

**Web app**

```bash
cd frontend
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The frontend defaults to `http://localhost:8001`. To customize it, copy `frontend/.env.local.example` to `frontend/.env.local`.

For cloud-backed workflows, set the relevant values from `backend/.env.example` and use Google Application Default Credentials for Google Cloud integrations. Agora uses an app ID on the frontend and an app ID and certificate on the backend. Keep those settings in your local environment.

UI component attributions are in the [patient dashboard](frontend/src/app/dashboard/Attributions.md) and [clinician dashboard](frontend/src/app/DoctorFinal/Attributions.md).
