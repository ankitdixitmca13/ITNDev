from dataclasses import dataclass


@dataclass(frozen=True)
class AppError(Exception):
    message: str
    status_code: int = 400
    code: str = "app_error"


class ValidationAppError(AppError):
    def __init__(self, message: str):
        super().__init__(message=message, status_code=422, code="validation_error")


class ConflictAppError(AppError):
    def __init__(self, message: str):
        super().__init__(message=message, status_code=409, code="conflict")


class NotFoundAppError(AppError):
    def __init__(self, message: str = "Record not found."):
        super().__init__(message=message, status_code=404, code="not_found")


class DatabaseAppError(AppError):
    def __init__(self, message: str = "A database error occurred."):
        super().__init__(message=message, status_code=500, code="database_error")
