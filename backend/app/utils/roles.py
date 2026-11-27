from enum import Enum


class UserRole(str, Enum):

    ADMIN = "Admin"

    SCIENTIST = "Scientist"

    ANALYST = "Analyst"