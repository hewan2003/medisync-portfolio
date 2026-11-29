from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware
from jose import jwt, JWTError
from config import settings

class AuthMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request:Request, call_next):
        token = request.cookies.get('auth_token')

        if token:
            try:
                payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
                request.state.user = {
                    'id': payload.get('id'),
                    'role': payload.get('role')
                }
            except JWTError:
                request.state.user = None
            
        else:
            request.state.user = None

        response = await call_next(request)
        return response
