from collections.abc import Callable

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from starlette.middleware.base import BaseHTTPMiddleware

from app.core.config import settings
from app.core.logging import get_logger, setup_logging
from app.core.middleware import RequestContextMiddleware
from app.routes import api_router
from app.routes.exception_handlers import register_exception_handlers
from app.routes.health_routes import API_VERSION

setup_logging(settings.app_debug)
logger = get_logger(__name__)


class RateLimitReadyMiddleware(BaseHTTPMiddleware):
    """Rate-limiting ready hook (enforcement deferred)."""

    async def dispatch(self, request, call_next: Callable):
        if settings.rate_limit_enabled:
            logger.debug(
                "Rate limit check ready path=%s limit=%s/%ss",
                request.url.path,
                settings.rate_limit_requests,
                settings.rate_limit_window_seconds,
            )
        return await call_next(request)


def create_app() -> FastAPI:
    application = FastAPI(
        title="ITN DevTech API",
        version=API_VERSION,
        description="Enterprise backend for ITN DevTech website.",
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
        contact={
            "name": "ITN DevTech",
            "email": "contact@itndevtech.com",
        },
        openapi_tags=[
            {"name": "Health", "description": "Readiness and health probes"},
            {"name": "Contact", "description": "Website contact inquiries"},
            {"name": "Consultation", "description": "Consultation and proposal requests"},
            {"name": "Quote", "description": "Custom quote requests"},
            {"name": "Newsletter", "description": "Newsletter subscriptions"},
        ],
    )

    # Last added = outermost on the request path.
    application.add_middleware(RateLimitReadyMiddleware)
    application.add_middleware(RequestContextMiddleware)
    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["*"],
        expose_headers=["X-Request-ID", "X-Response-Time-Ms"],
    )
    application.add_middleware(GZipMiddleware, minimum_size=500)

    register_exception_handlers(application)
    application.include_router(api_router)
    return application


app = create_app()
