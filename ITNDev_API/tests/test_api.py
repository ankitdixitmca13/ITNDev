"""API layer tests — versioned routes, request IDs, swagger."""

from __future__ import annotations

from datetime import datetime, timezone
from unittest.mock import AsyncMock
from uuid import uuid4

import pytest
from httpx import ASGITransport, AsyncClient

from app.main import app
from app.repositories.records import (
    ConsultationRequestRecord,
    ContactRequestRecord,
    NewsletterSubscribeResult,
    QuoteRequestRecord,
)
from app.routes.deps import (
    get_consultation_service,
    get_contact_service,
    get_newsletter_service,
    get_quote_service,
)
from app.services.exceptions import BusinessValidationError, DuplicateRecordError


@pytest.fixture
def anyio_backend():
    return "asyncio"


@pytest.fixture
async def client():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test", follow_redirects=False) as ac:
        yield ac
    app.dependency_overrides.clear()


@pytest.mark.asyncio
async def test_health_endpoint(client: AsyncClient):
    response = await client.get("/api/v1/health")
    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert body["requestId"]
    assert response.headers.get("X-Request-ID") == body["requestId"]
    assert "X-Response-Time-Ms" in response.headers
    assert body["data"]["application"] == "ITN DevTech API"
    assert body["data"]["version"] == "v1"
    assert body["data"]["database"] in {"up", "down"}
    assert "timestamp" in body["data"]
    assert "environment" in body["data"]


@pytest.mark.asyncio
async def test_legacy_health_redirect(client: AsyncClient):
    response = await client.get("/api/health")
    assert response.status_code == 307
    assert response.headers["location"] == "/api/v1/health"


@pytest.mark.asyncio
async def test_swagger_and_redoc_available(client: AsyncClient):
    docs = await client.get("/docs")
    redoc = await client.get("/redoc")
    openapi = await client.get("/openapi.json")
    assert docs.status_code == 200
    assert redoc.status_code == 200
    assert openapi.status_code == 200
    spec = openapi.json()
    assert spec["info"]["title"] == "ITN DevTech API"
    assert spec["info"]["version"] == "v1"
    assert "Enterprise backend" in spec["info"]["description"]
    assert "/api/v1/contact" in spec["paths"]
    assert "/api/v1/consultation" in spec["paths"]
    assert "/api/v1/quote" in spec["paths"]
    assert "/api/v1/newsletter" in spec["paths"]
    assert "/api/v1/health" in spec["paths"]
    assert "/api/contact" not in spec["paths"]


@pytest.mark.asyncio
async def test_contact_success(client: AsyncClient):
    request_id = uuid4()
    service = AsyncMock()
    service.create.return_value = ContactRequestRecord(
        id=request_id,
        full_name="Priya",
        email="priya@company.com",
        phone="9140243966",
        company_name="Acme",
        service="networking",
        message="Hello",
        created_at=datetime.now(timezone.utc),
    )
    app.dependency_overrides[get_contact_service] = lambda: service

    response = await client.post(
        "/api/v1/contact",
        json={
            "name": "Priya",
            "email": "priya@company.com",
            "message": "Hello",
        },
        headers={"X-Request-ID": "test-contact-req-1"},
    )
    assert response.status_code == 201
    body = response.json()
    assert body["success"] is True
    assert body["requestId"] == "test-contact-req-1"
    assert body["data"]["requestId"] == str(request_id)


@pytest.mark.asyncio
async def test_contact_validation_error(client: AsyncClient):
    response = await client.post(
        "/api/v1/contact",
        json={"name": "", "email": "bad", "message": ""},
    )
    assert response.status_code == 400
    body = response.json()
    assert body["success"] is False
    assert body["requestId"]
    assert "errors" in body


@pytest.mark.asyncio
async def test_consultation_success(client: AsyncClient):
    request_id = uuid4()
    service = AsyncMock()
    service.create.return_value = ConsultationRequestRecord(
        id=request_id,
        full_name="Rahul",
        company_name="Northline",
        email="rahul@company.com",
        phone="9140243966",
        service="Cloud Infrastructure",
        project_details="Migrate",
        created_at=datetime.now(timezone.utc),
    )
    app.dependency_overrides[get_consultation_service] = lambda: service

    response = await client.post(
        "/api/v1/consultation",
        json={
            "name": "Rahul",
            "companyName": "Northline",
            "email": "rahul@company.com",
            "phone": "9140243966",
            "service": "Cloud Infrastructure",
            "projectDetails": "Migrate ERP",
            "businessType": "Manufacturing",
        },
    )
    assert response.status_code == 201
    body = response.json()
    assert body["requestId"]
    assert body["data"]["requestId"] == str(request_id)


@pytest.mark.asyncio
async def test_consultation_business_validation(client: AsyncClient):
    service = AsyncMock()
    service.create.side_effect = BusinessValidationError("Invalid business type.")
    app.dependency_overrides[get_consultation_service] = lambda: service

    response = await client.post(
        "/api/v1/consultation",
        json={
            "name": "Rahul",
            "companyName": "Northline",
            "email": "rahul@company.com",
            "phone": "9140243966",
            "service": "Cloud Infrastructure",
            "projectDetails": "Migrate ERP",
            "businessType": "Bad Type",
        },
    )
    assert response.status_code == 400
    body = response.json()
    assert body["success"] is False
    assert body["requestId"]
    assert body["errors"]


@pytest.mark.asyncio
async def test_quote_success(client: AsyncClient):
    request_id = uuid4()
    service = AsyncMock()
    service.create.return_value = QuoteRequestRecord(
        id=request_id,
        full_name="Anita",
        email="anita@company.com",
        phone="9140243966",
        service="AI Integration & Automation",
        project_details="WhatsApp AI",
        created_at=datetime.now(timezone.utc),
    )
    app.dependency_overrides[get_quote_service] = lambda: service

    response = await client.post(
        "/api/v1/quote",
        json={
            "name": "Anita",
            "email": "anita@company.com",
            "phone": "9140243966",
            "service": "AI Integration & Automation",
            "projectDetails": "WhatsApp AI",
        },
    )
    assert response.status_code == 201
    assert response.json()["success"] is True
    assert response.json()["requestId"]


@pytest.mark.asyncio
async def test_newsletter_success_and_duplicate(client: AsyncClient):
    request_id = uuid4()
    service = AsyncMock()
    service.subscribe.return_value = NewsletterSubscribeResult(id=request_id, status="created")
    app.dependency_overrides[get_newsletter_service] = lambda: service

    created = await client.post(
        "/api/v1/newsletter",
        json={"email": "news@company.com", "source": "website"},
    )
    assert created.status_code == 201
    assert created.json()["data"]["status"] == "created"
    assert created.json()["requestId"]

    service.subscribe.side_effect = DuplicateRecordError(
        "This email is already subscribed to the newsletter."
    )
    duplicate = await client.post(
        "/api/v1/newsletter",
        json={"email": "news@company.com"},
    )
    assert duplicate.status_code == 409
    body = duplicate.json()
    assert body["success"] is False
    assert body["requestId"]
    assert "already subscribed" in body["message"]
