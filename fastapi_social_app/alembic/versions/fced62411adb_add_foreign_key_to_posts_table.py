"""add foreign-key to posts table

Revision ID: fced62411adb
Revises: f6d5b10cf3be
Create Date: 2026-06-03 16:52:15.605879

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'fced62411adb'
down_revision: Union[str, Sequence[str], None] = 'f6d5b10cf3be'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column('posts', sa.Column('owner_id', sa.Integer, nullable=False))
    op.create_foreign_key('fk_posts_users', source_table='posts', referent_table='users', 
                          local_cols=['owner_id'], remote_cols=['id'], ondelete='CASCADE')


def downgrade() -> None:
    op.drop_constraint('fk_posts_users', 'posts', type_='foreignkey')
    op.drop_column('posts', 'owner_id')
