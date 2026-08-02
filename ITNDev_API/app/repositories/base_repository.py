"""Base repository — only layer that talks to PostgreSQL via sp_/fn_."""

from collections.abc import Sequence
from typing import Any
from uuid import UUID

from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.exceptions import DatabaseAppError, NotFoundAppError
from app.core.logging import get_logger

logger = get_logger(__name__)


class BaseRepository:
    """Helpers for calling PostgreSQL procedures and functions."""

    def __init__(self, session: AsyncSession):
        self.session = session

    async def _asyncpg(self):
        connection = await self.session.connection()
        raw = await connection.get_raw_connection()
        return raw.driver_connection

    async def call_procedure(self, sql: str, *args: Any):
        """
        Execute CALL sp_...(...) and return the asyncpg Record (INOUT values).
        """
        try:
            driver = await self._asyncpg()
            return await driver.fetchrow(sql, *args)
        except Exception as exc:
            message = str(exc)
            logger.exception("Database exception during CALL: %s", message)
            if "not found" in message.lower() or "P0002" in message:
                raise NotFoundAppError(message) from exc
            raise DatabaseAppError("Database procedure call failed.") from exc

    async def fetch_all(self, sql: str, params: dict[str, Any] | None = None) -> Sequence[Any]:
        """Execute SELECT ... FROM fn_... and return mapping rows."""
        try:
            result = await self.session.execute(text(sql), params or {})
            return result.mappings().all()
        except Exception as exc:
            logger.exception("Database exception during SELECT function: %s", exc)
            raise DatabaseAppError("Database function query failed.") from exc

    async def fetch_one(self, sql: str, params: dict[str, Any] | None = None) -> Any | None:
        try:
            result = await self.session.execute(text(sql), params or {})
            return result.mappings().first()
        except Exception as exc:
            logger.exception("Database exception during SELECT function: %s", exc)
            raise DatabaseAppError("Database function query failed.") from exc

    async def fetch_value(self, sql: str, params: dict[str, Any] | None = None) -> Any:
        try:
            result = await self.session.execute(text(sql), params or {})
            return result.scalar()
        except Exception as exc:
            logger.exception("Database exception during scalar function: %s", exc)
            raise DatabaseAppError("Database function query failed.") from exc

    @staticmethod
    def as_uuid(value: Any) -> UUID:
        return value if isinstance(value, UUID) else UUID(str(value))
