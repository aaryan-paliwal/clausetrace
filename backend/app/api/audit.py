"""API endpoint for statutory contract audit and plain-language legal verification."""
import re
from typing import Any, Dict, Optional
from fastapi import APIRouter, File, HTTPException, Response, UploadFile
from pydantic import BaseModel

from app.engines.statutory_audit import AuditReport, StatutoryAuditEngine
from app.engines.docx_exporter import DocxRedlineExporter

router = APIRouter(prefix="/api/v1/audit", tags=["Statutory Audit"])


class TextAuditRequest(BaseModel):
    document_name: str = "Uploaded_Agreement.pdf"
    content: str


@router.post("/document", response_model=AuditReport)
async def audit_uploaded_document(file: UploadFile = File(...)) -> AuditReport:
    """
    Audit an uploaded document (PDF, DOCX, TXT) against Indian Laws:
    - Section 27, Indian Contract Act 1872 (Restraint of Trade / Non-Compete)
    - Section 74, Indian Contract Act 1872 (Liquidated Damages vs. Illegal Penalties)
    - Central Labour Codes 2025/26 (Code on Wages 2019, OSH Code 2020)
    - Supreme Court Landmark Precedents (Niranjan Shankar Golikari, Maula Bux)
    """
    engine = StatutoryAuditEngine()
    try:
        content = await file.read()
        report = await engine.audit_document(filename=file.filename or "Contract.pdf", content=content)
        return report
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to audit document: {str(e)}")


@router.post("/text", response_model=AuditReport)
async def audit_text_content(payload: TextAuditRequest) -> AuditReport:
    """Audit raw text against statutory Indian law benchmarks."""
    engine = StatutoryAuditEngine()
    try:
        report = await engine.audit_text(filename=payload.document_name, text=payload.content)
        return report
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to audit contract text: {str(e)}")


@router.post("/export-docx")
async def export_audit_docx(report: AuditReport) -> Response:
    """
    Generate and download native Microsoft Word (.docx) document with embedded
    OpenXML track changes (<w:del>, <w:ins>) reflecting statutory amendments.
    """
    try:
        exporter = DocxRedlineExporter()
        buffer = exporter.create_statutory_audit_docx(report.model_dump())
        safe_name = re.sub(r"[^\w\-_\.]", "_", report.document_name.replace(".pdf", "").replace(".docx", ""))
        filename = f"{safe_name}_ClauseTrace_Redline.docx"
        return Response(
            content=buffer.getvalue(),
            media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            headers={
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Access-Control-Expose-Headers": "Content-Disposition",
            },
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate track-changes DOCX: {str(e)}")


