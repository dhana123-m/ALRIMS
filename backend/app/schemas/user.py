from pydantic import BaseModel
from pydantic import EmailStr


class UserRegister(BaseModel):

    username: str

    full_name: str

    email: EmailStr

    password: str


class UserLogin(BaseModel):

    username: str

    password: str


class UserResponse(BaseModel):

    id: int

    username: str

    email: EmailStr

    full_name: str

    is_active: bool
    
    role: str

    class Config:

        from_attributes = True
        
class Token(BaseModel):

    access_token: str

    token_type: str        
        
        