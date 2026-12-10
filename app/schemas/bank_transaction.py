from pydantic import BaseModel


class BankTransactionCreate(
    BaseModel
):

    bank_account_id: str

    transaction_date: str

    description: str

    document_number: str

    amount: float

    transaction_type: str

    balance: float