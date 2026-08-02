"""Service-layer typed exceptions (no HTTP concerns)."""


class ServiceError(Exception):
    """Base application service error."""

    def __init__(self, message: str, *, code: str = "service_error"):
        self.message = message
        self.code = code
        super().__init__(message)


class BusinessValidationError(ServiceError):
    def __init__(self, message: str):
        super().__init__(message, code="business_validation_error")


class DuplicateRecordError(ServiceError):
    def __init__(self, message: str):
        super().__init__(message, code="duplicate_record")


class InvalidRequestError(ServiceError):
    def __init__(self, message: str):
        super().__init__(message, code="invalid_request")
