"""Quote API request/response schemas."""

from datetime import date
from typing import Any

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

from app.schemas.common import RequestIdData


class QuoteCreateRequest(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "name": "Anita Desai",
                "companyName": "Quote Co",
                "email": "anita@company.com",
                "phone": "+91 91402 43966",
                "service": "AI Integration & Automation",
                "projectDetails": "WhatsApp AI for lead qualification.",
                "intent": "quote",
            }
        }
    )

    name: str = Field(..., min_length=1, max_length=200)
    companyName: str | None = Field(default=None, max_length=200)
    email: EmailStr
    phone: str = Field(..., min_length=7, max_length=50)
    businessType: str | None = Field(default=None, max_length=120)
    employees: str | None = Field(default=None, max_length=80)
    service: str = Field(..., min_length=1, max_length=200)
    projectDetails: str = Field(..., min_length=1, max_length=8000)
    budget: str | None = Field(default=None, max_length=120)
    contactMethod: str | None = Field(default=None, max_length=80)
    meetingDate: date | None = None
    message: str | None = Field(default=None, max_length=5000)
    intent: str | None = Field(default="quote", max_length=80)

    @field_validator("name", "service", "projectDetails", "phone")
    @classmethod
    def required_text(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("This field is required.")
        return cleaned

    @field_validator(
        "companyName",
        "businessType",
        "employees",
        "budget",
        "contactMethod",
        "message",
        mode="before",
    )
    @classmethod
    def empty_to_none(cls, value: Any) -> Any:
        if value is None:
            return None
        if isinstance(value, str) and not value.strip():
            return None
        return value


class QuoteCreateResponseData(RequestIdData):
    pass
