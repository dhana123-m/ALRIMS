from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserRegister
from app.security.hashing import hash_password
from app.security.hashing import verify_password



def get_user_by_username(db: Session, username: str):
    return db.query(User).filter(User.username == username).first()


def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()


def create_user(db: Session, user: UserRegister):

    db_user = User(
        username=user.username,
        full_name=user.full_name,
        email=user.email,
        password=hash_password(user.password),
        role= "Admin"
    )

    db.add(db_user)

    db.commit()

    db.refresh(db_user)

    return db_user

def authenticate_user(
    db,
    username: str,
    password: str
):

    user = get_user_by_username(
        db,
        username
    )

    if not user:

        return None

    if not verify_password(
        password,
        user.password
    ):

        return None

    return user