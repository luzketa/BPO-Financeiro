from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/executive_dashboard",
    tags=["Executive Dashboard"]
)


@router.get("/")
def executive_dashboard(
    current_user=Depends(
        get_current_user
    )
):
    company_id = (
        current_user[
            "company_id"
        ]
    )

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
                "company_id":
                    company_id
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
                "company_id":
                    company_id
            }
        ).scalar()

        bank_balance = conn.execute(
            text("""
                SELECT
                    COALESCE(
                        SUM(current_balance),
                        0
                    )
                FROM bank_accounts
                WHERE company_id =
                    :company_id
            """),
            {
                "company_id":
                    company_id
            }
        ).scalar()

        transaction_count = conn.execute(
            text("""
                SELECT
                    COUNT(*)
                FROM bank_transactions
                WHERE company_id =
                    :company_id
            """),
            {
                "company_id":
                    company_id
            }
        ).scalar()

        recent_receivables = conn.execute(
            text("""
                SELECT
                    customer_name,
                    amount,
                    due_date
                FROM accounts_receivable
                WHERE company_id =
                    :company_id
                ORDER BY due_date DESC
                LIMIT 5
            """),
            {
                "company_id":
                    company_id
            }
        )

        recent_payables = conn.execute(
            text("""
                SELECT
                    supplier_name,
                    amount,
                    due_date
                FROM accounts_payable
                WHERE company_id =
                    :company_id
                ORDER BY due_date DESC
                LIMIT 5
            """),
            {
                "company_id":
                    company_id
            }
        )

        recent_entries = conn.execute(
            text("""
                SELECT
                    description,
                    amount,
                    entry_type
                FROM financial_entries
                WHERE company_id =
                    :company_id
                ORDER BY competence_date DESC
                LIMIT 5
            """),
            {
                "company_id":
                    company_id
            }
        )

        receivables = [
            dict(row._mapping)
            for row in recent_receivables
        ]

        payables = [
            dict(row._mapping)
            for row in recent_payables
        ]

        entries = [
            dict(row._mapping)
            for row in recent_entries
        ]

    projected_balance = (
        float(bank_balance)
        + float(total_receivable)
        - float(total_payable)
    )

    return {
        "bank_balance":
            float(bank_balance),

        "accounts_receivable":
            float(total_receivable),

        "accounts_payable":
            float(total_payable),

        "projected_balance":
            projected_balance,

        "transaction_count":
            transaction_count,

        "recent_receivables":
            receivables,

        "recent_payables":
            payables,

        "recent_entries":
            entries
    }