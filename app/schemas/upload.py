from pydantic import BaseModel


class UploadResponse(
    BaseModel
):

    file_name: str

    imported_transactions: int