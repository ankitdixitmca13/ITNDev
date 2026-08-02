"""Shared API response schemas."""

from datetime import datetime
from typing import Any, Generic, TypeVar
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

T = TypeVar("T")


class ApiResponse(BaseModel, Generic[T]):
    success: bool = True
    message: str
    requestId: str | None = Field(
        default=None,
        description="Correlation ID for this HTTP request (also returned as X-Request-ID).",
    )
    data: T | None = None


class ApiErrorResponse(BaseModel):
    success: bool = False
    message: str
    requestId: str | None = None
    errors: list[Any] | None = None
    data: dict[str, Any] | None = None


class RequestIdData(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={"example": {"requestId": "3da47238-378e-46dd-92c1-3e5668fd0ae9"}}
    )

    requestId: UUID = Field(..., description="Persisted domain record identifier")


class HealthData(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "application": "ITN DevTech API",
                "version": "v1",
                "database": "up",
                "timestamp": "2026-08-01T13:00:00+00:00",
                "environment": "development",
            }
        }
    )

    application: str
    version: str
    database: str
    timestamp: datetime
    environment: str
