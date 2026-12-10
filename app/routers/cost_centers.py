from uuid import uuid4

from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.schemas.cost_center import (
    CostCenterCreate
)

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/cost_centers",
    tags=["Cost Centers"]
)


@router.post("/")
def create_cost_center(
    cost_center: CostCenterCreate,
    current_user=Depends(
        get_current_user
    )
):

    cost_center_id = str(
        uuid4()
    )

    with engine.begin() as conn:

        conn.execute(
            text("""
                INSERT INTO cost_centers
                (
                    id,
                    company_id,
                    name
                )
                VALUES
                (
                    :id,
                    :company_id,
                    :name
                )
            """),
            {
                "id":
                    cost_center_id,

                "company_id":
                    current_user[
                        "company_id"
                    ],

                "name":
                    cost_center.name
            }
        )

    return {
        "id": cost_center_id,
        "message":
            "Centro de custo criado"
    }


@router.get("/")
def list_cost_centers(
    current_user=Depends(
        get_current_user
    )
):

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT *
                FROM cost_centers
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