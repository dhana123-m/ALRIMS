from fastapi import FastAPI

from app.database.database import Base
from app.database.database import engine
from app.routers.auth import router as auth_router

from app.models.user import User
from fastapi.openapi.utils import get_openapi
from app.routers.admin import router as admin_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ALRIMS API",
    version="1.0.0",
    description="AI-Powered Lunar Resource Intelligence & Mission Planning System",
)

app.include_router(auth_router)
app.include_router(admin_router)
@app.get("/")
def home():

    return {

        "project": "ALRIMS",

        "status": "Running"

    }


@app.get("/health")
def health():

    return {

        "database": "Connected",

        "backend": "Healthy"

    }