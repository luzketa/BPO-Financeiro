from datetime import date
from uuid import UUID

from pydantic import BaseModel


class EntryCreate(BaseModel):
    company_id: UUID
    category_id: UUID

    entry_type: str

    description: str

    amount: float

    competence_date: date

    status: str