from pydantic import BaseModel


class BankAccountCreate(BaseModel):

    bank_name: str

    bank_code: str

    agency: str

    account_number: str

    current_balance: float = 0