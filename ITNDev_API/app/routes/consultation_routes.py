"""Consultation form API routes — no business logic."""

from fastapi import APIRouter, Depends, Request, status

from app.core.middleware import get_request_id
from app.routes.deps import get_consultation_service
from app.schemas.common import ApiResponse
from app.schemas.consultation import ConsultationCreateRequest, ConsultationCreateResponseData
from app.services.consultation_service import ConsultationService

router = APIRouter(tags=["Consultation"])


@router.post(
    "/consultation",
    response_model=ApiResponse[ConsultationCreateResponseData],
    status_code=status.HTTP_201_CREATED,
    summary="Submit a consultation / proposal request",
    description="Accepts a consultation request after schema validation and service processing.",
    responses={
        201: {"description": "Consultation request created"},
        400: {"description": "Validation failed"},
        500: {"description": "Unexpected server error"},
    },
)
async def create_consultation(
    payload: ConsultationCreateRequest,
    request: Request,
    service: ConsultationService = Depends(get_consultation_service),
) -> ApiResponse[ConsultationCreateResponseData]:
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
        intent=payload.intent or "consultation",
    )
    return ApiResponse(
        success=True,
        message="Consultation request submitted successfully.",
        requestId=get_request_id(request),
        data=ConsultationCreateResponseData(requestId=record.id),
    )
