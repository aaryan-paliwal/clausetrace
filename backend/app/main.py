"""ClauseTrace FastAPI application entrypoint."""

from typing import Any, Dict
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.api.workspaces import router as workspaces_router
from app.api.courtroom import router as courtroom_router
from app.api.legal import router as legal_router
from app.api.audit import router as audit_router
from app.db.database import get_database_health, get_active_db_type

from app.db.database import get_database_health, get_active_db_type

app = FastAPI(
    title="ClauseTrace API",
    version="2.0.0",
    description="Evidence-grounded contract and policy verification engine.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(workspaces_router)
app.include_router(courtroom_router)
app.include_router(legal_router)
app.include_router(audit_router)


@app.get("/api/v1/health")
async def health_check() -> Dict[str, Any]:
    """Return API health status, database connection, and model configuration."""
    db_health = get_database_health()
    return {
        "status": "ok",
        "service": "clausetrace-api",
        "version": "2.0.0",
        "llm_provider": "groq-llama-gemini",
        "primary_model": settings.GROQ_MODEL if settings.GROQ_API_KEY else settings.META_PRIMARY_MODEL,
        "database": {
            "type": db_health.get("database_type", "sqlite"),
            "status": db_health.get("status", "unknown"),
            "pgvector_enabled": db_health.get("pgvector_enabled", False),
            "tables_count": db_health.get("tables_count", 0),
        },
        "api_key_configured": bool(settings.GROQ_API_KEY or settings.GEMINI_API_KEY or settings.META_API_KEY),
    }


@app.get("/api/v1/health/db")
async def db_health_check() -> Dict[str, Any]:
    """Return detailed health and schema status for the active database backend."""
    return get_database_health()

