from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=Path(__file__).with_name(".env"), extra="ignore")

    DATABASE_URL: str = "sqlite:///./medisync.db"
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    CORS_ORIGINS: str = "http://localhost:3000,http://127.0.0.1:3000"
    SECURE_COOKIES: bool = False
    OPENROUTER_API_KEY: str = ""
    GCP_PROJECT_ID: str = ""
    GCP_LOCATION: str = "us-central1"
    GCP_DATASET_ID: str = ""
    GCP_FHIR_STORE_ID: str = ""
    GCP_DICOM_STORE_ID: str = ""
    MEDGEMMA_ENDPOINT: str = ""
    AGORA_APP_ID: str = ""
    AGORA_APP_CERTIFICATE: str = ""


settings = Settings()
