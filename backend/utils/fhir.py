import requests
import json
from config import settings
from fastapi import HTTPException
from datetime import datetime, timezone

from utils.healthcare_auth import healthcare_headers

PROJECT_ID = settings.GCP_PROJECT_ID
LOCATION = settings.GCP_LOCATION
DATASET_ID = settings.GCP_DATASET_ID
FHIR_STORE_ID = settings.GCP_FHIR_STORE_ID

FHIR_BASE_URL = (
    f"https://healthcare.googleapis.com/v1/projects/{PROJECT_ID}/locations/{LOCATION}"
    f"/datasets/{DATASET_ID}/fhirStores/{FHIR_STORE_ID}/fhir"
)


def get_auth_headers():
    return healthcare_headers("application/fhir+json", FHIR_STORE_ID)


def create_patient_fhir(data: dict):
    url = f"{FHIR_BASE_URL}/Patient"
    headers = get_auth_headers()
    return requests.post(url, headers=headers, data=json.dumps(data))

def update_patient_fhir(patient_id: str, data: dict):
    url = f"{FHIR_BASE_URL}/Patient/{patient_id}"
    headers = get_auth_headers()
    return requests.put(url, headers=headers, data=json.dumps(data))


def create_practitioner_on_fhir(user):
    # Authenticate

    headers = get_auth_headers()
    fhir_url = f"{FHIR_BASE_URL}/Practitioner"

    practitioner_data = {
        "resourceType": "Practitioner",
        "name": [{
            "family": user.username,
            "given": [user.username]
        }],
        "gender": "unknown"
    }


    response = requests.post(fhir_url, headers=headers, json=practitioner_data)

    if response.status_code == 201:
        # ID will be something like "Practitioner/abc123"
        return response.json()["id"]
    else:
        raise Exception(f"Failed to create Practitioner: {response.status_code} {response.text}")

def create_encounter_fhir(patient_id: str, doctor_id: str, encounter_data):
    url = f"{FHIR_BASE_URL}/Encounter"
    headers = get_auth_headers()



    period = {"start": datetime.now(timezone.utc).isoformat()}

  
    period["end"] = datetime.now(timezone.utc).isoformat()

    encounter = {
        "resourceType": "Encounter",
        "status": encounter_data['status'],
        "class": {
            "system": "http://terminology.hl7.org/CodeSystem/v3-ActCode",
            "code": encounter_data['class_code'],
            "display": "Ambulatory"
        },
        "subject": {"reference": f"Patient/{patient_id}"},
        "participant": [
            {"individual": {"reference": f"Practitioner/{doctor_id}"}}
        ],
        "period": period,
        "reasonCode": [
            {"text": encounter_data['reason']}
        ]
    }

    response = requests.post(url, headers=headers, json=encounter)
    return response

def create_encounter_fhir_non(patient_fhir_id: str, doctor_fhir_id: str, encounter_data):
    """
    Create an Encounter in FHIR, store patient and doctor IDs explicitly, and link Medications & Clinical Notes.
    """
    # Build Encounter resource
    encounter_resource = {
        "resourceType": "Encounter",
        "status": "in-progress",
        "class": {"system": "http://terminology.hl7.org/CodeSystem/v3-ActCode",
                  "code": "AMB", "display": "ambulatory"},
        "subject": {"reference": f"Patient/{patient_fhir_id}"},
        "participant": [{"individual": {"reference": f"Practitioner/{doctor_fhir_id}"}}],
        "reasonCode": [{"text": encounter_data.chief_complaint}],
        "diagnosis": [{"condition": {"display": encounter_data.diagnosis}, "use": {"text": "Primary"}}],
        "extension": [
            {"url": "http://example.org/fhir/StructureDefinition/clinical-notes",
             "extension": [
                 {"url": "assessment", "valueString": encounter_data.clinical_notes.assessment or ""},
                 {"url": "follow_up", "valueString": encounter_data.clinical_notes.follow_up or ""},
                 {"url": "next_appointment",
                  "valueDateTime": encounter_data.clinical_notes.next_appointment.isoformat()
                  if encounter_data.clinical_notes.next_appointment else None}
             ]}
        ]
    }

    # Add secondary diagnosis if exists
    if encounter_data.secondary_diagnosis:
        encounter_resource["diagnosis"].append({
            "condition": {"display": encounter_data.secondary_diagnosis},
            "use": {"text": "Secondary"}
        })

    # Remove None values in extensions
    for ext in encounter_resource["extension"][0]["extension"]:
        if ext.get("valueDateTime") is None:
            del ext["valueDateTime"]

    # Send Encounter to FHIR server
    response = requests.post(f"{FHIR_BASE_URL}/Encounter", headers=get_auth_headers(), json=encounter_resource)
    response.raise_for_status()
    encounter_result = response.json()
    encounter_id = encounter_result["id"]

    # Create MedicationRequests
    medication_results = []
    for med in encounter_data.medications or []:
        med_request = {
            "resourceType": "MedicationRequest",
            "status": med.status or "active",
            "intent": "order",
            "subject": {"reference": f"Patient/{patient_fhir_id}"},
            "encounter": {"reference": f"Encounter/{encounter_id}"},
            "medicationCodeableConcept": {"text": med.name},
        }

        # Only add dosage if instruction exists
        if med.instruction or med.size:
            dosage = {"text": med.instruction or ""}
            if med.size:
                dosage["doseAndRate"] = [{"doseQuantity": {"value": med.size, "unit": "mg"}}]
            med_request["dosageInstruction"] = [dosage]

        med_response = requests.post(f"{FHIR_BASE_URL}/MedicationRequest",
                                     headers=get_auth_headers(), json=med_request)
        med_response.raise_for_status()
        medication_results.append(med_response.json())

    return {
        "encounter_id": encounter_id,
        "patient_fhir_id": patient_fhir_id,
        "doctor_fhir_id": doctor_fhir_id,
        "encounter": encounter_result,
        "medications": medication_results
    }



def create_condition_fhir(patient_id, encounter_id, condition_data):
    url = f"{FHIR_BASE_URL}/Condition"
    headers = get_auth_headers()


    condition = {
        "resourceType": "Condition",
        "clinicalStatus": {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                    "code": condition_data["clinicalStatus"]
                }
            ]
        },
        "subject": {"reference": f"Patient/{patient_id}"},
        "encounter": {"reference": f"Encounter/{encounter_id}"},
        "code": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",  # Or ICD-10 if you're using that
                    "code": condition_data["code"],
                    "display": condition_data["display"]
                }
            ]
        },
        "onsetDateTime": datetime.now(timezone.utc).isoformat(),
        "note": [
            {"text": condition_data["note"]}
        ]
    }

    response = requests.post(url, headers=headers, json=condition)
    return response



def create_careplan_fhir(patient_id: str, encounter_id: str, careplan_data: dict):
    url = f"{FHIR_BASE_URL}/CarePlan"
    headers = get_auth_headers()

    careplan = {
        "resourceType": "CarePlan",
        "status": careplan_data['status'],
        "intent": careplan_data['intent'],
        "category": [
            {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/care-plan-category",
                        "code": careplan_data["category_code"]
                    }
                ]
            }
        ],        
        "description": careplan_data["description"],
        "subject": {"reference": f"Patient/{patient_id}"},
        "encounter": {"reference": f"Encounter/{encounter_id}"},
        "period":  {
            "start": careplan_data["startDate"],
            "end": careplan_data["endDate"]
        },
        "note": [
        {
            "text": careplan_data['note']
        }
        ]    }

    response = requests.post(url, headers=headers, json=careplan)
    return response


def create_medication_request_fhir(patient_fhir_id: str, doctor_fhir_id: str, encounter_id: str, med_request):
    url = f"{FHIR_BASE_URL}/MedicationRequest"
    headers = get_auth_headers()

    # Build full FHIR JSON from simplified schema
    fhir_data = {
        "resourceType": "MedicationRequest",
        "status": med_request['status'],
        "intent": med_request['intent'],
        "medicationCodeableConcept": {
            "coding": [
                {
                    "system": "http://www.nlm.nih.gov/research/umls/rxnorm",
                    "code": '12345',
                    "display": med_request['medication_display']
                }
            ]
        },
        "subject": {"reference": f"Patient/{patient_fhir_id}"},
        "encounter": {"reference": f"Encounter/{encounter_id}"},
        "authoredOn": datetime.now(timezone.utc).isoformat(),
        "requester": {"reference": f"Practitioner/{doctor_fhir_id}"},
        "dosageInstruction": [
            {
                "sequence": 1,
                "text": med_request['dosage_text'],
                "timing": {
                    "repeat": {
                        "frequency": med_request['dosage_frequency'],
                        "period": med_request['dosage_period'],
                        "periodUnit": med_request['dosage_period_unit']
                    }
                },
                "route": {
                    "coding": [
                        {"system": "http://terminology.hl7.org/CodeSystem/route-codes",
                         "display": med_request['route_display']}
                    ]
                },
                "doseAndRate": [
                    {
                        "doseQuantity": {
                            "value": med_request['dose_value'],
                            "unit": med_request['dose_unit'],
                            "system": "http://unitsofmeasure.org",
                        }
                    }
                ] if med_request['dose_value'] else []
            }
        ],
        "dispenseRequest": {
            "validityPeriod": {
                "start": datetime.now(timezone.utc).isoformat(),
                "end": datetime.now(timezone.utc).isoformat()
            },
            "numberOfRepeatsAllowed": med_request['repeats_allowed'],
            "quantity": {
                "value": med_request['quantity_value'],
                "unit": med_request['quantity_unit'],
                "system": "http://unitsofmeasure.org",
            } if med_request['quantity_value'] else None,
            "expectedSupplyDuration": {
                "value": med_request['supply_duration_value'],
                "unit": med_request['supply_duration_unit'],
                "system": "http://unitsofmeasure.org",
            } if med_request['supply_duration_value'] else None
        }
    }

    response = requests.post(url, headers=headers, json=fhir_data)
    return response


def create_diagnostic_report_fhir(patient_fhir_id: str, doctor_fhir_id: str, encounter_id: str, diag_data):
    url = f"{FHIR_BASE_URL}/DiagnosticReport"
    headers = get_auth_headers()

    fhir_data = {
        "resourceType": "DiagnosticReport",
        "status": diag_data.status,
        "category": [
            {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/diagnostic-service-sections",
                        "code": diag_data.category_code
                    }
                ]
            }
        ],
        "code": {
            "coding": [
                {
                    "system": "http://loinc.org",
                    "code": diag_data.code,
                    "display": diag_data.code_display
                }
            ]
        },
        "subject": {"reference": f"Patient/{patient_fhir_id}"},
        "performer": [{"reference": f"Practitioner/{doctor_fhir_id}"}],
        "effectiveDateTime": diag_data.effective_datetime,
        "issued": diag_data.issued_datetime,
        "conclusion": diag_data.conclusion,
        "encounter": {"reference": f"Encounter/{encounter_id}"}
    }

    response = requests.post(url, headers=headers, json=fhir_data)
    return response

def create_encounter_with_resources(patient_id, doctor_id, encounter_data, conditions=[], careplans=[], medications=[], diagnostics=[]):
    # 1. Create Encounter
    encounter_response = create_encounter_fhir(patient_id, doctor_id, encounter_data)
    if encounter_response.status_code not in (200, 201):
        return {"error": "Failed to create encounter", "details": encounter_response.json()}

    encounter_fhir_id = encounter_response.json().get("id")
    if not encounter_fhir_id:
        return {"error": "Encounter ID missing in response", "details": encounter_response.json()}

    # 2. Create Conditions
    for cond in conditions:
        if cond.get("onsetDate"):  # Ensure date is provided
            create_condition_fhir(patient_id, encounter_fhir_id, cond)

    # 3. Create CarePlans
    for cp in careplans:
        if cp.get("startDate") and cp.get("endDate"):
            create_careplan_fhir(patient_id, encounter_fhir_id, cp)

    # 4. Create Medications
    for med in medications:
        # Ensure required fields are set
        if med.dispense_start and med.medication_code:
            create_medication_request_fhir(patient_id, doctor_id, encounter_fhir_id, med)

    # 5. Create Diagnostic Reports
    for diag in diagnostics:
        if diag.effective_datetime:
            create_diagnostic_report_fhir(patient_id, doctor_id, encounter_fhir_id, diag)

    return {"success": True, "encounter_id": encounter_fhir_id}

def create_imaging_study(patient_id, encounter_id, study_uid, series_uid, sop_uid):
    print('reached the fhir image study')
    headers = get_auth_headers()
    url = f"{FHIR_BASE_URL}/ImagingStudy"

    study = {
        "resourceType": "ImagingStudy",
        "status": "available",
        "identifier": [
            {
                "system": "urn:dicom:uid",
                "value": study_uid
            }
        ],
        "subject": {
            "reference": f"Patient/{patient_id}"
        },
        "encounter": {
            "reference": f"Encounter/{encounter_id}"
        },
        "started": datetime.utcnow().isoformat() + "Z",
        "series": [
            {
                "uid": series_uid,
                "modality": {
                    "system": "http://dicom.nema.org/resources/ontology/DCM",
                    "code": "CT"
                },
                "instance": [
                    {
                        "uid": sop_uid,
                        "sopClass": {
                            "system": "urn:ietf:rfc:3986",
                            "code": "1.2.840.10008.5.1.4.1.1.2"
                        },
                        "title": "CT Slice"
                    }
                ]
            }
        ]
    }

    response = requests.post(url, headers=headers, json=study)
    if response.status_code >= 400:
        raise Exception(f"FHIR post failed: {response.text}")

    return response.json()


def create_family_history(patient_id, relationship, condition):
    
    fhir_resource = {
        "resourceType": "FamilyMemberHistory",
        "status": "completed",
        "patient": {
            "reference": f"Patient/{patient_id}"
        },
        "relationship": {
            "text": relationship
        },
        "note": [
            {
                "text": condition
            }
        ]
    }

    headers = get_auth_headers()


    response = requests.post(f"{FHIR_BASE_URL}/FamilyMemberHistory", json=fhir_resource, headers=headers)

    if response.status_code >= 400:
        raise HTTPException(status_code=response.status_code, detail=response.text)

    return response.json()


def create_allergy(patient_id, allergy_text):
    
    fhir_resource = {
        "resourceType": "AllergyIntolerance",
        "patient": {"reference": f"Patient/{patient_id}"},
        "code": {
            "text": allergy_text  
        }
    }
    headers = get_auth_headers()
    response = requests.post(f"{FHIR_BASE_URL}/Patient/{patient_id}/AllergyIntolerance", json=fhir_resource, headers=headers)



    if response.status_code >= 400:
        raise HTTPException(status_code=response.status_code, detail=response.text)

    return response.json()


