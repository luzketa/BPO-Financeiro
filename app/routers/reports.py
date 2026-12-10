from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/reports",
    tags=["Reports"]
)


@router.get("/dre")
def dre(
    current_user=Depends(
        get_current_user
    )
):

    company_id = current_user["company_id"]

    with engine.connect() as conn:

        receitas = conn.execute(
            text("""
                SELECT
                    COALESCE(
                        SUM(fe.amount),
                        0
                    )
                FROM financial_entries fe

                JOIN financial_categories fc
                ON fc.id =
                    fe.category_id

                WHERE
                    fe.company_id =
                        :company_id

                AND
                    fc.direction =
                        'income'
            """),
            {
                "company_id":
                    company_id
            }
        ).scalar()

        despesas = conn.execute(
            text("""
                SELECT
                    COALESCE(
                        SUM(fe.amount),
                        0
                    )
                FROM financial_entries fe

                JOIN financial_categories fc
                ON fc.id =
                    fe.category_id

                WHERE
                    fe.company_id =
                        :company_id

                AND
                    fc.direction =
                        'expense'
            """),
            {
                "company_id":
                    company_id
            }
        ).scalar()

    resultado = (
        float(receitas)
        - float(despesas)
    )

    return {
        "receitas":
            float(receitas),

        "despesas":
            float(despesas),

        "resultado":
            resultado
    }

@router.get("/cashflow")
def cashflow_report(
    current_user=Depends(
        get_current_user
    )
):

    company_id = current_user["company_id"]

    with engine.connect() as conn:

        recebimentos = conn.execute(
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

        pagamentos = conn.execute(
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

    saldo = (
        float(recebimentos)
        - float(pagamentos)
    )

    return {
        "recebimentos":
            float(recebimentos),

        "pagamentos":
            float(pagamentos),

        "saldo":
            saldo
    }

@router.get("/receivables")
def receivables_report(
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
                    current_user["company_id"]
            }
        )

        return [
            dict(row._mapping)
            for row in result
        ]

@router.get("/payables")
def payables_report(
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
                    current_user["company_id"]
            }
        )

        return [
            dict(row._mapping)
            for row in result
        ]