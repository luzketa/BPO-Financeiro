from pydantic import BaseModel
from datetime import date


class ReceivableCreate(BaseModel):
    customer_name: str
    document_number: str
    due_date: date
    amount: float