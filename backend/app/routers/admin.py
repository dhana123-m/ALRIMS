from fastapi import APIRouter
from fastapi import Depends

from app.security.roles import require_admin

router = APIRouter(

    prefix="/admin",

    tags=["Admin"]

)


@router.get("/dashboard")
def dashboard(

    current_user=Depends(require_admin)

):

    return {

        "message": "Welcome Admin",

        "user": current_user.username

    }