"""Unit tests for native track-changes .docx redline exporter."""
import io
import docx
import pytest

from app.engines.docx_exporter import DocxRedlineExporter


def test_append_track_changes_paragraph():
    """Verify OpenXML <w:del> and <w:ins> elements and revision attributes."""
    exporter = DocxRedlineExporter()
    doc = docx.Document()
    exporter._enable_track_changes(doc)

    orig = "The Employee shall not engage in any competing business for 24 months."
    patched = "The Employee shall not disclose confidential proprietary secrets for 24 months."

    exporter._append_track_changes_paragraph(doc, orig, patched)

    # Check XML for track changes elements
    body_xml = doc._body._element.xml
    assert "<w:del" in body_xml
    assert "<w:ins" in body_xml
    assert 'w:author="ClauseTrace Legal AI"' in body_xml
    assert "competing business" in body_xml
    assert "confidential" in body_xml
    assert "proprietary" in body_xml
    assert "secrets" in body_xml


def test_create_statutory_audit_docx():
    """Verify generation of complete statutory audit .docx document."""
    exporter = DocxRedlineExporter()
    sample_report = {
        "document_name": "Senior_Engineer_Employment_Agreement.pdf",
        "overall_health": "Action Recommended: Do Not Sign As-Is",
        "health_score": 42,
        "summary_verdict": "Agreement contains 2 void post-termination non-competes and an unreasonable liquidated penalty.",
        "findings": [
            {
                "category": "RED",
                "clause_ref": "Clause 8.2",
                "clause_title": "Post-Termination Non-Compete",
                "extracted_text": "Employee agrees not to engage in competing technology businesses for 24 months post-employment.",
                "plain_meaning": "Completely bans working in your domain for 2 years anywhere in India.",
                "legal_basis": "Section 27, Indian Contract Act 1872 & Article 19(1)(g)",
                "precedent": "Superintendence Co. of India v. Krishan Murgai (1980)",
                "verdict": "Void Ab Initio",
                "advice": "Request immediate deletion or replacement with standard non-disclosure wording.",
                "remedial_draft": "Employee agrees not to disclose or misappropriate Company proprietary trade secrets post-employment.",
            },
            {
                "category": "YELLOW",
                "clause_ref": "Clause 14.1",
                "clause_title": "Training Bond & Mandatory Liquidated Damages",
                "extracted_text": "Employee shall serve a minimum term of 36 months or pay fixed liquidated penalty of Rs. 5,00,000.",
                "plain_meaning": "Imposes arbitrary penalty irrespective of actual training costs.",
                "legal_basis": "Section 74, Indian Contract Act 1872",
                "precedent": "Maula Bux v. Union of India (1969)",
                "verdict": "Arbitrary Penalty (Unenforceable)",
                "advice": "Demand itemized receipts of actual training costs incurred.",
                "remedial_draft": "In the event of departure prior to 12 months, Employee shall reimburse actual documented third-party training expenses.",
            },
        ],
        "hr_email_subject": "Discussion regarding Clause 8.2 and Clause 14.1 in Offer Letter",
        "hr_email_body": "Dear HR Team,\n\nI am writing to discuss the terms in Clause 8.2 and 14.1...",
    }

    buf = exporter.create_statutory_audit_docx(sample_report)
    assert isinstance(buf, io.BytesIO)
    bytes_val = buf.getvalue()
    assert len(bytes_val) > 10000  # Valid docx zip archive is > 10KB

    # Re-open in docx to verify structure
    loaded_doc = docx.Document(buf)
    full_text = "\n".join([p.text for p in loaded_doc.paragraphs])
    assert "ClauseTrace Legal Intelligence" in full_text
    assert "Senior_Engineer_Employment_Agreement.pdf" in "\n".join([c.text for row in loaded_doc.tables[0].rows for c in row.cells])
    assert "Executive Legal Ruling" in full_text


def test_create_patch_docx():
    """Verify generation of counterfactual patch .docx document."""
    exporter = DocxRedlineExporter()
    patch_data = {
        "target_clause_id": "clause_founder_noncompete_1",
        "exploit_actor": "Hostile Investor Counsel",
        "financial_or_legal_impact": "Loss of founding equity upon departure",
        "original_text": "Founder covenants not to start any technology venture for 3 years.",
        "patched_text": "Founder covenants not to solicit existing enterprise customers of the Company for 1 year.",
        "rationale": "Narrows overbroad non-compete to enforceable customer non-solicitation.",
    }

    buf = exporter.create_patch_docx(patch_data, document_title="Founder_Agreement.docx")
    assert isinstance(buf, io.BytesIO)
    bytes_val = buf.getvalue()
    assert len(bytes_val) > 5000

    loaded_doc = docx.Document(buf)
    full_text = "\n".join([p.text for p in loaded_doc.paragraphs])
    assert "ClauseTrace Counterfactual Redline Patch" in full_text
    assert "Hostile Investor Counsel" in "\n".join([c.text for row in loaded_doc.tables[0].rows for c in row.cells])
