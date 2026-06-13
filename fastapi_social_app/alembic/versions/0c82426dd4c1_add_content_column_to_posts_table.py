"""add content column to posts table

Revision ID: 0c82426dd4c1
Revises: 37c15f9428f0
Create Date: 2026-06-03 16:24:48.911133

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '0c82426dd4c1'
down_revision: Union[str, Sequence[str], None] = '37c15f9428f0'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        'posts',
        sa.Column('content', sa.String(length=255), nullable=False),
    )


def downgrade() -> None:
    op.drop_column('posts', 'content')
