from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/")
def dashboard(
    current_user=Depends(
        get_current_user
    )
):

    company_id = current_user["company_id"]

    with engine.connect() as conn:

        total_receivable = conn.execute(
            text("""
                SELECT
                    COALESCE(
                        SUM(amount),
                        0
                    )
                FROM accounts_receivable
                WHERE company_id =
                    :company_id
            """),
            {
                "company_id": company_id
            }
        ).scalar()

        total_payable = conn.execute(
            text("""
                SELECT
                    COALESCE(
                        SUM(amount),
                        0
                    )
                FROM accounts_payable
                WHERE company_id =
                    :company_id
            """),
            {
                "company_id": company_id
            }
        ).scalar()

        total_entries = conn.execute(
            text("""
                SELECT
                    COUNT(*)
                FROM financial_entries
                WHERE company_id =
                    :company_id
            """),
            {
                "company_id": company_id
            }
        ).scalar()

    return {
        "total_receivable":
            float(total_receivable),

        "total_payable":
            float(total_payable),

        "total_entries":
            total_entries,

        "projected_balance":
            float(total_receivable)
            - float(total_payable)
    }