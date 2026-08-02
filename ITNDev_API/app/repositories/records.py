"""Shared repository record types (plain Python objects)."""

from dataclasses import dataclass
from datetime import date, datetime
from uuid import UUID


@dataclass(slots=True)
class ContactRequestRecord:
    id: UUID
    full_name: str
    email: str
    phone: str | None
    company_name: str | None
    service: str | None
    message: str
    created_at: datetime
    updated_at: datetime | None = None
    is_active: bool = True


@dataclass(slots=True)
class ConsultationRequestRecord:
    id: UUID
    full_name: str
    company_name: str
    email: str
    phone: str
    service: str
    project_details: str | None = None
    business_type: str | None = None
    employees: str | None = None
    budget: str | None = None
    contact_method: str | None = None
    meeting_date: date | None = None
    message: str | None = None
    intent: str | None = None
    created_at: datetime | None = None
    is_active: bool = True


@dataclass(slots=True)
class QuoteRequestRecord:
    id: UUID
    full_name: str
    email: str
    phone: str
    service: str
    company_name: str | None = None
    project_details: str | None = None
    business_type: str | None = None
    employees: str | None = None
    budget: str | None = None
    contact_method: str | None = None
    meeting_date: date | None = None
    message: str | None = None
    intent: str | None = None
    created_at: datetime | None = None
    is_active: bool = True


@dataclass(slots=True)
class NewsletterSubscriberRecord:
    id: UUID
    email: str
    source: str | None
    created_at: datetime
    is_active: bool = True


@dataclass(slots=True)
class NewsletterSubscribeResult:
    id: UUID
    status: str  # "created" | "duplicate"
