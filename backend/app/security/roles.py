from fastapi import Depends
from fastapi import HTTPException

from app.security.dependencies import get_current_user


def require_admin(

    current_user=Depends(get_current_user)

):

    if current_user.role != "Admin":

        raise HTTPException(

            status_code=403,

            detail="Admin access required"

        )

    return current_user


def require_scientist(

    current_user=Depends(get_current_user)

):

    if current_user.role not in [

        "Scientist",

        "Admin"

    ]:

        raise HTTPException(

            status_code=403,

            detail="Scientist access required"

        )

    return current_user