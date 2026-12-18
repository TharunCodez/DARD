import os

# Demo storage directory – acts like MinIO in local filesystem
BUCKET_BASE = "/tmp/dard_buckets"


def _ensure_bucket(bucket: str):
    """Ensure bucket directory exists."""
    path = os.path.join(BUCKET_BASE, bucket)
    os.makedirs(path, exist_ok=True)
    return path


def save_to_minio(bucket: str, key: str, data: bytes):
    """Store encrypted file bytes into local disk (MinIO simulation)."""
    bucket_path = _ensure_bucket(bucket)
    file_path = os.path.join(bucket_path, key)

    with open(file_path, "wb") as f:
        f.write(data)

    return True


def get_from_minio(bucket: str, key: str):
    """Retrieve encrypted bytes from local-disk MinIO mock."""
    file_path = os.path.join(BUCKET_BASE, bucket, key)

    if not os.path.exists(file_path):
        return None

    with open(file_path, "rb") as f:
        return f.read()
