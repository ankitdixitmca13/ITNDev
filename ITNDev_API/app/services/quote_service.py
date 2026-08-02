"""Quote request business logic."""

from datetime import date
from uuid import UUID

from app.core.exceptions import DatabaseAppError
from app.core.logging import get_logger
from app.repositories.quote_repository import QuoteRepository
from app.repositories.records import QuoteRequestRecord
from app.services.exceptions import BusinessValidationError, InvalidRequestError
from app.services.validation import (
    normalize_email,
    normalize_phone,
    optional_text,
    require_text,
    validate_business_type,
    validate_service,
)

logger = get_logger(__name__)


class QuoteService:
    def __init__(self, repository: QuoteRepository):
        self.repository = repository

    async def create(
        self,
        *,
        full_name: str,
        email: str,
        phone: str,
        service: str,
        project_details: str,
        company_name: str | None = None,
        business_type: str | None = None,
        employees: str | None = None,
        budget: str | None = None,
        contact_method: str | None = None,
        meeting_date: date | None = None,
        message: str | None = None,
        intent: str | None = "quote",
        created_by: UUID | None = None,
    ) -> QuoteRequestRecord:
        try:
            name = require_text(full_name, "Full name", max_length=200)
            normalized_email = normalize_email(email, required=True)
            normalized_phone = normalize_phone(phone, required=True)
            selected_service = validate_service(service, required=True)
            details = require_text(project_details, "Project details", max_length=8000)
            company = optional_text(company_name, max_length=200)
            selected_business_type = validate_business_type(business_type, required=False)
            employee_range = optional_text(employees, max_length=80)
            budget_range = optional_text(budget, max_length=120)
            preferred_contact = optional_text(contact_method, max_length=80)
            notes = optional_text(message, max_length=5000)
            request_intent = optional_text(intent, max_length=80) or "quote"
        except (BusinessValidationError, InvalidRequestError):
            raise

        try:
            request_id = await self.repository.create(
                full_name=name,
                company_name=company,
                email=normalized_email,
                phone=normalized_phone,
                business_type=selected_business_type,
                employees=employee_range,
                service=selected_service,
                project_details=details,
                budget=budget_range,
                contact_method=preferred_contact,
                meeting_date=meeting_date,
                message=notes,
                intent=request_intent,
                created_by=created_by,
            )
            record = await self.repository.get_by_id(request_id)
            if record is None:
                logger.error("Quote created but could not be reloaded id=%s", request_id)
                raise DatabaseAppError("Quote request was saved but could not be loaded.")
            logger.info("Quote request created id=%s", request_id)
            return record
        except DatabaseAppError:
            logger.error("Repository error while creating quote request")
            raise

    async def get_by_id(self, request_id: UUID) -> QuoteRequestRecord | None:
        return await self.repository.get_by_id(request_id)

    async def soft_delete(self, request_id: UUID, *, updated_by: UUID | None = None) -> None:
        await self.repository.soft_delete(request_id, updated_by=updated_by)
