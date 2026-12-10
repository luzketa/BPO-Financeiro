from uuid import uuid4

from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.schemas.company_settings import (
    CompanySettingsCreate
)

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/settings",
    tags=["Settings"]
)


@router.post("/")
def create_settings(
    settings: CompanySettingsCreate,
    current_user=Depends(
        get_current_user
    )
):

    settings_id = str(
        uuid4()
    )

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO
                company_settings
                (
                    id,
                    company_id,
                    fiscal_year,
                    currency
                )
                VALUES
                (
                    :id,
                    :company_id,
                    :fiscal_year,
                    :currency
                )
            """),
            {
                "id":
                    settings_id,

                "company_id":
                    current_user[
                        "company_id"
                    ],

                "fiscal_year":
                    settings.fiscal_year,

                "currency":
                    settings.currency
            }
        )

    return {
        "message":
            "Configurações salvas"
    }


@router.get("/")
def get_settings(
    current_user=Depends(
        get_current_user
    )
):

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT *
                FROM company_settings
                WHERE company_id =
                    :company_id
                LIMIT 1
            """),
            {
                "company_id":
                    current_user[
                        "company_id"
                    ]
            }
        ).fetchone()

        if not result:

            return {}

        return dict(
            result._mapping
        )