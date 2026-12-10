from fastapi import APIRouter
from fastapi import HTTPException
from fastapi import Depends

from sqlalchemy import text

from app.database import engine

from app.auth import create_access_token

from app.schemas.auth import LoginRequest

from app.security import verify_password
from app.security import hash_password

from app.dependencies.auth import (
    get_current_user
)

from app.schemas.change_password import (
    ChangePasswordRequest
)

router = APIRouter(
    prefix="/auth",
    tags=["Auth"]
)


@router.post("/login")
def login(data: LoginRequest):

    with engine.connect() as conn:

        user = conn.execute(
            text("""
                SELECT
                    id,
                    company_id,
                    email,
                    password_hash,
                    role,
                    active
                FROM app_users
                WHERE email = :email
                LIMIT 1
            """),
            {
                "email": data.email
            }
        ).fetchone()

    if not user:

        raise HTTPException(
            status_code=401,
            detail="Usuário não encontrado"
        )

    if not user.active:

        raise HTTPException(
            status_code=403,
            detail="Usuário inativo"
        )

    if not verify_password(
        data.password,
        user.password_hash
    ):

        raise HTTPException(
            status_code=401,
            detail="Senha inválida"
        )

    token = create_access_token(
        {
            "sub": user.email,
            "user_id": str(user.id),
            "company_id": str(user.company_id),
            "role": user.role
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }


@router.get("/me")
def me(
    current_user=Depends(
        get_current_user
    )
):

    return {
        "email":
            current_user["sub"],

        "user_id":
            current_user["user_id"],

        "company_id":
            current_user["company_id"],

        "role":
            current_user["role"]
    }


@router.post("/change-password")
def change_password(
    data: ChangePasswordRequest,
    current_user=Depends(
        get_current_user
    )
):

    with engine.begin() as conn:

        user = conn.execute(
            text("""
                SELECT
                    password_hash
                FROM app_users
                WHERE id = :id
            """),
            {
                "id":
                    current_user["user_id"]
            }
        ).fetchone()

        if not verify_password(
            data.current_password,
            user.password_hash
        ):

            raise HTTPException(
                status_code=400,
                detail="Senha atual inválida"
            )

        conn.execute(
            text("""
                UPDATE app_users
                SET password_hash =
                    :password_hash
                WHERE id = :id
            """),
            {
                "password_hash":
                    hash_password(
                        data.new_password
                    ),

                "id":
                    current_user["user_id"]
            }
        )

    return {
        "message":
            "Senha alterada"
    }