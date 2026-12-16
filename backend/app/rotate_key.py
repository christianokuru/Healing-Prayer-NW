"""Re-encrypt every private text with the first ENCRYPTION_KEY.

Rotating: set ENCRYPTION_KEY=new,old and restart, run `python -m app.rotate_key`,
then set ENCRYPTION_KEY=new. Until this has run, the old key must stay listed.
"""

from sqlalchemy import text
from sqlmodel import Session

from app.crypto import rotate
from app.db import get_engine

COLUMNS = (
    ("bookings", "prayer_points"),
    ("bookings", "online_reason"),
    ("notes", "body"),
)


def main() -> None:
    with Session(get_engine()) as session:
        for table, column in COLUMNS:
            rows = session.connection().execute(
                text(f"SELECT id, {column} FROM {table} WHERE {column} IS NOT NULL")  # noqa: S608
            )
            for row_id, token in rows.all():
                session.connection().execute(
                    text(f"UPDATE {table} SET {column} = :value WHERE id = :id"),  # noqa: S608
                    {"value": rotate(token), "id": row_id},
                )
        session.commit()
    print("Re-encrypted with the first key. You can now remove the old one.")


if __name__ == "__main__":
    main()
