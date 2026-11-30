"""Unit tests for PostgreSQL + pgvector live migration engine."""
from unittest.mock import MagicMock, patch
import pytest

from app.db.migrate_pg import (
    sanitize_db_url,
    normalize_db_url,
    verify_pg_connection,
    run_pg_migration,
    seed_pg_foundational_data,
    migrate_and_verify,
)


def test_sanitize_db_url():
    """Verify password masking in database URLs."""
    raw = "postgresql://mock_user:mock_SecretPass123@ep-cool-fog-12345.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
    sanitized = sanitize_db_url(raw)
    assert "mock_SecretPass123" not in sanitized
    assert "ep-cool-fog-12345" in sanitized
    assert "neondb" in sanitized


def test_normalize_db_url():
    """Verify URL scheme normalization and sslmode enforcement for Neon."""
    # Convert postgres:// to postgresql://
    url1 = "postgres://mock_user:mock_pass@ep-test.neon.tech/neondb"
    norm1 = normalize_db_url(url1)
    assert norm1.startswith("postgresql://")
    assert "sslmode=require" in norm1

    # Keep postgresql:// and add sslmode if missing
    url2 = "postgresql://mock_user:mock_pass@ep-xyz.aws.neon.tech/neondb"
    norm2 = normalize_db_url(url2)
    assert "sslmode=require" in norm2

    # Do not duplicate sslmode if already present
    url3 = "postgresql://mock_user:mock_pass@ep-xyz.aws.neon.tech/neondb?sslmode=require"
    norm3 = normalize_db_url(url3)
    assert norm3.count("sslmode=require") == 1


def test_verify_pg_connection_mocked():
    """Verify pg connection inspector and pgvector detection with mock."""
    mock_conn = MagicMock()
    mock_cursor = MagicMock()
    mock_conn.cursor.return_value.__enter__.return_value = mock_cursor

    # Mock responses for queries
    mock_cursor.fetchone.side_effect = [
        {"version": "PostgreSQL 16.2 on x86_64-pc-linux-gnu"},  # version
        {"db": "neondb", "usr": "neondb_owner"},                 # db/user
        {"extname": "vector", "extversion": "0.8.0"},            # vector extension
    ]
    mock_cursor.fetchall.return_value = [
        {"table_name": "legal_jurisdictions"},
        {"table_name": "legal_sources"},
        {"table_name": "clauses"},
    ]

    res = verify_pg_connection(mock_conn)
    assert res["status"] == "connected"
    assert res["database"] == "neondb"
    assert res["user"] == "neondb_owner"
    assert res["pgvector_enabled"] is True
    assert res["pgvector_version"] == "0.8.0"
    assert res["table_count"] == 3


def test_seed_pg_foundational_data_mocked():
    """Verify seeding of Indian jurisdictions and legal authorities."""
    mock_conn = MagicMock()
    mock_cursor = MagicMock()
    mock_conn.cursor.return_value.__enter__.return_value = mock_cursor

    res = seed_pg_foundational_data(mock_conn)
    assert res["status"] == "seeded"
    assert res["jurisdictions_count"] >= 8
    assert res["authorities_count"] >= 7
    assert mock_cursor.execute.call_count >= 15


@patch("app.db.migrate_pg.get_pg_connection")
@patch("app.db.migrate_pg.verify_pg_connection")
@patch("app.db.migrate_pg.run_pg_migration")
@patch("app.db.migrate_pg.seed_pg_foundational_data")
def test_migrate_and_verify_pipeline(mock_seed, mock_mig, mock_ver, mock_get_conn):
    """Verify complete migration pipeline execution."""
    mock_conn = MagicMock()
    mock_get_conn.return_value = mock_conn
    mock_ver.return_value = {
        "status": "connected",
        "database": "neondb",
        "user": "neondb_owner",
        "server_version": "PostgreSQL 16.2",
        "pgvector_enabled": True,
        "pgvector_version": "0.8.0",
        "table_count": 14,
    }
    mock_mig.return_value = {
        "status": "migrated",
        "statements_executed": 26,
        "total_tables": 14,
        "tables": ["clauses", "legal_provisions"],
    }
    mock_seed.return_value = {
        "status": "seeded",
        "jurisdictions_count": 8,
        "authorities_count": 7,
    }

    result = migrate_and_verify("postgresql://mock_user:mock_pass@ep-test.neon.tech/neondb", seed=True)
    assert result["success"] is True
    assert result["verification"]["pgvector_enabled"] is True
    assert result["migration"]["total_tables"] == 14
    assert result["seeding"]["jurisdictions_count"] == 8
    mock_conn.close.assert_called_once()
