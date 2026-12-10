from uuid import uuid4

from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy import text

from app.database import engine

from app.schemas.user import UserCreate

from app.security import hash_password

from app.dependencies.auth import (
    get_current_user
)

from app.dependencies.roles import (
    require_role
)

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.post("/")
def create_user(
    user: UserCreate,
    current_user=Depends(
        get_current_user
    )
):

    require_role(
        current_user,
        [
            "owner",
            "admin"
        ]
    )

    password_hash = hash_password(
        user.password
    )

    with engine.begin() as conn:

        existing = conn.execute(
            text("""
                SELECT id
                FROM app_users
                WHERE email = :email
                LIMIT 1
            """),
            {
                "email": user.email
            }
        ).fetchone()

        if existing:

            raise HTTPException(
                status_code=400,
                detail="Email já cadastrado"
            )

        user_id = str(uuid4())

        conn.execute(
            text("""
                INSERT INTO app_users
                (
                    id,
                    company_id,
                    full_name,
                    email,
                    password_hash,
                    role
                )
                VALUES
                (
                    :id,
                    :company_id,
                    :full_name,
                    :email,
                    :password_hash,
                    :role
                )
            """),
            {
                "id": user_id,
                "company_id":
                    current_user["company_id"],
                "full_name":
                    user.full_name,
                "email":
                    user.email,
                "password_hash":
                    password_hash,
                "role":
                    user.role
            }
        )

    return {
        "id": user_id,
        "message": "Usuário criado"
    }


@router.get("/")
def list_users(
    current_user=Depends(
        get_current_user
    )
):

    with engine.connect() as conn:

        result = conn.execute(
            text("""
                SELECT
                    id,
                    full_name,
                    email,
                    role,
                    active
                FROM app_users
                WHERE company_id =
                    :company_id
                ORDER BY full_name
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

@router.put("/{user_id}/deactivate")
def deactivate_user(
    user_id: str,
    current_user=Depends(
        get_current_user
    )
):

    require_role(
        current_user,
        [
            "owner",
            "admin"
        ]
    )

    with engine.begin() as conn:

        conn.execute(
            text("""
                UPDATE app_users
                SET active = false
                WHERE id = :id
            """),
            {
                "id": user_id
            }
        )

    return {
        "message":
            "Usuário desativado"
    }

@router.put("/{user_id}/activate")
def activate_user(
    user_id: str,
    current_user=Depends(
        get_current_user
    )
):

    require_role(
        current_user,
        [
            "owner",
            "admin"
        ]
    )

    with engine.begin() as conn:

        conn.execute(
            text("""
                UPDATE app_users
                SET active = true
                WHERE id = :id
            """),
            {
                "id": user_id
            }
        )

    return {
        "message":
            "Usuário ativado"
    }