from fastapi import HTTPException
from google import auth
from google.auth.exceptions import DefaultCredentialsError
from google.auth.transport.requests import Request

from config import settings


def healthcare_headers(content_type: str, store_id: str) -> dict[str, str]:
    if not all((settings.GCP_PROJECT_ID, settings.GCP_DATASET_ID, store_id)):
        raise HTTPException(status_code=503, detail="Google Cloud Healthcare is not configured")

    try:
        credentials, _ = auth.default(scopes=["https://www.googleapis.com/auth/cloud-healthcare"])
        credentials.refresh(Request())
    except DefaultCredentialsError as error:
        raise HTTPException(status_code=503, detail="Google Cloud credentials are unavailable") from error

    return {"Authorization": f"Bearer {credentials.token}", "Content-Type": content_type}
