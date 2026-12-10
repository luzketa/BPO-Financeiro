from pydantic import BaseModel


class ReconciliationConfirm(
    BaseModel
):

    bank_transaction_id: str

    entry_id: str