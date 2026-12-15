from uuid import uuid4

from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.schemas.entry import (
    EntryCreate
)

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/entries",
    tags=["Financial Entries"]
)


@router.post("/")
def create_entry(
    entry: EntryCreate,
    current_user=Depends(
        get_current_user
    )
):

    entry_id = str(
        uuid4()
    )

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO
                financial_entries
                (
                    id,
                    company_id,
                    category_id,
                    cost_center_id,
                    entry_type,
                    description,
                    amount,
                    competence_date,
                    status
                )
                VALUES
                (
                    :id,
                    :company_id,
                    :category_id,
                    :cost_center_id,
                    :entry_type,
                    :description,
                    :amount,
                    :competence_date,
                    :status
                )
            """),
            {
                "id":
                    entry_id,

                "company_id":
                    current_user[
                        "company_id"
                    ],

                "category_id":
                    str(
                        entry.category_id
                    ),

                "cost_center_id":
                    str(
                        entry.cost_center_id
                    ),

                "entry_type":
                    entry.entry_type,

                "description":
                    entry.description,

                "amount":
                    entry.amount,

                "competence_date":
                    entry.competence_date,

                "status":
                    entry.status
            }
        )

    return {
        "id": entry_id,
        "message":
            "Lançamento criado"
    }


@router.get("/")
def list_entries(
    current_user=Depends(
        get_current_user
    )
):

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT *
                FROM financial_entries
                WHERE company_id =
                    :company_id
                ORDER BY created_at DESC
            """),
            {
                "company_id":
                    current_user[
                        "company_id"
                    ]
            }
        )

        return [
            dict(row._mapping)
            for row in result
        ]