import uuid
from datetime import datetime
from typing import Annotated

from email_validator import EmailNotValidError, validate_email
from pydantic import AfterValidator, BaseModel, ConfigDict, Field, StringConstraints

from app.models import TaskStatus


class TaskBase(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    description: str | None = None


class TaskCreate(TaskBase):
    status: TaskStatus = TaskStatus.TODO


class TaskUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=200)
    description: str | None = None
    status: TaskStatus | None = None
    position: float | None = None


class TaskMove(BaseModel):
    status: TaskStatus
    position: float


class TaskOut(TaskBase):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    status: TaskStatus
    position: float
    created_at: datetime
    updated_at: datetime


def normalize_email(value: str) -> str:
    # Not EmailStr: that also accepts "Ana <ana@example.com>".
    try:
        email = validate_email(value, check_deliverability=False).normalized
        # Greek sigma has two lower-case forms; use one so that case never matters.
        # Not in the domain, already lower case here, where they are different letters.
        local, _, domain = email.rpartition("@")
        return local.lower().replace("ς", "σ") + "@" + domain
    except EmailNotValidError:
        # The library's own message can quote parts of what was sent.
        raise ValueError("Enter a valid email address") from None


class UserCreate(BaseModel):
    # PostgreSQL text cannot hold a null character.
    name: Annotated[
        str,
        StringConstraints(
            strip_whitespace=True, min_length=1, max_length=100, pattern=r"^[^\x00]*$"
        ),
    ]
    email: Annotated[
        str, StringConstraints(strip_whitespace=True), AfterValidator(normalize_email)
    ]
    password: str = Field(min_length=8, max_length=128)


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    name: str
    email: str
    created_at: datetime


class LoginIn(BaseModel):
    # Not checked here: a malformed email is refused like any other wrong detail.
    email: Annotated[str, StringConstraints(strip_whitespace=True)]
    # A plain str would accept half of a surrogate pair, which cannot be hashed.
    password: Annotated[str, StringConstraints(min_length=0)]
