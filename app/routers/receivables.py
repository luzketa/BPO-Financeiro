from uuid import uuid4

from fastapi import APIRouter
from sqlalchemy import text

from app.database import engine
from app.schemas.receivable import ReceivableCreate

router = APIRouter(
    prefix="/receivables",
    tags=["Accounts Receivable"]
)


@router.post("/")
def create_receivable(receivable: ReceivableCreate):

    receivable_id = str(uuid4())

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO accounts_receivable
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
                "id": receivable_id,
                "company_id": str(receivable.company_id),
                "customer_name": receivable.customer_name,
                "document_number": receivable.document_number,
                "due_date": receivable.due_date,
                "amount": receivable.amount
            }
        )

    return {
        "id": receivable_id,
        "message": "Conta a receber criada"
    }


@router.get("/")
def list_receivables():

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT *
                FROM accounts_receivable
                ORDER BY due_date
            """)
        )

        return [dict(row._mapping) for row in result]