"""Encryption at rest for what visitors and the minister write in confidence:
prayer points, the reason for meeting online, and the minister's notes.

The key lives only in ENCRYPTION_KEY (never in the database or its backups).
To rotate, put the new key first: "new,old". Old rows still read; new writes
use the new key. Then `python -m app.rotate_key` re-encrypts the old rows, after
which the old key can be removed.
"""

from functools import lru_cache
from typing import Any

from cryptography.fernet import Fernet, MultiFernet
from sqlalchemy.types import Text, TypeDecorator

from app.config import get_settings


def generate_key() -> str:
    return Fernet.generate_key().decode()


@lru_cache
def _fernet() -> MultiFernet:
    keys = get_settings().encryption_key.get_secret_value().split(",")
    return MultiFernet([Fernet(key.strip()) for key in keys])


def encrypt(value: str) -> str:
    return _fernet().encrypt(value.encode()).decode()


def decrypt(token: str) -> str:
    return _fernet().decrypt(token.encode()).decode()


def rotate(token: str) -> str:
    """The same text, encrypted with the first (newest) key."""
    return _fernet().rotate(token.encode()).decode()


class EncryptedText(TypeDecorator[str]):
    """Text that is encrypted before it reaches the database."""

    impl = Text
    cache_ok = True

    def process_bind_param(self, value: Any, dialect: Any) -> str | None:
        return None if value is None else encrypt(value)

    def process_result_value(self, value: Any, dialect: Any) -> str | None:
        return None if value is None else decrypt(value)
