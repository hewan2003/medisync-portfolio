from datetime import timedelta, datetime
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, Response, Request
from pydantic import BaseModel
from sqlalchemy.orm import Session
from starlette import status
from db.setup_db import SessionLocal
from db.dependency import get_db
from db.models.user import User
from passlib.context import CryptContext
from fastapi.security import OAuth2PasswordRequestForm, OAuth2PasswordBearer
from jose import jwt, JWTError
from config import settings
from fastapi.responses import JSONResponse
from utils.fhir import create_patient_fhir



router = APIRouter(
    prefix='/auth',
    tags=['auth']
)

SECRET_KEY = settings.SECRET_KEY
ALGORITHM = settings.ALGORITHM

bcrypt_context = CryptContext(schemes=['bcrypt'], deprecated='auto')
oauth2_bearer = OAuth2PasswordBearer(tokenUrl='auth/token')

class CreateUserRequest(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class LoginRequest(BaseModel):
    username: str
    password: str

db_dependency = Annotated[Session, Depends(get_db)]

@router.post('/signup', status_code = status.HTTP_201_CREATED)
async def create_user(db: db_dependency, create_user_request: CreateUserRequest):

    new_user = User(
        username = create_user_request.username,
        hashed_password = bcrypt_context.hash(create_user_request.password),
        role='user'
    )

    if settings.GCP_PROJECT_ID and settings.GCP_FHIR_STORE_ID:
        patient_data = {
            "resourceType": "Patient",
            "name": [{"given": [new_user.username.split("@")[0]]}],
            "gender": "unknown",
        }
        response = create_patient_fhir(patient_data)
        if not response.ok:
            raise HTTPException(status_code=502, detail="Could not create the FHIR patient")
        new_user.fhir_patient_id = response.json().get("id")

    db.add(new_user)
    db.commit()
    return {"message": "User created", "fhir_patient_id": new_user.fhir_patient_id}


@router.post('/login', status_code=status.HTTP_200_OK)  # Remove response_model since we're using JSONResponse
async def login(data: LoginRequest, db: db_dependency):
    username = data.username
    password = data.password
    
    user = authenticate_user(username, password, db)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                          detail='Could not validate user')
    
    token = create_access_token(user.username, user.id, user.role, timedelta(minutes=20))
    
    response = JSONResponse(
        content={"access_token": token, "token_type": "bearer"},
        status_code=status.HTTP_200_OK
    )
    
    response.set_cookie(
        key="auth_token",
        value=token,
        httponly=True,
        secure=settings.SECURE_COOKIES,
        samesite="none" if settings.SECURE_COOKIES else "lax",
        max_age=1200,  # 20 minutes in seconds
    )
    
    return response

@router.get('/me')    
def is_logged_in(request: Request, db: db_dependency):
    user = request.state.user
    if user:
        role = user['role']
        return {'authenticated': True, 'role': role}
    return {'authenticated': False, 'role': None}

def authenticate_user(username: str, password: str, db):
    user = db.query(User).filter(User.username == username).first()

    if not user:
        print('user not found')
        return False
    if not bcrypt_context.verify(password, user.hashed_password):
        return False

    return user

def create_access_token(username: str, user_id: int, user_role: str, expires_delta: timedelta):
    
    encode = {'sub': username, 'id': user_id, 'role': user_role}
    expires = datetime.now() + expires_delta
    encode.update({'exp': expires})
    
    token= jwt.encode(encode, SECRET_KEY, algorithm=ALGORITHM)
    
    return token


async def get_current_user(token: Annotated[str, Depends(oauth2_bearer)]):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        
        username : str = payload.get('sub')
        user_id: int = payload.get('id')

        if username is None or user_id is None:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                                detail='Could not validate user')
        
        return {'username': username, 'id': user_id}
    
    except JWTError:
        
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail='could not validate user')
    

def get_user(request: Request, db: db_dependency) -> User:
    user = request.state.user

    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail = 'User not found')
    
    user_id = user['id']

    try:
        user_found = db.query(User).filter(User.id == user_id).first()
        return user_found
    except:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail= 'User not found')



