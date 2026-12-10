from uuid import uuid4

from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.schemas.bank_account import (
    BankAccountCreate
)

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/bank_accounts",
    tags=["Bank Accounts"]
)


@router.post("/")
def create_bank_account(
    account: BankAccountCreate,
    current_user=Depends(
        get_current_user
    )
):

    account_id = str(uuid4())

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO bank_accounts
                (
                    id,
                    company_id,

                    bank_name,
                    bank_code,

                    agency,
                    account_number,

                    current_balance
                )
                VALUES
                (
                    :id,
                    :company_id,

                    :bank_name,
                    :bank_code,

                    :agency,
                    :account_number,

                    :current_balance
                )
            """),
            {
                "id": account_id,

                "company_id":
                    current_user["company_id"],

                "bank_name":
                    account.bank_name,

                "bank_code":
                    account.bank_code,

                "agency":
                    account.agency,

                "account_number":
                    account.account_number,

                "current_balance":
                    account.current_balance
            }
        )

    return {
        "id": account_id,
        "message": "Conta bancária criada"
    }


@router.get("/")
def list_bank_accounts(
    current_user=Depends(
        get_current_user
    )
):

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT *
                FROM bank_accounts
                WHERE company_id =
                    :company_id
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