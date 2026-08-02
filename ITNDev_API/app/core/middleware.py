"""Production HTTP middleware — request ID, timing, logging (no business logic)."""

from __future__ import annotations

import json
from collections.abc import Callable
from time import perf_counter
from uuid import uuid4

from fastapi import Request, Response
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.types import Message

from app.core.logging import get_logger

logger = get_logger(__name__)

REQUEST_ID_HEADER = "X-Request-ID"
RESPONSE_TIME_HEADER = "X-Response-Time-Ms"


def get_request_id(request: Request) -> str:
    return getattr(request.state, "request_id", None) or str(uuid4())


class RequestContextMiddleware(BaseHTTPMiddleware):
    """
    Generates a request ID, logs request/response timing, and injects
    `requestId` into JSON response bodies.
    """

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        incoming = request.headers.get(REQUEST_ID_HEADER)
        request_id = incoming.strip() if incoming and incoming.strip() else str(uuid4())
        request.state.request_id = request_id

        started = perf_counter()
        logger.info(
            "Request started method=%s path=%s request_id=%s",
            request.method,
            request.url.path,
            request_id,
        )

        response = await call_next(request)
        duration_ms = round((perf_counter() - started) * 1000, 2)

        response.headers[REQUEST_ID_HEADER] = request_id
        response.headers[RESPONSE_TIME_HEADER] = str(duration_ms)

        logger.info(
            "Request completed method=%s path=%s status=%s duration_ms=%s request_id=%s",
            request.method,
            request.url.path,
            response.status_code,
            duration_ms,
            request_id,
        )

        content_type = response.headers.get("content-type", "")
        if "application/json" not in content_type:
            return response

        body = b""
        async for chunk in response.body_iterator:
            body += chunk if isinstance(chunk, (bytes, bytearray)) else chunk.encode("utf-8")

        try:
            payload = json.loads(body.decode("utf-8") or "null")
        except json.JSONDecodeError:
            return Response(
                content=body,
                status_code=response.status_code,
                headers=dict(response.headers),
                media_type=response.media_type,
                background=response.background,
            )

        if isinstance(payload, dict) and "requestId" not in payload:
            payload["requestId"] = request_id

        return JSONResponse(
            content=payload,
            status_code=response.status_code,
            headers={
                key: value
                for key, value in response.headers.items()
                if key.lower() not in {"content-length", "content-type"}
            },
            background=response.background,
        )
