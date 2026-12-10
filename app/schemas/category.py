from pydantic import BaseModel


class CategoryCreate(BaseModel):
    name: str
    direction: str
    dre_group: str