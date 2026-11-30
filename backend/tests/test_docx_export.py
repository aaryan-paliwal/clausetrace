"""Unit tests for Native OpenXML Track-Changes DOCX Redline Exporter and API endpoints."""
import io
import docx
import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.engines.docx_exporter import DocxRedlineExporter
from app.engines.statutory_audit import AuditReport, FindingItem, ActionEscalation
from app.llm.schemas import CounterfactualPatchResult

client = TestClient(app)


def test_docx_redline_exporter_statutory_audit():
    """Verify statutory audit report conversion to Word track changes document."""
    exporter = DocxRedlineExporter()

    sample_report = {
        "document_name": "Senior_Software_Engineer_Offer.pdf",
        "overall_health": "Action Recommended: Do Not Sign As-Is",
        "health_score": 42,
        "summary_verdict": "Agreement contains void non-compete covenants and illegal liquidated damages penalty bonds.",
        "findings": [
            {
                "category": "RED",
                "clause_ref": "Clause 9.1",
                "clause_title": "Post-Termination Non-Compete",
                "extracted_text": "The Employee agrees not to work for any competitor within India for 24 months post termination.",
                "plain_meaning": "Prohibits working for competitors for 2 years after leaving.",
                "legal_basis": "Section 27, Indian Contract Act 1872",
                "constitution_article": "Article 19(1)(g)",
                "precedent": "Niranjan Shankar Golikari (1967) & Superintendence Co. (1980)",
                "verdict": "Void Ab Initio",
                "advice": "Request immediate deletion of post-termination restriction.",
                "remedial_draft": "The Employee agrees to protect confidential proprietary trade secrets and intellectual property without restriction on future lawful employment.",
            },
            {
                "category": "YELLOW",
                "clause_ref": "Clause 14.3",
                "clause_title": "Training Cost Recovery Bond",
                "extracted_text": "Employee shall pay Rs. 5,00,000 as liquidated damages if resigning before 24 months.",
                "plain_meaning": "Enforces Rs 5 Lakh arbitrary penalty bond on resignation.",
                "legal_basis": "Section 74, Indian Contract Act 1872",
                "constitution_article": "Article 23",
                "precedent": "Maula Bux v. Union of India (1969)",
                "verdict": "Unenforceable Arbitrary Penalty",
                "advice": "Demand itemized receipts of actual special training expenses.",
                "remedial_draft": "Company may only seek reimbursement of actual documented third-party training expenses prorated over service period.",
            },
        ],
        "hr_email_subject": "Clarification on Offer Letter clauses",
        "hr_email_body": "Dear HR Team,\n\nI am thrilled about this opportunity...",
    }

    buf = exporter.create_statutory_audit_docx(sample_report)
    assert buf is not None
    data = buf.getvalue()
    assert len(data) > 5000  # Non-empty zip package

    # Parse with python-docx to verify OpenXML validity
    doc = docx.Document(io.BytesIO(data))
    assert len(doc.paragraphs) > 5
    assert len(doc.tables) >= 2

    # Verify track changes tags in XML
    xml_content = doc._part._element.xml
    assert "w:del" in xml_content
    assert "w:ins" in xml_content
    assert "ClauseTrace Legal AI" in xml_content


def test_docx_redline_exporter_patch():
    """Verify counterfactual patch conversion to Word track changes document."""
    exporter = DocxRedlineExporter()

    sample_patch = {
        "conflict_id": "conf_notice_clash_01",
        "target_clause_id": "cls_emp_agreement_sec4",
        "exploit_actor": "Employer / Management",
        "exploit_scenario": "Immediate termination without notice upon missed sprint milestone",
        "financial_or_legal_impact": "Loss of earned salary and lack of transition period",
        "original_text": "The Employer may immediately terminate this agreement without notice upon failure of any milestone.",
        "patched_text": "The Employer may terminate this agreement subject to a mandatory 30-day written notice and cure period.",
        "rationale": "Harmonizes section with 30-day notice requirement under Section 4.1.",
        "verification_passed": True,
        "initial_conflicts": 1,
        "remaining_conflicts": 0,
    }

    buf = exporter.create_patch_docx(sample_patch, "Founder Employment Agreement")
    assert buf is not None
    data = buf.getvalue()
    assert len(data) > 5000

    doc = docx.Document(io.BytesIO(data))
    xml_content = doc._part._element.xml
    assert "w:del" in xml_content
    assert "w:ins" in xml_content


def test_api_export_audit_docx_endpoint():
    """Test POST /api/v1/audit/export-docx endpoint."""
    payload = {
        "document_name": "Offer_Letter_Audit.pdf",
        "overall_health": "Action Recommended: Do Not Sign As-Is",
        "health_score": 38,
        "summary_verdict": "Unenforceable non-compete covenant and arbitrary penalty bond detected.",
        "findings": [
            {
                "category": "RED",
                "clause_ref": "Clause 8.1",
                "clause_title": "Non-Compete",
                "extracted_text": "Shall not work for competitor for 3 years.",
                "plain_meaning": "3-year post-job ban.",
                "legal_basis": "Section 27 ICA 1872",
                "verdict": "Void",
                "advice": "Strike clause.",
                "remedial_draft": "Shall maintain trade secret confidentiality.",
            }
        ],
        "hr_email_subject": "Review of terms",
        "hr_email_body": "Dear HR...",
    }

    res = client.post("/api/v1/audit/export-docx", json=payload)
    assert res.status_code == 200
    assert res.headers["content-type"] == "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    assert "ClauseTrace_Redline.docx" in res.headers["content-disposition"]
    assert len(res.content) > 1000


def test_api_export_patch_docx_endpoint():
    """Test POST /api/v1/workspaces/{workspace_id}/patches/export-docx endpoint."""
    payload = {
        "conflict_id": "conf_001",
        "target_clause_id": "cls_002",
        "exploit_actor": "Investor",
        "exploit_scenario": "IP forfeiture",
        "financial_or_legal_impact": "Total loss of rights",
        "original_text": "All prior inventions belong exclusively to Company.",
        "patched_text": "Prior inventions listed in Schedule A remain property of Founder.",
        "rationale": "Carves out pre-existing IP.",
        "verification_passed": True,
        "initial_conflicts": 1,
        "remaining_conflicts": 0,
        "patch_id": "patch_test_123",
    }

    res = client.post("/api/v1/workspaces/ws_startup_legal/patches/export-docx", json=payload)
    assert res.status_code == 200
    assert res.headers["content-type"] == "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    assert "ClauseTrace_Patch_cls_002.docx" in res.headers["content-disposition"]
    assert len(res.content) > 1000


def test_api_download_patch_docx_by_id_endpoint():
    """Test GET /api/v1/workspaces/{workspace_id}/patches/{patch_id}/export-docx endpoint."""
    from app.db.database import get_db_context, init_db
    from app.db.repository import Repository
    from app.config import settings

    init_db()
    with get_db_context(settings.DATABASE_PATH) as conn:
        repo = Repository(conn)
        repo.create_workspace("ws_test_docx", "Test Docx Workspace")
        repo.create_document("doc_test", "ws_test_docx", "Test Agreement", "test.pdf", "Sample raw text")
        repo.create_clause("cls_test", "doc_test", "ws_test_docx", "1.0", "Heading", "Sample clause", 0, 13)
        repo.create_conflict("conf_test", "ws_test_docx", "r1", "r2", "cls_test", "cls_test", "CLASH", "HIGH", "axis", "exp")
        repo.create_patch(
            "patch_test_saved",
            "conf_test",
            "cls_test",
            "Counterparty",
            "Exploit",
            "High impact",
            "Original clause text here",
            "Patched compliant clause text here",
            "Resolves contradiction safely",
            True,
            0,
        )

    res = client.get("/api/v1/workspaces/ws_test_docx/patches/patch_test_saved/export-docx")
    assert res.status_code == 200
    assert res.headers["content-type"] == "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    assert "ClauseTrace_Patch_patch_te.docx" in res.headers["content-disposition"]
    assert len(res.content) > 1000



def test_api_download_patch_docx_by_id_endpoint():
    """Test GET /api/v1/workspaces/{workspace_id}/patches/{patch_id}/export-docx endpoint."""
    # First seed and create patch
    client.get("/api/v1/workspaces")
    graph_res = client.get("/api/v1/workspaces/ws_startup_legal/graph")
    conflicts = graph_res.json()["conflicts"]
    assert len(conflicts) > 0
    conflict_id = conflicts[0]["id"]

    patch_res = client.post(
        f"/api/v1/workspaces/ws_startup_legal/conflicts/{conflict_id}/patch"
    )
    assert patch_res.status_code == 200

    graph_after_patch = client.get("/api/v1/workspaces/ws_startup_legal/graph")
    patch_id = graph_after_patch.json().get("patches", [{}])[0].get("id")
    if not patch_id:
        from app.db.database import get_db_context
        from app.db.repository import Repository
        from app.config import settings
        with get_db_context(settings.DATABASE_PATH) as conn:
            repo = Repository(conn)
            patch_id = repo.list_patches()[0]["id"]

    download_res = client.get(
        f"/api/v1/workspaces/ws_startup_legal/patches/{patch_id}/export-docx"
    )
    assert download_res.status_code == 200
    assert download_res.headers["content-type"] == "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    assert "ClauseTrace_Patch_" in download_res.headers["content-disposition"]
    assert len(download_res.content) > 1000

