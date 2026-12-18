from fastapi import FastAPI, UploadFile, File, Depends, HTTPException
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import uuid
from .crypto_utils import encrypt_file_for_storage, decrypt_file_for_user
from .storage import save_to_minio, get_from_minio
from .auth import get_current_user
from pydantic import BaseModel

app = FastAPI(title="DARD Backend")

# ---------------------------------------------------------
# 🔥 CORS FIX — REQUIRED for frontend to talk to backend
# ---------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # you can replace "*" with ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# ---------------------------------------------------------


class UploadResponse(BaseModel):
    doc_id: str
    sensitivity: float


@app.post("/upload", response_model=UploadResponse)
async def upload(file: UploadFile = File(...), user=Depends(get_current_user)):
    data = await file.read()

    # Simple placeholder sensitivity (demo)
    sensitivity = 0.95 if b"secret" in data.lower() else 0.1

    doc_id = str(uuid.uuid4())

    wrapped_meta, encrypted_blob = encrypt_file_for_storage(
        data, owner_id=user["user_id"], doc_id=doc_id
    )

    save_to_minio(bucket="real-encrypted", key=doc_id, data=encrypted_blob)

    return {"doc_id": doc_id, "sensitivity": sensitivity}


@app.get("/download/{doc_id}")
async def download(doc_id: str, user=Depends(get_current_user)):
    blob = get_from_minio(bucket="real-encrypted", key=doc_id)

    if not blob:
        raise HTTPException(status_code=404, detail="Doc not found")

    try:
        plaintext = decrypt_file_for_user(blob, user)
        return JSONResponse(
            content={"doc_id": doc_id, "content_len": len(plaintext)}
        )
    except Exception:
        return JSONResponse(
            content={"doc_id": doc_id, "content_len": 0, "decoy": True}
        )
