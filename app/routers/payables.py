from uuid import uuid4

from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.schemas.payable import (
    PayableCreate
)

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/payables",
    tags=["Accounts Payable"]
)


@router.post("/")
def create_payable(
    payable: PayableCreate,
    current_user=Depends(
        get_current_user
    )
):

    payable_id = str(
        uuid4()
    )

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO
                accounts_payable
                (
                    id,
                    company_id,
                    supplier_name,
                    document_number,
                    due_date,
                    amount,
                    status
                )
                VALUES
                (
                    :id,
                    :company_id,
                    :supplier_name,
                    :document_number,
                    :due_date,
                    :amount,
                    'pending'
                )
            """),
            {
                "id":
                    payable_id,

                "company_id":
                    current_user[
                        "company_id"
                    ],

                "supplier_name":
                    payable.supplier_name,

                "document_number":
                    payable.document_number,

                "due_date":
                    payable.due_date,

                "amount":
                    payable.amount
            }
        )

    return {
        "id": payable_id,
        "message":
            "Conta a pagar criada"
    }


@router.get("/")
def list_payables(
    current_user=Depends(
        get_current_user
    )
):

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT *
                FROM accounts_payable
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