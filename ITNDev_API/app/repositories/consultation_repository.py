"""Consultation requests repository — sp_/fn_ only."""

from datetime import date
from uuid import UUID

from app.repositories.base_repository import BaseRepository
from app.repositories.records import ConsultationRequestRecord


class ConsultationRepository(BaseRepository):
    async def create(
        self,
        *,
        full_name: str,
        company_name: str,
        email: str,
        phone: str,
        service: str,
        project_details: str,
        business_type: str | None = None,
        employees: str | None = None,
        budget: str | None = None,
        contact_method: str | None = None,
        meeting_date: date | None = None,
        message: str | None = None,
        intent: str | None = "consultation",
        created_by: UUID | None = None,
    ) -> UUID:
        row = await self.call_procedure(
            "CALL sp_create_consultation_request("
            "$1::varchar, $2::varchar, $3::varchar, $4::varchar, $5::varchar, "
            "$6::varchar, $7::varchar, $8::text, $9::varchar, $10::varchar, "
            "$11::date, $12::text, $13::varchar, $14::uuid, $15::uuid)",
            full_name,
            company_name,
            email,
            phone,
            business_type,
            employees,
            service,
            project_details,
            budget,
            contact_method,
            meeting_date,
            message,
            intent,
            created_by,
            None,
        )
        return self.as_uuid(row["p_id"])

    async def get_by_id(self, request_id: UUID) -> ConsultationRequestRecord | None:
        row = await self.fetch_one(
            "SELECT * FROM fn_get_consultation_request_by_id(:id)",
            {"id": request_id},
        )
        if not row:
            return None
        return ConsultationRequestRecord(
            id=self.as_uuid(row["id"]),
            full_name=row["full_name"],
            company_name=row["company_name"],
            email=row["email"],
            phone=row["phone"],
            business_type=row["business_type"],
            employees=row["employees"],
            service=row["service"],
            project_details=row["project_details"],
            budget=row["budget"],
            contact_method=row["contact_method"],
            meeting_date=row["meeting_date"],
            message=row["message"],
            intent=row["intent"],
            created_at=row["created_at"],
            is_active=bool(row["is_active"]),
        )

    async def get_all(
        self, *, limit: int = 50, offset: int = 0
    ) -> list[ConsultationRequestRecord]:
        rows = await self.fetch_all(
            "SELECT * FROM fn_get_consultation_requests(:limit, :offset)",
            {"limit": limit, "offset": offset},
        )
        return [
            ConsultationRequestRecord(
                id=self.as_uuid(row["id"]),
                full_name=row["full_name"],
                company_name=row["company_name"],
                email=row["email"],
                phone=row["phone"],
                service=row["service"],
                intent=row["intent"],
                created_at=row["created_at"],
                is_active=bool(row["is_active"]),
            )
            for row in rows
        ]

    async def soft_delete(self, request_id: UUID, *, updated_by: UUID | None = None) -> None:
        await self.call_procedure(
            "CALL sp_soft_delete_consultation_request($1::uuid, $2::uuid)",
            request_id,
            updated_by,
        )
