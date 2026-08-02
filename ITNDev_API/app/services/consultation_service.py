"""Consultation request business logic."""

from datetime import date
from uuid import UUID

from app.core.exceptions import DatabaseAppError
from app.core.logging import get_logger
from app.repositories.consultation_repository import ConsultationRepository
from app.repositories.records import ConsultationRequestRecord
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


class ConsultationService:
    def __init__(self, repository: ConsultationRepository):
        self.repository = repository

    async def create(
        self,
        *,
        full_name: str,
        company_name: str,
        email: str,
        phone: str,
        service: str,
        project_details: str,
        business_type: str | None = None,
        employees: str | None = None,
        budget: str | None = None,
        contact_method: str | None = None,
        meeting_date: date | None = None,
        message: str | None = None,
        intent: str | None = "consultation",
        created_by: UUID | None = None,
    ) -> ConsultationRequestRecord:
        try:
            name = require_text(full_name, "Full name", max_length=200)
            company = require_text(company_name, "Company name", max_length=200)
            normalized_email = normalize_email(email, required=True)
            normalized_phone = normalize_phone(phone, required=True)
            selected_service = validate_service(service, required=True)
            details = require_text(project_details, "Project details", max_length=8000)
            selected_business_type = validate_business_type(business_type, required=False)
            employee_range = optional_text(employees, max_length=80)
            budget_range = optional_text(budget, max_length=120)
            preferred_contact = optional_text(contact_method, max_length=80)
            notes = optional_text(message, max_length=5000)
            request_intent = optional_text(intent, max_length=80) or "consultation"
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
                logger.error("Consultation created but could not be reloaded id=%s", request_id)
                raise DatabaseAppError("Consultation request was saved but could not be loaded.")
            logger.info("Consultation request created id=%s", request_id)
            return record
        except DatabaseAppError:
            logger.error("Repository error while creating consultation request")
            raise

    async def get_by_id(self, request_id: UUID) -> ConsultationRequestRecord | None:
        return await self.repository.get_by_id(request_id)

    async def soft_delete(self, request_id: UUID, *, updated_by: UUID | None = None) -> None:
        await self.repository.soft_delete(request_id, updated_by=updated_by)
