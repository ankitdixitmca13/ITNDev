"""Shared input normalization and field validation for services."""

from __future__ import annotations

import re

from app.core.logging import get_logger
from app.services.exceptions import BusinessValidationError, InvalidRequestError

logger = get_logger(__name__)

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")

ALLOWED_BUSINESS_TYPES = frozenset(
    {
        "SME / Small Business",
        "Corporate / Mid-market",
        "Manufacturing",
        "Healthcare",
        "Education",
        "Retail / Hospitality",
        "Finance",
        "Startup",
        "Other",
    }
)

ALLOWED_SERVICES = frozenset(
    {
        "IT Networking & Infrastructure",
        "Development & Maintenance",
        "Cloud Infrastructure",
        "AI Integration & Automation",
        "SEO & Digital Growth",
        "Software Development",
        "Managed IT Support & AMC",
        "Multiple / Not sure yet",
    }
)


def trim(value: str | None) -> str:
    return "" if value is None else str(value).strip()


def normalize_email(value: str | None, *, required: bool = True) -> str | None:
    email = trim(value).lower()
    if not email:
        if required:
            logger.warning("Validation failure: email is required")
            raise BusinessValidationError("Email is required.")
        return None
    if not EMAIL_RE.match(email):
        logger.warning("Validation failure: invalid email format")
        raise BusinessValidationError("Enter a valid email address.")
    return email


def normalize_phone(value: str | None, *, required: bool = False) -> str | None:
    raw = trim(value)
    if not raw:
        if required:
            logger.warning("Validation failure: phone is required")
            raise BusinessValidationError("Phone number is required.")
        return None

    # Keep leading + and digits only; drop spaces/dashes/parentheses.
    has_plus = raw.startswith("+")
    digits = re.sub(r"\D", "", raw)
    if len(digits) < 10:
        logger.warning("Validation failure: phone too short")
        raise BusinessValidationError("Enter a valid phone number (10+ digits).")

    normalized = f"+{digits}" if has_plus else digits
    return normalized


def require_text(value: str | None, field_label: str, *, max_length: int | None = None) -> str:
    cleaned = trim(value)
    if not cleaned:
        logger.warning("Validation failure: missing field %s", field_label)
        raise BusinessValidationError(f"{field_label} is required.")
    if max_length is not None and len(cleaned) > max_length:
        logger.warning("Validation failure: %s exceeds max length", field_label)
        raise InvalidRequestError(f"{field_label} is too long.")
    return cleaned


def optional_text(value: str | None, *, max_length: int | None = None) -> str | None:
    cleaned = trim(value)
    if not cleaned:
        return None
    if max_length is not None and len(cleaned) > max_length:
        raise InvalidRequestError("Input is too long.")
    return cleaned


def validate_business_type(value: str | None, *, required: bool = False) -> str | None:
    cleaned = optional_text(value)
    if cleaned is None:
        if required:
            raise BusinessValidationError("Business type is required.")
        return None
    if cleaned not in ALLOWED_BUSINESS_TYPES:
        logger.warning("Validation failure: invalid business type %s", cleaned)
        raise BusinessValidationError("Invalid business type.")
    return cleaned


def validate_service(value: str | None, *, required: bool = True) -> str | None:
    cleaned = optional_text(value)
    if cleaned is None:
        if required:
            raise BusinessValidationError("Service is required.")
        return None
    if cleaned not in ALLOWED_SERVICES:
        logger.warning("Validation failure: invalid service %s", cleaned)
        raise BusinessValidationError("Invalid requested service.")
    return cleaned
