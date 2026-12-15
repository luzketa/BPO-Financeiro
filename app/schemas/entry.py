from datetime import date
from uuid import UUID

from pydantic import BaseModel


class EntryCreate(BaseModel):

    category_id: UUID

    cost_center_id: UUID

    entry_type: str

    description: str

    amount: float

    competence_date: date

    status: str