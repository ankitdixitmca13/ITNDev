"""Newsletter API request/response schemas."""

from typing import Any
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


class NewsletterSubscribeRequest(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "email": "updates@company.com",
                "source": "website",
            }
        }
    )

    email: EmailStr
    source: str | None = Field(default="website", max_length=120)

    @field_validator("source", mode="before")
    @classmethod
    def empty_to_default(cls, value: Any) -> Any:
        if value is None:
            return "website"
        if isinstance(value, str) and not value.strip():
            return "website"
        return value


class NewsletterSubscribeResponseData(BaseModel):
    requestId: UUID
    status: str = Field(..., examples=["created"])
