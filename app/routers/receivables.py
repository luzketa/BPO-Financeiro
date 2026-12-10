from uuid import uuid4

from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.schemas.receivable import (
    ReceivableCreate
)

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/receivables",
    tags=["Accounts Receivable"]
)


@router.post("/")
def create_receivable(
    receivable: ReceivableCreate,
    current_user=Depends(
        get_current_user
    )
):

    receivable_id = str(
        uuid4()
    )

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO
                accounts_receivable
                (
                    id,
                    company_id,
                    customer_name,
                    document_number,
                    due_date,
                    amount,
                    status
                )
                VALUES
                (
                    :id,
                    :company_id,
                    :customer_name,
                    :document_number,
                    :due_date,
                    :amount,
                    'pending'
                )
            """),
            {
                "id":
                    receivable_id,

                "company_id":
                    current_user[
                        "company_id"
                    ],

                "customer_name":
                    receivable.customer_name,

                "document_number":
                    receivable.document_number,

                "due_date":
                    receivable.due_date,

                "amount":
                    receivable.amount
            }
        )

    return {
        "id": receivable_id,
        "message":
            "Conta a receber criada"
    }


@router.get("/")
def list_receivables(
    current_user=Depends(
        get_current_user
    )
):

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT *
                FROM accounts_receivable
                WHERE company_id =
                    :company_id
                ORDER BY due_date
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