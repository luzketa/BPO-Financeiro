from pydantic import BaseModel


class CompanyCreate(BaseModel):
    legal_name: str
    trade_name: str | None = None
    tax_id: str | None = None
    email: str | None = None
    phone: str | None = None