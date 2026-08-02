"""Contact requests repository — sp_/fn_ only."""

from uuid import UUID

from app.repositories.base_repository import BaseRepository
from app.repositories.records import ContactRequestRecord


class ContactRepository(BaseRepository):
    async def create(
        self,
        *,
        full_name: str,
        email: str,
        message: str,
        phone: str | None = None,
        company_name: str | None = None,
        service: str | None = None,
        created_by: UUID | None = None,
    ) -> UUID:
        row = await self.call_procedure(
            "CALL sp_create_contact_request("
            "$1::varchar, $2::varchar, $3::varchar, $4::varchar, "
            "$5::varchar, $6::text, $7::uuid, $8::uuid)",
            full_name,
            email,
            phone,
            company_name,
            service,
            message,
            created_by,
            None,
        )
        return self.as_uuid(row["p_id"])

    async def get_by_id(self, request_id: UUID) -> ContactRequestRecord | None:
        row = await self.fetch_one(
            "SELECT * FROM fn_get_contact_request_by_id(:id)",
            {"id": request_id},
        )
        if not row:
            return None
        return ContactRequestRecord(
            id=self.as_uuid(row["id"]),
            full_name=row["full_name"],
            email=row["email"],
            phone=row["phone"],
            company_name=row["company_name"],
            service=row["service"],
            message=row["message"],
            created_at=row["created_at"],
            updated_at=row["updated_at"],
            is_active=bool(row["is_active"]),
        )

    async def get_all(self, *, limit: int = 50, offset: int = 0) -> list[ContactRequestRecord]:
        rows = await self.fetch_all(
            "SELECT * FROM fn_get_contact_requests(:limit, :offset)",
            {"limit": limit, "offset": offset},
        )
        return [
            ContactRequestRecord(
                id=self.as_uuid(row["id"]),
                full_name=row["full_name"],
                email=row["email"],
                phone=row["phone"],
                company_name=row["company_name"],
                service=row["service"],
                message=row["message"],
                created_at=row["created_at"],
                is_active=bool(row["is_active"]),
            )
            for row in rows
        ]

    async def soft_delete(self, request_id: UUID, *, updated_by: UUID | None = None) -> None:
        await self.call_procedure(
            "CALL sp_soft_delete_contact_request($1::uuid, $2::uuid)",
            request_id,
            updated_by,
        )
