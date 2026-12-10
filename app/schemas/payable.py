from pydantic import BaseModel
from uuid import UUID
from datetime import date


class PayableCreate(BaseModel):
    company_id: UUID

    supplier_name: str

    document_number: str

    due_date: date

    amount: float