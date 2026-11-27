from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.user import UserRegister
from app.schemas.user import UserResponse

from app.schemas.user import UserLogin
from app.schemas.user import Token

from app.security.dependencies import get_current_user

from app.security.jwt import create_access_token

from app.services.auth_service import authenticate_user

from app.services.auth_service import (
    create_user,
    get_user_by_username,
    get_user_by_email,
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=201,
)
def register(
    user: UserRegister,
    db: Session = Depends(get_db),
):

    if get_user_by_username(db, user.username):

        raise HTTPException(
            status_code=400,
            detail="Username already exists",
        )

    if get_user_by_email(db, user.email):

        raise HTTPException(
            status_code=400,
            detail="Email already exists",
        )

    return create_user(db, user)

@router.post(
    "/login",
    response_model=Token
)
def login(
    user: UserLogin,
    db: Session = Depends(get_db)
):

    db_user = authenticate_user(
        db,
        user.username,
        user.password
    )

    if not db_user:

        raise HTTPException(
            status_code=401,
            detail="Invalid username or password"
        )

    token = create_access_token(
        {
            "sub": db_user.username,
            "role": db_user.role    
        }
    )

    return {

        "access_token": token,

        "token_type": "bearer"

    }

@router.get(
    "/me",
    response_model=UserResponse
)
def me(

    current_user=Depends(get_current_user)

):

    return current_user