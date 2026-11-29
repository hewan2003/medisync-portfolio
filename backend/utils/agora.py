from fastapi import HTTPException
from config import settings
from datetime import datetime, timedelta


AGORA_APP_ID ="AGORA_APP_ID"
AGORA_APP_CERTIFICATE = "AGORA_APP_CERTIFICATE"

def generate_agora_token(channel_name: str, uid: int, role: int = 1, expire_minutes: int = 60):
    """
    Generates a token for a given channel and user.
    Role: 1 = publisher, 2 = subscriber
    """
    if not settings.AGORA_APP_ID or not settings.AGORA_APP_CERTIFICATE:
        raise HTTPException(status_code=503, detail="Agora is not configured")

    from agora_token_builder import RtcTokenBuilder

    expiration_time = int((datetime.now() + timedelta(minutes=expire_minutes)).timestamp())

    token = RtcTokenBuilder.buildTokenWithUid(
        AGORA_APP_ID, AGORA_APP_CERTIFICATE,
        channel_name, uid, role, expiration_time
    )
    return token
