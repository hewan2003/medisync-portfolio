from fastapi import Depends, HTTPException, status, Request
from jose import jwt, JWTError
from config import settings

def get_user(request: Request):

    token = request.cookies.get('auth_token')

    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Unauthorized access')
    try:

        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        return payload    
    
    except JWTError :
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail='Invalid token')
    

def role_required(required_roles: list[str]):
    
    def wrapper(user= Depends(get_user)):
        if user['role'] not in required_roles:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail='Access denied')
        
    return wrapper
