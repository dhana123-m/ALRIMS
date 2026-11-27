from sqlalchemy import Column
from sqlalchemy import DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class BaseModel(Base):

    __abstract__ = True

    id = Column(
        "id",
        primary_key=True,
        autoincrement=True
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )

    deleted_at = Column(
        DateTime(timezone=True),
        nullable=True
    )