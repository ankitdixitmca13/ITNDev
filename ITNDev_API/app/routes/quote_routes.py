"""Quote form API routes — no business logic."""

from fastapi import APIRouter, Depends, Request, status

from app.core.middleware import get_request_id
from app.routes.deps import get_quote_service
from app.schemas.common import ApiResponse
from app.schemas.quote import QuoteCreateRequest, QuoteCreateResponseData
from app.services.quote_service import QuoteService

router = APIRouter(tags=["Quote"])


@router.post(
    "/quote",
    response_model=ApiResponse[QuoteCreateResponseData],
    status_code=status.HTTP_201_CREATED,
    summary="Submit a custom quote request",
    description="Accepts a quote request for custom-scoped technology work.",
    responses={
        201: {"description": "Quote request created"},
        400: {"description": "Validation failed"},
        500: {"description": "Unexpected server error"},
    },
)
async def create_quote(
    payload: QuoteCreateRequest,
    request: Request,
    service: QuoteService = Depends(get_quote_service),
) -> ApiResponse[QuoteCreateResponseData]:
    record = await service.create(
        full_name=payload.name,
        company_name=payload.companyName,
        email=str(payload.email),
        phone=payload.phone,
        business_type=payload.businessType,
        employees=payload.employees,
        service=payload.service,
        project_details=payload.projectDetails,
        budget=payload.budget,
        contact_method=payload.contactMethod,
        meeting_date=payload.meetingDate,
        message=payload.message,
        intent=payload.intent or "quote",
    )
    return ApiResponse(
        success=True,
        message="Quote request submitted successfully.",
        requestId=get_request_id(request),
        data=QuoteCreateResponseData(requestId=record.id),
    )
