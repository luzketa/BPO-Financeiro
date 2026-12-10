from uuid import uuid4

from fastapi import APIRouter
from sqlalchemy import text

from app.database import engine
from app.schemas.payable import PayableCreate

router = APIRouter(
    prefix="/payables",
    tags=["Accounts Payable"]
)


@router.post("/")
def create_payable(payable: PayableCreate):

    payable_id = str(uuid4())

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO accounts_payable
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
                "id": payable_id,
                "company_id": str(payable.company_id),
                "supplier_name": payable.supplier_name,
                "document_number": payable.document_number,
                "due_date": payable.due_date,
                "amount": payable.amount
            }
        )

    return {
        "id": payable_id,
        "message": "Conta a pagar criada"
    }


@router.get("/")
def list_payables():

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT *
                FROM accounts_payable
                ORDER BY due_date
            """)
        )

        return [dict(row._mapping) for row in result]