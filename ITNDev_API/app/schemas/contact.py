"""Contact API request/response schemas."""

from typing import Any
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

from app.schemas.common import RequestIdData


class ContactCreateRequest(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "name": "Priya Sharma",
                "email": "priya@company.com",
                "phone": "+91 91402 43966",
                "companyName": "Acme Industries",
                "service": "networking",
                "message": "We need help with office networking and AMC.",
            }
        }
    )

    name: str = Field(..., min_length=1, max_length=200, description="Full name")
    email: EmailStr
    phone: str | None = Field(default=None, max_length=50)
    companyName: str | None = Field(default=None, max_length=200)
    service: str | None = Field(default=None, max_length=200)
    message: str = Field(..., min_length=1, max_length=5000)

    @field_validator("name", "message")
    @classmethod
    def required_text(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("This field is required.")
        return cleaned

    @field_validator("phone", "companyName", "service", mode="before")
    @classmethod
    def empty_to_none(cls, value: Any) -> Any:
        if value is None:
            return None
        if isinstance(value, str) and not value.strip():
            return None
        return value


class ContactCreateResponseData(RequestIdData):
    pass


class ContactRecordData(BaseModel):
    requestId: UUID
    name: str
    email: str
