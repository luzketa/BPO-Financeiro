from pydantic import BaseModel
from uuid import UUID
from datetime import date


class ReceivableCreate(BaseModel):
    company_id: UUID

    customer_name: str

    document_number: str

    due_date: date

    amount: float