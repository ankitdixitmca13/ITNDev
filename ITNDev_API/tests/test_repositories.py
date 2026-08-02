"""Repository layer tests — talk to itndevtech_db via sp_/fn_ only."""

from __future__ import annotations

import uuid

import pytest
import pytest_asyncio
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.core.config import settings
from app.core.exceptions import NotFoundAppError
from app.repositories.consultation_repository import ConsultationRepository
from app.repositories.contact_repository import ContactRepository
from app.repositories.newsletter_repository import NewsletterRepository
from app.repositories.quote_repository import QuoteRepository


@pytest_asyncio.fixture
async def session():
    engine = create_async_engine(settings.database_url, echo=False, pool_pre_ping=True)
    Session = async_sessionmaker(bind=engine, class_=AsyncSession, expire_on_commit=False)
    async with Session() as db:
        try:
            yield db
            await db.commit()
        except Exception:
            await db.rollback()
            raise
    await engine.dispose()


@pytest.mark.asyncio
async def test_contact_create_read_soft_delete(session: AsyncSession):
    repo = ContactRepository(session)
    suffix = uuid.uuid4().hex[:8]
    email = f"contact.repo.{suffix}@example.com"

    request_id = await repo.create(
        full_name="Contact Repo Test",
        email=email,
        phone="+919140243966",
        company_name="ITN",
        service="networking",
        message="Repository create/read/delete test",
    )
    assert request_id is not None

    record = await repo.get_by_id(request_id)
    assert record is not None
    assert record.email == email
    assert record.full_name == "Contact Repo Test"

    all_rows = await repo.get_all(limit=20, offset=0)
    assert any(row.id == request_id for row in all_rows)

    await repo.soft_delete(request_id)
    deleted = await repo.get_by_id(request_id)
    assert deleted is None


@pytest.mark.asyncio
async def test_consultation_create_read_soft_delete(session: AsyncSession):
    repo = ConsultationRepository(session)
    suffix = uuid.uuid4().hex[:8]
    email = f"consult.repo.{suffix}@example.com"

    request_id = await repo.create(
        full_name="Consult Repo Test",
        company_name="Northline",
        email=email,
        phone="+919140243966",
        service="Custom Software Development",
        project_details="Need CRM modules",
        intent="proposal",
    )
    record = await repo.get_by_id(request_id)
    assert record is not None
    assert record.company_name == "Northline"

    await repo.soft_delete(request_id)
    assert await repo.get_by_id(request_id) is None


@pytest.mark.asyncio
async def test_quote_create_read_soft_delete(session: AsyncSession):
    repo = QuoteRepository(session)
    suffix = uuid.uuid4().hex[:8]
    email = f"quote.repo.{suffix}@example.com"

    request_id = await repo.create(
        full_name="Quote Repo Test",
        email=email,
        phone="+919140243966",
        service="Cloud Infrastructure",
        project_details="AWS migration quote",
        company_name="Quote Co",
        intent="quote",
    )
    record = await repo.get_by_id(request_id)
    assert record is not None
    assert record.service == "Cloud Infrastructure"

    await repo.soft_delete(request_id)
    assert await repo.get_by_id(request_id) is None


@pytest.mark.asyncio
async def test_newsletter_subscribe_duplicate_and_unsubscribe(session: AsyncSession):
    repo = NewsletterRepository(session)
    suffix = uuid.uuid4().hex[:8]
    email = f"news.repo.{suffix}@example.com"

    assert await repo.exists(email) is False

    first = await repo.subscribe(email=email, source="tests")
    assert first.status == "created"
    assert await repo.exists(email) is True

    second = await repo.subscribe(email=email, source="tests")
    assert second.status == "duplicate"
    assert second.id == first.id

    rows = await repo.get_all(limit=50, offset=0)
    assert any(row.email == email for row in rows)

    await repo.unsubscribe(email=email)
    assert await repo.exists(email) is False


@pytest.mark.asyncio
async def test_contact_soft_delete_missing_raises(session: AsyncSession):
    repo = ContactRepository(session)
    missing = uuid.uuid4()
    with pytest.raises(NotFoundAppError):
        await repo.soft_delete(missing)
