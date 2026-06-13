"""add last few columns to posts table

Revision ID: ecc0e2ff3060
Revises: fced62411adb
Create Date: 2026-06-03 18:17:28.593912

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'ecc0e2ff3060'
down_revision: Union[str, Sequence[str], None] = 'fced62411adb'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column('posts', sa.Column('created_at', sa.TIMESTAMP(timezone=True), nullable=False, server_default=sa.text('now()')))
    op.add_column('posts', sa.Column('published', sa.Boolean, nullable=False, server_default=sa.false()))


def downgrade() -> None:
    op.drop_column('posts', 'created_at')
    op.drop_column('posts', 'published')
