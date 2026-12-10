from pydantic import BaseModel
from uuid import UUID


class CategoryCreate(BaseModel):
    company_id: UUID
    name: str
    direction: str
    dre_group: str