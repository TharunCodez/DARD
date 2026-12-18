import os
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.asymmetric import x25519
from cryptography.hazmat.primitives import serialization

# Key storage (demo only; NOT for production)
PRIVATE_KEY_PATH = "/tmp/dard_demo_private.key"
PUBLIC_KEY_PATH = "/tmp/dard_demo_public.key"


def _ensure_keypair():
    """Create a private/public keypair on first run."""
    if not os.path.exists(PRIVATE_KEY_PATH):
        priv = x25519.X25519PrivateKey.generate()
        pub = priv.public_key()

        # Save private key
        with open(PRIVATE_KEY_PATH, "wb") as f:
            f.write(
                priv.private_bytes(
                    encoding=serialization.Encoding.Raw,
                    format=serialization.PrivateFormat.Raw,
                    encryption_algorithm=serialization.NoEncryption(),
                )
            )

        # Save public key
        with open(PUBLIC_KEY_PATH, "wb") as f:
            f.write(
                pub.public_bytes(
                    encoding=serialization.Encoding.Raw,
                    format=serialization.PublicFormat.Raw,
                )
            )


def load_private_key():
    _ensure_keypair()
    with open(PRIVATE_KEY_PATH, "rb") as f:
        data = f.read()
    return x25519.X25519PrivateKey.from_private_bytes(data)


def load_public_key():
    _ensure_keypair()
    with open(PUBLIC_KEY_PATH, "rb") as f:
        data = f.read()
    return x25519.X25519PublicKey.from_public_bytes(data)


def encrypt_file_for_storage(plaintext: bytes, owner_id: str, doc_id: str):
    """Encrypt file using AES-GCM and wrap key using ECDH."""
    eph_priv = x25519.X25519PrivateKey.generate()
    owner_pub = load_public_key()

    # Shared secret
    shared = eph_priv.exchange(owner_pub)

    # Derive AES key from shared secret
    hkdf = HKDF(
        algorithm=hashes.SHA256(),
        length=32,
        salt=None,
        info=b"dard-file-wrap"
    )
    key = hkdf.derive(shared)

    # AES-GCM encryption
    aesgcm = AESGCM(key)
    nonce = os.urandom(12)
    ct = aesgcm.encrypt(nonce, plaintext, None)

    eph_pub_bytes = eph_priv.public_key().public_bytes(
        encoding=serialization.Encoding.Raw,
        format=serialization.PublicFormat.Raw,
    )

    meta = {
        "eph_pub": eph_pub_bytes.hex(),
        "nonce": nonce.hex(),
        "owner_id": owner_id,
        "doc_id": doc_id,
    }

    blob = eph_pub_bytes + nonce + ct
    return meta, blob


def decrypt_file_for_user(blob: bytes, user):
    eph_pub_bytes = blob[:32]
    nonce = blob[32:44]
    ciphertext = blob[44:]

    priv = load_private_key()
    eph_pub = x25519.X25519PublicKey.from_public_bytes(eph_pub_bytes)

    shared = priv.exchange(eph_pub)

    hkdf = HKDF(
        algorithm=hashes.SHA256(),
        length=32,
        salt=None,
        info=b"dard-file-wrap",
    )
    key = hkdf.derive(shared)

    aesgcm = AESGCM(key)
    return aesgcm.decrypt(nonce, ciphertext, None)
