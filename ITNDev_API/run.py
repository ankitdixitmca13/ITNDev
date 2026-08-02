"""Uvicorn entrypoint: python -m app.main or uvicorn app.main:app"""

import uvicorn

from app.core.config import settings
from app.main import app

__all__ = ["app"]


if __name__ == "__main__":
    uvicorn.run(
        "app.main:app",
        host=settings.app_host,
        port=settings.app_port,
        reload=settings.app_debug,
    )
