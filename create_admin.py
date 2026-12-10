from uuid import uuid4

from sqlalchemy import text

from app.database import engine
from app.security import hash_password


with engine.begin() as conn:

    company = conn.execute(
        text("""
            SELECT id
            FROM companies
            LIMIT 1
        """)
    ).fetchone()

    if not company:
        print("Nenhuma empresa cadastrada.")
        exit()

    company_id = company[0]

    password_hash = hash_password("123456")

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
            "id": str(uuid4()),
            "company_id": company_id,
            "full_name": "Administrador",
            "email": "admin@bpo.com",
            "password_hash": password_hash,
            "role": "owner"
        }
    )

print("Administrador criado.")