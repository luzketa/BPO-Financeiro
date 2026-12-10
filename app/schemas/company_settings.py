from pydantic import BaseModel


class CompanySettingsCreate(
    BaseModel
):

    fiscal_year: int

    currency: str