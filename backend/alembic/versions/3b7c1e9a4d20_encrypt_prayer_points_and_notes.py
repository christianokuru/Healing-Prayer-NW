"""encrypt prayer points, online reasons and notes

Revision ID: 3b7c1e9a4d20
Revises: feb996c7d826
Create Date: 2026-12-16 10:00:00

"""

from collections.abc import Callable, Sequence

import sqlalchemy as sa

from alembic import op
from app.crypto import decrypt, encrypt

revision: str = "3b7c1e9a4d20"
down_revision: str | Sequence[str] | None = "feb996c7d826"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

COLUMNS = (
    ("bookings", "prayer_points", 500, False),
    ("bookings", "online_reason", 200, True),
    ("notes", "body", 5000, False),
)


def _rewrite(table: str, column: str, change: Callable[[str], str]) -> None:
    connection = op.get_bind()
    rows = connection.execute(
        sa.text(f"SELECT id, {column} FROM {table} WHERE {column} IS NOT NULL")  # noqa: S608
    ).all()
    for row_id, value in rows:
        connection.execute(
            sa.text(f"UPDATE {table} SET {column} = :value WHERE id = :id"),  # noqa: S608
            {"value": change(value), "id": row_id},
        )


def upgrade() -> None:
    for table, column, length, nullable in COLUMNS:
        op.alter_column(
            table,
            column,
            type_=sa.Text(),
            existing_type=sa.String(length=length),
            existing_nullable=nullable,
        )
        _rewrite(table, column, encrypt)


def downgrade() -> None:
    for table, column, length, nullable in COLUMNS:
        _rewrite(table, column, decrypt)
        op.alter_column(
            table,
            column,
            type_=sa.String(length=length),
            existing_type=sa.Text(),
            existing_nullable=nullable,
        )
