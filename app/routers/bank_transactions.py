from uuid import uuid4

from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.schemas.bank_transaction import (
    BankTransactionCreate
)

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/bank_transactions",
    tags=["Bank Transactions"]
)


@router.post("/")
def create_transaction(
    transaction: BankTransactionCreate,
    current_user=Depends(
        get_current_user
    )
):

    transaction_id = str(uuid4())

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO
                bank_transactions
                (
                    id,

                    company_id,

                    bank_account_id,

                    transaction_date,

                    description,

                    document_number,

                    amount,

                    transaction_type,

                    balance
                )
                VALUES
                (
                    :id,

                    :company_id,

                    :bank_account_id,

                    :transaction_date,

                    :description,

                    :document_number,

                    :amount,

                    :transaction_type,

                    :balance
                )
            """),
            {
                "id":
                    transaction_id,

                "company_id":
                    current_user["company_id"],

                "bank_account_id":
                    transaction.bank_account_id,

                "transaction_date":
                    transaction.transaction_date,

                "description":
                    transaction.description,

                "document_number":
                    transaction.document_number,

                "amount":
                    transaction.amount,

                "transaction_type":
                    transaction.transaction_type,

                "balance":
                    transaction.balance
            }
        )

    return {
        "id": transaction_id,
        "message": "Movimento criado"
    }


@router.get("/")
def list_transactions(
    current_user=Depends(
        get_current_user
    )
):

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT *
                FROM bank_transactions
                WHERE company_id =
                    :company_id
                ORDER BY
                    transaction_date DESC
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