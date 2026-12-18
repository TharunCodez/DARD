from app.crypto_utils import encrypt_file_for_storage, decrypt_file_for_user


def test_roundtrip():
    meta, blob = encrypt_file_for_storage(b"hello secret", "owner", "doc1")
    user = {"user_id": "owner"}
    pt = decrypt_file_for_user(blob, user)
    assert pt == b"hello secret"
