from uuid import uuid4

from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.schemas.reconciliation import (
    ReconciliationConfirm
)

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/reconciliation",
    tags=["Reconciliation"]
)


@router.get("/pending")
def pending(
    current_user=Depends(
        get_current_user
    )
):

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT *
                FROM bank_transactions bt
                WHERE bt.company_id =
                    :company_id

                AND NOT EXISTS
                (
                    SELECT 1
                    FROM reconciliation_matches rm
                    WHERE
                    rm.bank_transaction_id
                    = bt.id
                )

                ORDER BY bt.transaction_date DESC
            """),
            {
                "company_id":
                    current_user["company_id"]
            }
        )

        return [
            dict(row._mapping)
            for row in result
        ]


@router.post("/confirm")
def confirm(
    dto: ReconciliationConfirm,
    current_user=Depends(
        get_current_user
    )
):

    match_id = str(
        uuid4()
    )

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO
                reconciliation_matches
                (
                    id,
                    company_id,

                    bank_transaction_id,

                    entry_id,

                    status
                )
                VALUES
                (
                    :id,

                    :company_id,

                    :bank_transaction_id,

                    :entry_id,

                    'matched'
                )
            """),
            {
                "id":
                    match_id,

                "company_id":
                    current_user["company_id"],

                "bank_transaction_id":
                    dto.bank_transaction_id,

                "entry_id":
                    dto.entry_id
            }
        )

    return {
        "message":
            "Conciliação realizada"
    }