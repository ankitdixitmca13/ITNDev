"""Newsletter subscription business logic."""

from uuid import UUID

from app.core.exceptions import DatabaseAppError
from app.core.logging import get_logger
from app.repositories.newsletter_repository import NewsletterRepository
from app.repositories.records import NewsletterSubscribeResult, NewsletterSubscriberRecord
from app.services.exceptions import DuplicateRecordError
from app.services.validation import normalize_email, optional_text

logger = get_logger(__name__)


class NewsletterService:
    def __init__(self, repository: NewsletterRepository):
        self.repository = repository

    async def subscribe(
        self,
        *,
        email: str,
        source: str | None = "website",
        created_by: UUID | None = None,
    ) -> NewsletterSubscribeResult:
        normalized_email = normalize_email(email, required=True)
        source_value = optional_text(source, max_length=120) or "website"

        try:
            if await self.repository.exists(normalized_email):
                logger.warning("Business error: duplicate newsletter email=%s", normalized_email)
                raise DuplicateRecordError("This email is already subscribed to the newsletter.")

            result = await self.repository.subscribe(
                email=normalized_email,
                source=source_value,
                created_by=created_by,
            )
            if result.status == "duplicate":
                # Race condition: repository reported duplicate after exists() check.
                logger.warning("Business error: duplicate newsletter race email=%s", normalized_email)
                raise DuplicateRecordError("This email is already subscribed to the newsletter.")

            logger.info("Newsletter subscription created id=%s", result.id)
            return result
        except DuplicateRecordError:
            raise
        except DatabaseAppError:
            logger.error("Repository error while subscribing newsletter")
            raise

    async def unsubscribe(self, *, email: str, updated_by: UUID | None = None) -> None:
        normalized_email = normalize_email(email, required=True)
        try:
            await self.repository.unsubscribe(email=normalized_email, updated_by=updated_by)
            logger.info("Newsletter unsubscribed email=%s", normalized_email)
        except DatabaseAppError:
            logger.error("Repository error while unsubscribing newsletter")
            raise

    async def get_all(
        self, *, limit: int = 50, offset: int = 0
    ) -> list[NewsletterSubscriberRecord]:
        return await self.repository.get_all(limit=limit, offset=offset)
