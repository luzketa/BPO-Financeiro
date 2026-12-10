from uuid import uuid4
from pathlib import Path

from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File
from fastapi import Depends

from sqlalchemy import text

from ofxparse import OfxParser

from app.database import engine

from app.dependencies.auth import (
    get_current_user
)

router = APIRouter(
    prefix="/uploads",
    tags=["Uploads"]
)


@router.post("/ofx")
async def upload_ofx(
    bank_account_id: str,
    file: UploadFile = File(...),
    current_user=Depends(
        get_current_user
    )
):

    upload_dir = Path("uploads")

    upload_dir.mkdir(
        exist_ok=True
    )

    file_path = (
        upload_dir /
        file.filename
    )

    content = await file.read()

    with open(
        file_path,
        "wb"
    ) as f:

        f.write(content)

    count = 0

    with open(
        file_path,
        "rb"
    ) as f:

        ofx = OfxParser.parse(
            f
        )

        with engine.begin() as conn:

            for tx in (
                ofx.account.statement.transactions
            ):

                conn.execute(
                    text("""
                        INSERT INTO
                        bank_transactions
                        (
                            id,
                            company_id,
                            bank_account_id,

                            transaction_date,

                            description,

                            amount,

                            transaction_type,

                            balance
                        )
                        VALUES
                        (
                            :id,
                            :company_id,
                            :bank_account_id,

                            :transaction_date,

                            :description,

                            :amount,

                            :transaction_type,

                            0
                        )
                    """),
                    {
                        "id":
                            str(uuid4()),

                        "company_id":
                            current_user[
                                "company_id"
                            ],

                        "bank_account_id":
                            bank_account_id,

                        "transaction_date":
                            tx.date,

                        "description":
                            tx.memo,

                        "amount":
                            float(tx.amount),

                        "transaction_type":
                            tx.type
                    }
                )

                count += 1

    return {
        "file_name":
            file.filename,

        "imported_transactions":
            count
    }