"""Contact form API routes — no business logic."""

from fastapi import APIRouter, Depends, Request, status

from app.core.middleware import get_request_id
from app.routes.deps import get_contact_service
from app.schemas.common import ApiResponse
from app.schemas.contact import ContactCreateRequest, ContactCreateResponseData
from app.services.contact_service import ContactService

router = APIRouter(tags=["Contact"])


@router.post(
    "/contact",
    response_model=ApiResponse[ContactCreateResponseData],
    status_code=status.HTTP_201_CREATED,
    summary="Submit a contact request",
    description="Accepts a website contact inquiry and persists it through the service layer.",
    responses={
        201: {"description": "Contact request created"},
        400: {"description": "Validation failed"},
        500: {"description": "Unexpected server error"},
    },
)
async def create_contact(
    payload: ContactCreateRequest,
    request: Request,
    service: ContactService = Depends(get_contact_service),
) -> ApiResponse[ContactCreateResponseData]:
    record = await service.create(
        full_name=payload.name,
        email=str(payload.email),
        phone=payload.phone,
        company_name=payload.companyName,
        service=payload.service,
        message=payload.message,
    )
    return ApiResponse(
        success=True,
        message="Contact request submitted successfully.",
        requestId=get_request_id(request),
        data=ContactCreateResponseData(requestId=record.id),
    )
