"""Unit tests for service-layer business logic (repositories mocked)."""

from __future__ import annotations

from datetime import datetime, timezone
from unittest.mock import AsyncMock
from uuid import uuid4

import pytest

from app.core.exceptions import DatabaseAppError
from app.repositories.records import (
    ContactRequestRecord,
    NewsletterSubscribeResult,
)
from app.services.consultation_service import ConsultationService
from app.services.contact_service import ContactService
from app.services.exceptions import BusinessValidationError, DuplicateRecordError
from app.services.newsletter_service import NewsletterService
from app.services.quote_service import QuoteService
from app.services.validation import normalize_email, normalize_phone


def _contact_record(**overrides):
    base = dict(
        id=uuid4(),
        full_name="Priya Sharma",
        email="priya@company.com",
        phone="9140243966",
        company_name="Acme",
        service="networking",
        message="Need help",
        created_at=datetime.now(timezone.utc),
        is_active=True,
    )
    base.update(overrides)
    return ContactRequestRecord(**base)


@pytest.mark.asyncio
async def test_contact_successful_create_returns_dataclass():
    repo = AsyncMock()
    request_id = uuid4()
    record = _contact_record(id=request_id, email="priya@company.com", phone="9140243966")
    repo.create.return_value = request_id
    repo.get_by_id.return_value = record

    service = ContactService(repo)
    result = await service.create(
        full_name="  Priya Sharma  ",
        email="  Priya@Company.COM ",
        phone="+91 91402 43966",
        company_name=" Acme ",
        service=" networking ",
        message="  Need help  ",
    )

    assert isinstance(result, ContactRequestRecord)
    assert result.id == request_id
    repo.create.assert_awaited_once()
    kwargs = repo.create.await_args.kwargs
    assert kwargs["full_name"] == "Priya Sharma"
    assert kwargs["email"] == "priya@company.com"
    assert kwargs["phone"] == "+919140243966"
    assert kwargs["company_name"] == "Acme"
    assert kwargs["message"] == "Need help"


@pytest.mark.asyncio
async def test_contact_missing_fields():
    service = ContactService(AsyncMock())

    with pytest.raises(BusinessValidationError, match="Full name is required"):
        await service.create(full_name="  ", email="a@b.com", message="Hello")

    with pytest.raises(BusinessValidationError, match="Email is required"):
        await service.create(full_name="A", email="  ", message="Hello")

    with pytest.raises(BusinessValidationError, match="Message is required"):
        await service.create(full_name="A", email="a@b.com", message="")


@pytest.mark.asyncio
async def test_contact_email_and_phone_normalization_helpers():
    assert normalize_email("  Foo.Bar@Example.COM ") == "foo.bar@example.com"
    assert normalize_phone("+91 (914) 024-3966") == "+919140243966"
    assert normalize_phone("91402 43966") == "9140243966"

    with pytest.raises(BusinessValidationError):
        normalize_email("not-an-email")

    with pytest.raises(BusinessValidationError):
        normalize_phone("12345", required=True)


@pytest.mark.asyncio
async def test_contact_repository_exception_propagation():
    repo = AsyncMock()
    repo.create.side_effect = DatabaseAppError("Database procedure call failed.")
    service = ContactService(repo)

    with pytest.raises(DatabaseAppError):
        await service.create(
            full_name="A",
            email="a@b.com",
            message="Hello world",
        )


@pytest.mark.asyncio
async def test_consultation_invalid_business_type():
    service = ConsultationService(AsyncMock())
    with pytest.raises(BusinessValidationError, match="Invalid business type"):
        await service.create(
            full_name="A",
            company_name="Co",
            email="a@b.com",
            phone="9140243966",
            service="Cloud Infrastructure",
            project_details="Details",
            business_type="Not A Real Type",
        )


@pytest.mark.asyncio
async def test_consultation_successful_create():
    from app.repositories.records import ConsultationRequestRecord

    repo = AsyncMock()
    request_id = uuid4()
    repo.create.return_value = request_id
    record = ConsultationRequestRecord(
        id=request_id,
        full_name="Rahul",
        company_name="Northline",
        email="rahul@company.com",
        phone="9140243966",
        service="Cloud Infrastructure",
        project_details="Migrate ERP",
        business_type="Manufacturing",
        created_at=datetime.now(timezone.utc),
    )
    repo.get_by_id.return_value = record

    service = ConsultationService(repo)
    result = await service.create(
        full_name=" Rahul ",
        company_name=" Northline ",
        email=" Rahul@Company.COM ",
        phone="91402 43966",
        service="Cloud Infrastructure",
        project_details=" Migrate ERP ",
        business_type="Manufacturing",
    )
    assert result.id == request_id
    kwargs = repo.create.await_args.kwargs
    assert kwargs["email"] == "rahul@company.com"
    assert kwargs["phone"] == "9140243966"
    assert kwargs["business_type"] == "Manufacturing"


@pytest.mark.asyncio
async def test_quote_invalid_service():
    service = QuoteService(AsyncMock())
    with pytest.raises(BusinessValidationError, match="Invalid requested service"):
        await service.create(
            full_name="A",
            email="a@b.com",
            phone="9140243966",
            service="Unknown Service",
            project_details="Details",
        )


@pytest.mark.asyncio
async def test_quote_missing_required_fields():
    service = QuoteService(AsyncMock())
    with pytest.raises(BusinessValidationError, match="Project details is required"):
        await service.create(
            full_name="A",
            email="a@b.com",
            phone="9140243966",
            service="Cloud Infrastructure",
            project_details="   ",
        )


@pytest.mark.asyncio
async def test_newsletter_duplicate_raises():
    repo = AsyncMock()
    repo.exists.return_value = True
    service = NewsletterService(repo)

    with pytest.raises(DuplicateRecordError, match="already subscribed"):
        await service.subscribe(email="  News@Example.COM ")

    repo.subscribe.assert_not_awaited()


@pytest.mark.asyncio
async def test_newsletter_subscribe_success():
    repo = AsyncMock()
    request_id = uuid4()
    repo.exists.return_value = False
    repo.subscribe.return_value = NewsletterSubscribeResult(id=request_id, status="created")
    service = NewsletterService(repo)

    result = await service.subscribe(email=" News@Example.COM ", source=" website ")
    assert result.status == "created"
    assert result.id == request_id
    repo.subscribe.assert_awaited_once()
    assert repo.subscribe.await_args.kwargs["email"] == "news@example.com"


@pytest.mark.asyncio
async def test_newsletter_repository_exception_propagation():
    repo = AsyncMock()
    repo.exists.return_value = False
    repo.subscribe.side_effect = DatabaseAppError("Database procedure call failed.")
    service = NewsletterService(repo)

    with pytest.raises(DatabaseAppError):
        await service.subscribe(email="ok@example.com")
