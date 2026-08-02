"""FastAPI dependency providers for services (no business logic)."""

from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db_session
from app.repositories.consultation_repository import ConsultationRepository
from app.repositories.contact_repository import ContactRepository
from app.repositories.newsletter_repository import NewsletterRepository
from app.repositories.quote_repository import QuoteRepository
from app.services.consultation_service import ConsultationService
from app.services.contact_service import ContactService
from app.services.newsletter_service import NewsletterService
from app.services.quote_service import QuoteService


async def get_contact_service(
    session: AsyncSession = Depends(get_db_session),
) -> ContactService:
    return ContactService(ContactRepository(session))


async def get_consultation_service(
    session: AsyncSession = Depends(get_db_session),
) -> ConsultationService:
    return ConsultationService(ConsultationRepository(session))


async def get_quote_service(
    session: AsyncSession = Depends(get_db_session),
) -> QuoteService:
    return QuoteService(QuoteRepository(session))


async def get_newsletter_service(
    session: AsyncSession = Depends(get_db_session),
) -> NewsletterService:
    return NewsletterService(NewsletterRepository(session))
