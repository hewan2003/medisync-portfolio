import requests

from config import settings
from utils.healthcare_auth import healthcare_headers


DICOM_STORE_ID = settings.GCP_DICOM_STORE_ID
DICOM_BASE_URL = (
    f"https://healthcare.googleapis.com/v1/projects/{settings.GCP_PROJECT_ID}"
    f"/locations/{settings.GCP_LOCATION}/datasets/{settings.GCP_DATASET_ID}"
    f"/dicomStores/{DICOM_STORE_ID}"
)


def upload_dicom_to_cloud(filepath):
    headers = healthcare_headers("application/dicom", DICOM_STORE_ID)
    with open(filepath, "rb") as dicom_file:
        response = requests.post(
            f"{DICOM_BASE_URL}/dicomWeb/studies", headers=headers, data=dicom_file, timeout=30
        )
    response.raise_for_status()
    return {"status_code": response.status_code, "location_header": response.headers.get("Location")}
