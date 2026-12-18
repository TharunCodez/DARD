from pydantic import BaseModel

class DocumentMetadata(BaseModel):
    doc_id: str
    owner_id: str
    sensitivity: float | None = None
    wrapped_key: str | None = None
    created_at: str | None = None

class User(BaseModel):
    user_id: str
    role: str
