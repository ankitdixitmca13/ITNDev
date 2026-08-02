"""API route aggregation — versioned under /api/v1."""

from fastapi import APIRouter

from app.routes.consultation_routes import router as consultation_router
from app.routes.contact_routes import router as contact_router
from app.routes.health_routes import router as health_router
from app.routes.legacy_redirects import legacy_router
from app.routes.newsletter_routes import router as newsletter_router
from app.routes.quote_routes import router as quote_router

v1_router = APIRouter(prefix="/api/v1")
v1_router.include_router(health_router)
v1_router.include_router(contact_router)
v1_router.include_router(consultation_router)
v1_router.include_router(quote_router)
v1_router.include_router(newsletter_router)

api_router = APIRouter()
api_router.include_router(v1_router)
api_router.include_router(legacy_router)

router = api_router

__all__ = ["api_router", "v1_router", "router"]
