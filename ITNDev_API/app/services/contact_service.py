"""Contact request business logic."""

from uuid import UUID

from app.core.exceptions import DatabaseAppError
from app.core.logging import get_logger
from app.repositories.contact_repository import ContactRepository
from app.repositories.records import ContactRequestRecord
from app.services.exceptions import BusinessValidationError, InvalidRequestError
from app.services.validation import normalize_email, normalize_phone, optional_text, require_text

logger = get_logger(__name__)


class ContactService:
    def __init__(self, repository: ContactRepository):
        self.repository = repository

    async def create(
        self,
        *,
        full_name: str,
        email: str,
        message: str,
        phone: str | None = None,
        company_name: str | None = None,
        service: str | None = None,
        created_by: UUID | None = None,
    ) -> ContactRequestRecord:
        try:
            name = require_text(full_name, "Full name", max_length=200)
            normalized_email = normalize_email(email, required=True)
            body = require_text(message, "Message", max_length=5000)
            normalized_phone = normalize_phone(phone, required=False)
            company = optional_text(company_name, max_length=200)
            topic = optional_text(service, max_length=200)
        except (BusinessValidationError, InvalidRequestError):
            raise

        try:
            request_id = await self.repository.create(
                full_name=name,
                email=normalized_email,
                phone=normalized_phone,
                company_name=company,
                service=topic,
                message=body,
                created_by=created_by,
            )
            record = await self.repository.get_by_id(request_id)
            if record is None:
                logger.error("Contact created but could not be reloaded id=%s", request_id)
                raise DatabaseAppError("Contact request was saved but could not be loaded.")
            logger.info("Contact request created id=%s", request_id)
            return record
        except DatabaseAppError:
            logger.error("Repository error while creating contact request")
            raise
