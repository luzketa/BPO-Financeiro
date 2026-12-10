from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/cashflow",
    tags=["Cash Flow"]
)


@router.get("/")
def cashflow(
    current_user=Depends(
        get_current_user
    )
):

    company_id = current_user["company_id"]

    with engine.connect() as conn:

        receivables = conn.execute(
            text("""
                SELECT
                    due_date,
                    amount,
                    'income' as type
                FROM accounts_receivable
                WHERE company_id = :company_id

                UNION ALL

                SELECT
                    due_date,
                    amount * -1,
                    'expense' as type
                FROM accounts_payable
                WHERE company_id = :company_id

                ORDER BY due_date
            """),
            {
                "company_id": company_id
            }
        )

        rows = [
            dict(row._mapping)
            for row in receivables
        ]

    return rows