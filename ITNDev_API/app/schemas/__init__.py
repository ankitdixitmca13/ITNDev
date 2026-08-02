from app.schemas.common import ApiErrorResponse, ApiResponse, HealthData, RequestIdData
from app.schemas.consultation import ConsultationCreateRequest, ConsultationCreateResponseData
from app.schemas.contact import ContactCreateRequest, ContactCreateResponseData
from app.schemas.newsletter import NewsletterSubscribeRequest, NewsletterSubscribeResponseData
from app.schemas.quote import QuoteCreateRequest, QuoteCreateResponseData

__all__ = [
    "ApiResponse",
    "ApiErrorResponse",
    "HealthData",
    "RequestIdData",
    "ContactCreateRequest",
    "ContactCreateResponseData",
    "ConsultationCreateRequest",
    "ConsultationCreateResponseData",
    "QuoteCreateRequest",
    "QuoteCreateResponseData",
    "NewsletterSubscribeRequest",
    "NewsletterSubscribeResponseData",
]
