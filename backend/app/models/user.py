from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Boolean

from app.models.base import BaseModel


class User(BaseModel):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    username = Column(String(100), unique=True, nullable=False)

    email = Column(String(150), unique=True, nullable=False)

    password = Column(String(255), nullable=False)

    full_name = Column(String(150))

    is_active = Column(Boolean, default=True)
    
    role = Column(
    String(30),
    default="Scientist"
)