from pydantic import BaseModel


class CostCenterCreate(
    BaseModel
):

    name: str