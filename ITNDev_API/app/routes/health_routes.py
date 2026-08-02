"""Health check routes."""

from datetime import datetime, timezone

from fastapi import APIRouter, Depends, Request
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.logging import get_logger
from app.core.middleware import get_request_id
from app.db.session import get_db_session
from app.schemas.common import ApiResponse, HealthData

logger = get_logger(__name__)
router = APIRouter(tags=["Health"])

API_VERSION = "v1"


@router.get(
    "/health",
    response_model=ApiResponse[HealthData],
    summary="Application readiness / health check",
    description="Returns application metadata, environment, and PostgreSQL connectivity status.",
)
async def health_check(
    request: Request,
    session: AsyncSession = Depends(get_db_session),
) -> ApiResponse[HealthData]:
    database_status = "down"
    try:
        result = await session.execute(text("SELECT 1"))
        if result.scalar() == 1:
            database_status = "up"
    except Exception:
        logger.exception("Health check database probe failed")
        database_status = "down"

    return ApiResponse(
        success=True,
        message="Service health status.",
        requestId=get_request_id(request),
        data=HealthData(
            application="ITN DevTech API",
            version=API_VERSION,
            database=database_status,
            timestamp=datetime.now(timezone.utc),
            environment=settings.app_env,
        ),
    )
