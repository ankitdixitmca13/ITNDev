"""Global API exception handlers."""

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from app.core.exceptions import AppError, DatabaseAppError, NotFoundAppError
from app.core.logging import get_logger
from app.core.middleware import get_request_id
from app.services.exceptions import (
    BusinessValidationError,
    DuplicateRecordError,
    InvalidRequestError,
)

logger = get_logger(__name__)


def _error_payload(
    request: Request,
    message: str,
    *,
    errors: list | None = None,
    data: dict | None = None,
) -> dict:
    payload: dict = {
        "success": False,
        "message": message,
        "requestId": get_request_id(request),
    }
    if errors is not None:
        payload["errors"] = errors
    if data is not None:
        payload["data"] = data
    return payload


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(BusinessValidationError)
    async def business_validation_handler(request: Request, exc: BusinessValidationError):
        logger.warning(
            "Business validation error: %s request_id=%s",
            exc.message,
            get_request_id(request),
        )
        return JSONResponse(
            status_code=400,
            content=_error_payload(
                request,
                exc.message,
                errors=[{"code": exc.code, "detail": exc.message}],
            ),
        )

    @app.exception_handler(InvalidRequestError)
    async def invalid_request_handler(request: Request, exc: InvalidRequestError):
        logger.warning(
            "Invalid request error: %s request_id=%s",
            exc.message,
            get_request_id(request),
        )
        return JSONResponse(
            status_code=400,
            content=_error_payload(
                request,
                exc.message,
                errors=[{"code": exc.code, "detail": exc.message}],
            ),
        )

    @app.exception_handler(DuplicateRecordError)
    async def duplicate_handler(request: Request, exc: DuplicateRecordError):
        logger.warning(
            "Duplicate record error: %s request_id=%s",
            exc.message,
            get_request_id(request),
        )
        return JSONResponse(
            status_code=409,
            content=_error_payload(
                request,
                exc.message,
                errors=[{"code": exc.code, "detail": exc.message}],
            ),
        )

    @app.exception_handler(NotFoundAppError)
    async def not_found_handler(request: Request, exc: NotFoundAppError):
        logger.warning("Not found: %s request_id=%s", exc.message, get_request_id(request))
        return JSONResponse(
            status_code=404,
            content=_error_payload(request, exc.message, data={"code": exc.code}),
        )

    @app.exception_handler(DatabaseAppError)
    async def database_handler(request: Request, exc: DatabaseAppError):
        logger.error("Database error: %s request_id=%s", exc.message, get_request_id(request))
        return JSONResponse(
            status_code=500,
            content=_error_payload(request, exc.message, data={"code": exc.code}),
        )

    @app.exception_handler(AppError)
    async def app_error_handler(request: Request, exc: AppError):
        logger.warning(
            "Application error code=%s message=%s request_id=%s",
            exc.code,
            exc.message,
            get_request_id(request),
        )
        return JSONResponse(
            status_code=exc.status_code,
            content=_error_payload(request, exc.message, data={"code": exc.code}),
        )

    @app.exception_handler(RequestValidationError)
    async def request_validation_handler(request: Request, exc: RequestValidationError):
        logger.warning(
            "Request validation error: %s request_id=%s",
            exc.errors(),
            get_request_id(request),
        )
        errors = [
            {
                "loc": list(err.get("loc", [])),
                "msg": err.get("msg"),
                "type": err.get("type"),
            }
            for err in exc.errors()
        ]
        return JSONResponse(
            status_code=400,
            content=_error_payload(
                request,
                "Validation failed. Please check the submitted fields.",
                errors=errors,
            ),
        )

    @app.exception_handler(Exception)
    async def unhandled_handler(request: Request, exc: Exception):
        logger.exception(
            "Unhandled server error: %s request_id=%s",
            exc,
            get_request_id(request),
        )
        return JSONResponse(
            status_code=500,
            content=_error_payload(request, "An unexpected server error occurred."),
        )
