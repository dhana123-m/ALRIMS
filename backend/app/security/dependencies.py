from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from fastapi.security import HTTPBearer
from fastapi.security import HTTPAuthorizationCredentials

from app.database.database import get_db

from app.models.user import User

from app.security.jwt import verify_token

security = HTTPBearer()


def get_current_user(

    credentials: HTTPAuthorizationCredentials = Depends(security),

    db: Session = Depends(get_db)

):

    token = credentials.credentials

    payload = verify_token(token)

    if payload is None:

        raise HTTPException(

            status_code=401,

            detail="Invalid Token"

        )

    username = payload["sub"]

    user = db.query(User).filter(
        User.username == username
    ).first()

    if user is None:

        raise HTTPException(

            status_code=404,

            detail="User not found"

        )

    return user