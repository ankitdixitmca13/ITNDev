"""Temporary redirects from unversioned /api/* paths to /api/v1/*."""

from fastapi import APIRouter
from fastapi.responses import RedirectResponse

legacy_router = APIRouter(include_in_schema=False)


def _to_v1(path: str) -> RedirectResponse:
    return RedirectResponse(url=path, status_code=307)


@legacy_router.api_route("/api/health", methods=["GET", "HEAD", "OPTIONS"])
async def legacy_health() -> RedirectResponse:
    return _to_v1("/api/v1/health")


@legacy_router.api_route("/api/contact", methods=["POST", "OPTIONS"])
async def legacy_contact() -> RedirectResponse:
    return _to_v1("/api/v1/contact")


@legacy_router.api_route("/api/consultation", methods=["POST", "OPTIONS"])
async def legacy_consultation() -> RedirectResponse:
    return _to_v1("/api/v1/consultation")


@legacy_router.api_route("/api/quote", methods=["POST", "OPTIONS"])
async def legacy_quote() -> RedirectResponse:
    return _to_v1("/api/v1/quote")


@legacy_router.api_route("/api/newsletter", methods=["POST", "OPTIONS"])
async def legacy_newsletter() -> RedirectResponse:
    return _to_v1("/api/v1/newsletter")
