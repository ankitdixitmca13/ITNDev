"""Initial website schema note.

Primary schema is applied via backend/sql/001_init_schema.sql and
backend/sql/002_sp_as_functions.sql so PostgreSQL fn_/sp_ conventions stay explicit.

This Alembic revision is a marker for future model-driven migrations.
"""

from alembic import op

revision = "0001_website_phase1"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # Schema created by SQL scripts in Phase 1.
    op.execute("SELECT 1")


def downgrade() -> None:
    op.execute("SELECT 1")
