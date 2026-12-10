from pydantic import BaseModel


class AuditCreate(
    BaseModel
):

    action: str

    entity: str

    entity_id: str