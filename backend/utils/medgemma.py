from fastapi import HTTPException

from config import settings


def call_medgemma3(prompt: str, image_urls: list[str]) -> str:
    if not settings.MEDGEMMA_ENDPOINT:
        raise HTTPException(status_code=503, detail="MedGemma is not configured")

    from google.cloud import aiplatform

    content = [{"type": "text", "text": prompt}]
    content.extend({"type": "image_url", "image_url": {"url": url}} for url in image_urls)
    endpoint = aiplatform.Endpoint(endpoint_name=settings.MEDGEMMA_ENDPOINT)
    response = endpoint.predict(instances=[{
        "@requestFormat": "chatCompletions",
        "messages": [
            {"role": "system", "content": [{"type": "text", "text": "Assist with reviewing synthetic clinical cases for this prototype."}]},
            {"role": "user", "content": content},
        ],
        "max_tokens": 300,
        "temperature": 0,
    }])
    if not response.predictions:
        raise HTTPException(status_code=502, detail="MedGemma returned no predictions")
    return response.predictions["choices"][0]["message"]["content"]


def call_medgemma_analysis(prompt: str) -> str:
    return call_medgemma3(prompt, [])
