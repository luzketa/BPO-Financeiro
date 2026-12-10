from uuid import uuid4

from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.schemas.company import CompanyCreate

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/companies",
    tags=["Companies"]
)


@router.post("/")
def create_company(
    company: CompanyCreate
):

    company_id = str(uuid4())

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO companies
                (
                    id,
                    legal_name,
                    trade_name,
                    tax_id,
                    email,
                    phone
                )
                VALUES
                (
                    :id,
                    :legal_name,
                    :trade_name,
                    :tax_id,
                    :email,
                    :phone
                )
            """),
            {
                "id": company_id,
                "legal_name": company.legal_name,
                "trade_name": company.trade_name,
                "tax_id": company.tax_id,
                "email": company.email,
                "phone": company.phone
            }
        )

    return {
        "id": company_id,
        "message": "Empresa criada"
    }


@router.get("/")
def list_companies(
    current_user=Depends(
        get_current_user
    )
):

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT *
                FROM companies
                WHERE id = :company_id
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