from uuid import uuid4

from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.schemas.category import (
    CategoryCreate
)

from app.dependencies.auth import (
    get_current_user
)

from app.dependencies.roles import (
    require_role
)

router = APIRouter(
    prefix="/categories",
    tags=["Categories"]
)


@router.post("/")
def create_category(
    category: CategoryCreate,
    current_user=Depends(
        get_current_user
    )
):

    require_role(
        current_user,
        [
            "owner",
            "admin",
            "operator"
        ]
    )

    category_id = str(
        uuid4()
    )

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO
                financial_categories
                (
                    id,
                    company_id,
                    name,
                    direction,
                    dre_group
                )
                VALUES
                (
                    :id,
                    :company_id,
                    :name,
                    :direction,
                    :dre_group
                )
            """),
            {
                "id":
                    category_id,

                "company_id":
                    current_user[
                        "company_id"
                    ],

                "name":
                    category.name,

                "direction":
                    category.direction,

                "dre_group":
                    category.dre_group
            }
        )

    return {
        "id": category_id,
        "message": "Categoria criada"
    }


@router.get("/")
def list_categories(
    current_user=Depends(
        get_current_user
    )
):

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT *
                FROM financial_categories
                WHERE company_id =
                    :company_id
                ORDER BY name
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