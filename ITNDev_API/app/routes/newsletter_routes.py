"""Newsletter API routes — no business logic."""

from fastapi import APIRouter, Depends, Request, status

from app.core.middleware import get_request_id
from app.routes.deps import get_newsletter_service
from app.schemas.common import ApiResponse
from app.schemas.newsletter import NewsletterSubscribeRequest, NewsletterSubscribeResponseData
from app.services.newsletter_service import NewsletterService

router = APIRouter(tags=["Newsletter"])


@router.post(
    "/newsletter",
    response_model=ApiResponse[NewsletterSubscribeResponseData],
    status_code=status.HTTP_201_CREATED,
    summary="Subscribe to the newsletter",
    description="Creates a newsletter subscription. Duplicate emails return HTTP 409.",
    responses={
        201: {"description": "Subscription created"},
        400: {"description": "Validation failed"},
        409: {"description": "Email already subscribed"},
        500: {"description": "Unexpected server error"},
    },
)
async def subscribe_newsletter(
    payload: NewsletterSubscribeRequest,
    request: Request,
    service: NewsletterService = Depends(get_newsletter_service),
) -> ApiResponse[NewsletterSubscribeResponseData]:
    result = await service.subscribe(
        email=str(payload.email),
        source=payload.source or "website",
    )
    return ApiResponse(
        success=True,
        message="Newsletter subscription successful.",
        requestId=get_request_id(request),
        data=NewsletterSubscribeResponseData(requestId=result.id, status=result.status),
    )
