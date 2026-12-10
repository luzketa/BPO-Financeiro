from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/audit",
    tags=["Audit"]
)


@router.get("/")
def list_logs(
    current_user=Depends(
        get_current_user
    )
):

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT
                    *
                FROM audit_logs
                ORDER BY
                    created_at DESC
                LIMIT 100
            """)
        )

        return [
            dict(row._mapping)
            for row in result
        ]