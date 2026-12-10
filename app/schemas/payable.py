from pydantic import BaseModel
from datetime import date


class PayableCreate(BaseModel):
    supplier_name: str
    document_number: str
    due_date: date
    amount: float