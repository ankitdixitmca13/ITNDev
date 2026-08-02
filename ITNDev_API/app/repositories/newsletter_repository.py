"""Newsletter subscribers repository — sp_/fn_ only."""

from uuid import UUID

from app.repositories.base_repository import BaseRepository
from app.repositories.records import NewsletterSubscribeResult, NewsletterSubscriberRecord


class NewsletterRepository(BaseRepository):
    async def subscribe(
        self,
        *,
        email: str,
        source: str | None = "website",
        created_by: UUID | None = None,
    ) -> NewsletterSubscribeResult:
        row = await self.call_procedure(
            "CALL sp_subscribe_newsletter($1::varchar, $2::varchar, $3::uuid, $4::uuid, $5::varchar)",
            email,
            source,
            created_by,
            None,
            None,
        )
        return NewsletterSubscribeResult(
            id=self.as_uuid(row["p_id"]),
            status=str(row["p_status"]),
        )

    async def unsubscribe(self, *, email: str, updated_by: UUID | None = None) -> None:
        await self.call_procedure(
            "CALL sp_unsubscribe_newsletter($1::varchar, $2::uuid)",
            email,
            updated_by,
        )

    async def exists(self, email: str) -> bool:
        value = await self.fetch_value(
            "SELECT fn_newsletter_email_exists(:email)",
            {"email": email},
        )
        return bool(value)

    async def get_all(
        self, *, limit: int = 50, offset: int = 0
    ) -> list[NewsletterSubscriberRecord]:
        rows = await self.fetch_all(
            "SELECT * FROM fn_get_newsletter_subscribers(:limit, :offset)",
            {"limit": limit, "offset": offset},
        )
        return [
            NewsletterSubscriberRecord(
                id=self.as_uuid(row["id"]),
                email=row["email"],
                source=row["source"],
                created_at=row["created_at"],
                is_active=bool(row["is_active"]),
            )
            for row in rows
        ]
