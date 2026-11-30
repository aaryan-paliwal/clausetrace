"""PostgreSQL + pgvector live migration and verification engine for Neon.tech.

Supports connecting to Neon serverless PostgreSQL, verifying the pgvector
extension, applying DDL schemas, seeding statutory authorities, and reporting
operational health.
"""

import argparse
import logging
import os
import re
import sys
from typing import Any, Dict, List, Optional
import psycopg2
from psycopg2.extras import RealDictCursor

from app.config import settings

logger = logging.getLogger(__name__)

MIGRATION_SQL_PATH = os.path.join(
    os.path.dirname(__file__), "migrations", "pg_legal_knowledge_v1.sql"
)


def sanitize_db_url(url: str) -> str:
    """Mask credentials in database URL for safe logging and diagnostics."""
    if not url:
        return ""
    # Mask password while keeping username and protocol
    masked = re.sub(r"://([^:]+):([^@]+)@", r"://\1:****@", url)
    if masked == url and "@" in url:
        # Fallback if no explicit user prefix
        masked = re.sub(r":([^@]+)@", r":****@", url)
    return masked


def normalize_db_url(url: Optional[str] = None) -> str:
    """Normalize PostgreSQL connection string (handle postgres:// vs postgresql://)."""
    raw = (url or settings.DATABASE_URL or "").strip()
    if not raw:
        return ""
    # psycopg2 expects postgresql:// or postgres://, ensure sslmode is configured for Neon
    if raw.startswith("postgres://"):
        raw = "postgresql://" + raw[len("postgres://") :]
    if "sslmode=" not in raw and ("neon.tech" in raw or "pooler" in raw):
        sep = "&" if "?" in raw else "?"
        raw = f"{raw}{sep}sslmode=require"
    return raw


def get_pg_connection(database_url: Optional[str] = None, timeout: int = 10) -> psycopg2.extensions.connection:
    """Establish connection to PostgreSQL/Neon instance."""
    url = normalize_db_url(database_url)
    if not url:
        raise ValueError(
            "DATABASE_URL is not set. Please provide a valid Neon.tech PostgreSQL connection string in .env"
        )
    conn = psycopg2.connect(url, connect_timeout=timeout)
    conn.autocommit = True
    return conn


def verify_pg_connection(conn: psycopg2.extensions.connection) -> Dict[str, Any]:
    """Inspect PostgreSQL version, database info, and pgvector extension status."""
    with conn.cursor(cursor_factory=RealDictCursor) as cur:
        # 1. Server version
        cur.execute("SELECT version();")
        version_row = cur.fetchone()
        pg_version = version_row["version"] if version_row else "Unknown"

        # 2. Current DB and user
        cur.execute("SELECT current_database() AS db, current_user AS usr;")
        info_row = cur.fetchone()
        db_name = info_row["db"] if info_row else "Unknown"
        user_name = info_row["usr"] if info_row else "Unknown"

        # 3. Check pgvector extension
        cur.execute("CREATE EXTENSION IF NOT EXISTS vector;")
        cur.execute(
            "SELECT extname, extversion FROM pg_extension WHERE extname = 'vector';"
        )
        vec_row = cur.fetchone()
        has_pgvector = bool(vec_row)
        pgvector_version = vec_row["extversion"] if vec_row else None

        # 4. Check existing tables
        cur.execute(
            """
            SELECT table_name
            FROM information_schema.tables
            WHERE table_schema = 'public'
            ORDER BY table_name;
            """
        )
        tables = [row["table_name"] for row in cur.fetchall()]

    return {
        "status": "connected",
        "database": db_name,
        "user": user_name,
        "server_version": pg_version,
        "pgvector_enabled": has_pgvector,
        "pgvector_version": pgvector_version,
        "existing_tables": tables,
        "table_count": len(tables),
    }


def run_pg_migration(
    conn: psycopg2.extensions.connection, sql_path: Optional[str] = None
) -> Dict[str, Any]:
    """Execute DDL migration script on PostgreSQL instance."""
    path = sql_path or MIGRATION_SQL_PATH
    if not os.path.exists(path):
        raise FileNotFoundError(f"Migration script not found at {path}")

    with open(path, "r", encoding="utf-8") as f:
        ddl_script = f.read()

    # Split into statements while skipping comments
    statements = [s.strip() for s in ddl_script.split(";") if s.strip()]

    executed = 0
    with conn.cursor() as cur:
        for stmt in statements:
            # Skip empty or pure comment statements
            lines = [l for l in stmt.splitlines() if not l.strip().startswith("--")]
            clean_stmt = "\n".join(lines).strip()
            if not clean_stmt:
                continue
            cur.execute(clean_stmt)
            executed += 1

    # Verify tables created
    with conn.cursor(cursor_factory=RealDictCursor) as cur:
        cur.execute(
            """
            SELECT table_name
            FROM information_schema.tables
            WHERE table_schema = 'public'
            ORDER BY table_name;
            """
        )
        tables = [row["table_name"] for row in cur.fetchall()]

    return {
        "status": "migrated",
        "statements_executed": executed,
        "total_tables": len(tables),
        "tables": tables,
    }


def seed_pg_foundational_data(conn: psycopg2.extensions.connection) -> Dict[str, Any]:
    """Seed initial jurisdictions and legal authorities into PostgreSQL."""
    jurisdictions = [
        ("IN", "India (Central)", "CENTRAL", None),
        ("IN-DL", "National Capital Territory of Delhi", "UNION_TERRITORY", "IN"),
        ("IN-MH", "State of Maharashtra", "STATE", "IN"),
        ("IN-KA", "State of Karnataka", "STATE", "IN"),
        ("IN-TN", "State of Tamil Nadu", "STATE", "IN"),
        ("IN-TG", "State of Telangana", "STATE", "IN"),
        ("IN-HR", "State of Haryana", "STATE", "IN"),
        ("IN-UP", "State of Uttar Pradesh", "STATE", "IN"),
    ]

    authorities = [
        (
            "INDIA_CODE",
            "India Code: Digital Repository of All Central and State Acts",
            "https://www.indiacode.nic.in",
            "IN",
            "LEGISLATIVE",
            "Official repository of Central and State legislations maintained by the Legislative Department.",
        ),
        (
            "EG_INDIA",
            "The Gazette of India (e-Gazette)",
            "https://egazette.gov.in",
            "IN",
            "GAZETTE",
            "Official digital gazette publication authority under Directorate of Printing.",
        ),
        (
            "MOLE",
            "Ministry of Labour and Employment, Government of India",
            "https://labour.gov.in",
            "IN",
            "EXECUTIVE",
            "Central ministry responsible for labour standards, employment codes, and notifications.",
        ),
        (
            "SCI",
            "Supreme Court of India",
            "https://main.sci.gov.in",
            "IN",
            "JUDICIAL",
            "Apex judicial authority interpreting Indian statutes and constitutional validity.",
        ),
        (
            "ECOURTS",
            "eCourts Services India",
            "https://ecourts.gov.in",
            "IN",
            "JUDICIAL",
            "National portal for High Court judgments and subordinate court registries.",
        ),
        (
            "MH_GAZETTE",
            "Maharashtra Government Gazette",
            "https://egazette.mahaonline.gov.in",
            "IN-MH",
            "GAZETTE",
            "Official state gazette portal for Maharashtra government notifications.",
        ),
        (
            "KA_LABOUR",
            "Department of Labour, Government of Karnataka",
            "https://labour.karnataka.gov.in",
            "IN-KA",
            "EXECUTIVE",
            "State labour department issuing Karnataka state-specific rules and notifications.",
        ),
    ]

    with conn.cursor() as cur:
        # Seed jurisdictions
        for j_id, name, j_type, parent in jurisdictions:
            cur.execute(
                """
                INSERT INTO legal_jurisdictions (id, name, jurisdiction_type, parent_jurisdiction_id)
                VALUES (%s, %s, %s, %s)
                ON CONFLICT (id) DO NOTHING;
                """,
                (j_id, name, j_type, parent),
            )

        # Seed authorities
        for a_id, name, url, j_id, a_type, desc in authorities:
            cur.execute(
                """
                INSERT INTO legal_authorities (id, name, official_url, jurisdiction_id, authority_type, description)
                VALUES (%s, %s, %s, %s, %s, %s)
                ON CONFLICT (id) DO NOTHING;
                """,
                (a_id, name, url, j_id, a_type, desc),
            )

    return {
        "status": "seeded",
        "jurisdictions_count": len(jurisdictions),
        "authorities_count": len(authorities),
    }


def migrate_and_verify(
    database_url: Optional[str] = None, seed: bool = True
) -> Dict[str, Any]:
    """Execute complete migration pipeline: connect -> verify -> migrate -> seed."""
    url = normalize_db_url(database_url)
    sanitized = sanitize_db_url(url)
    print(f"Connecting to PostgreSQL endpoint: {sanitized}")

    conn = get_pg_connection(url)
    try:
        # 1. Verify connection & pgvector
        info = verify_pg_connection(conn)
        print(f" Connected! Database: '{info['database']}', User: '{info['user']}'")
        print(f" Server Version: {info['server_version'].split(',')[0]}")
        print(
            f" pgvector Status: {' ENABLED (v' + str(info['pgvector_version']) + ')' if info['pgvector_enabled'] else ' NOT INSTALLED'}"
        )

        # 2. Run DDL Migration
        mig_result = run_pg_migration(conn)
        print(f" Applied DDL: {mig_result['statements_executed']} statements executed.")
        print(f" Total Public Tables: {mig_result['total_tables']}")

        # 3. Seed initial data
        seed_result = {}
        if seed:
            seed_result = seed_pg_foundational_data(conn)
            print(
                f" Seeded {seed_result['jurisdictions_count']} jurisdictions and {seed_result['authorities_count']} authorities."
            )

        return {
            "success": True,
            "database_url": sanitized,
            "verification": info,
            "migration": mig_result,
            "seeding": seed_result,
        }
    finally:
        conn.close()


def main():
    """CLI entrypoint."""
    parser = argparse.ArgumentParser(
        description="ClauseTrace PostgreSQL + pgvector live migration for Neon.tech"
    )
    parser.add_argument(
        "--url",
        type=str,
        default=None,
        help="PostgreSQL connection string (defaults to DATABASE_URL in .env)",
    )
    parser.add_argument(
        "--verify-only",
        action="store_true",
        help="Only verify connection and pgvector extension without running migration DDL",
    )
    parser.add_argument(
        "--no-seed",
        action="store_true",
        help="Skip seeding jurisdictions and authorities",
    )
    args = parser.parse_args()

    url = args.url or settings.DATABASE_URL
    if not url:
        print("=" * 60)
        print(" [!] No DATABASE_URL configured in backend/.env")
        print(" To connect your live Neon.tech PostgreSQL database:")
        print(" 1. Create a project at https://console.neon.tech")
        print(" 2. Copy the Connection string (with sslmode=require)")
        print(" 3. Add to your .env:")
        print("    DATABASE_URL=postgresql://your_user:your_password@ep-your-instance.neon.tech/your_db?sslmode=require")
        print(" 4. Re-run: python -m app.db.migrate_pg")
        print("=" * 60)
        sys.exit(1)

    try:
        if args.verify_only:
            conn = get_pg_connection(url)
            try:
                res = verify_pg_connection(conn)
                print(f"[OK] Connection Verified: {res}")
            finally:
                conn.close()
        else:
            res = migrate_and_verify(url, seed=not args.no_seed)
            print("\n [SUCCESS] Migration & Verification Completed Successfully!")
    except Exception as e:
        print(f"\n [ERROR] Migration failed: {e}")
        sys.exit(1)


if __name__ == "__main__":
    main()
