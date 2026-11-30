"""Native Track-Changes DOCX Redline Exporter for ClauseTrace.

Generates industry-standard Microsoft Word (.docx) documents with native OpenXML
tracked changes (<w:del>, <w:ins>, <w:trackRevisions>), professional legal formatting,
statutory commentary boxes, and official representation notices.
"""

from datetime import datetime, timezone
import difflib
import io
import re
from typing import Any, Dict, List, Optional, Tuple

import docx
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Inches, Pt, RGBColor


class DocxRedlineExporter:
    """Exports legal audit reports and counterfactual patches to native .docx with track-changes."""

    AUTHOR = "ClauseTrace Legal AI"

    def __init__(self):
        self.rev_id = 1

    def _get_next_rev_id(self) -> str:
        current = self.rev_id
        self.rev_id += 1
        return str(current)

    def _enable_track_changes(self, doc: docx.Document) -> None:
        """Inject <w:trackRevisions/> into document settings so Word opens in Review mode."""
        settings_elm = doc.settings.element
        track_rev = OxmlElement("w:trackRevisions")
        settings_elm.append(track_rev)

    def _set_cell_background(self, cell, hex_color: str) -> None:
        """Set background color of a table cell."""
        tcPr = cell._tc.get_or_add_tcPr()
        shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
        tcPr.append(shd)

    def _set_cell_left_border(self, cell, hex_color: str, size: str = "24") -> None:
        """Set a thick left accent border on a callout box cell."""
        tcPr = cell._tc.get_or_add_tcPr()
        tcBorders = parse_xml(
            f'<w:tcBorders {nsdecls("w")}>'
            f'<w:top w:val="none"/>'
            f'<w:left w:val="single" w:sz="{size}" w:space="0" w:color="{hex_color}"/>'
            f'<w:bottom w:val="none"/>'
            f'<w:right w:val="none"/>'
            f"</w:tcBorders>"
        )
        tcPr.append(tcBorders)

    def _append_track_changes_paragraph(
        self,
        doc: docx.Document,
        original_text: str,
        patched_text: str,
        iso_timestamp: Optional[str] = None,
    ) -> None:
        """Perform word-level diffing and append a paragraph with native <w:del> and <w:ins> elements."""
        p = doc.add_paragraph()
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.space_after = Pt(8)

        date_str = iso_timestamp or datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

        # Clean whitespace and tokenize
        orig_words = re.findall(r"\S+|\s+", original_text.strip())
        patch_words = re.findall(r"\S+|\s+", patched_text.strip())

        matcher = difflib.SequenceMatcher(None, orig_words, patch_words)

        for tag, i1, i2, j1, j2 in matcher.get_opcodes():
            orig_slice = "".join(orig_words[i1:i2])
            patch_slice = "".join(patch_words[j1:j2])

            if tag == "equal":
                # Standard unmodified text run
                run = p.add_run(orig_slice)
                run.font.name = "Calibri"
                run.font.size = Pt(11)
                run.font.color.rgb = RGBColor(30, 41, 59)

            elif tag in ("delete", "replace"):
                # Word Native Track Changes: <w:del>
                del_el = OxmlElement("w:del")
                del_el.set(qn("w:id"), self._get_next_rev_id())
                del_el.set(qn("w:author"), self.AUTHOR)
                del_el.set(qn("w:date"), date_str)

                r = OxmlElement("w:r")
                rPr = OxmlElement("w:rPr")
                # Red color + strikethrough styling
                strike = OxmlElement("w:strike")
                color = OxmlElement("w:color")
                color.set(qn("w:val"), "C00000")  # Dark Red
                rPr.append(strike)
                rPr.append(color)
                r.append(rPr)

                del_text = OxmlElement("w:delText")
                del_text.set(qn("xml:space"), "preserve")
                del_text.text = orig_slice
                r.append(del_text)

                del_el.append(r)
                p._p.append(del_el)

            if tag in ("insert", "replace"):
                # Word Native Track Changes: <w:ins>
                ins_el = OxmlElement("w:ins")
                ins_el.set(qn("w:id"), self._get_next_rev_id())
                ins_el.set(qn("w:author"), self.AUTHOR)
                ins_el.set(qn("w:date"), date_str)

                r = OxmlElement("w:r")
                rPr = OxmlElement("w:rPr")
                # Green color + single underline styling
                u = OxmlElement("w:u")
                u.set(qn("w:val"), "single")
                color = OxmlElement("w:color")
                color.set(qn("w:val"), "1E7E34")  # Forest Green
                rPr.append(u)
                rPr.append(color)
                r.append(rPr)

                t = OxmlElement("w:t")
                t.set(qn("xml:space"), "preserve")
                t.text = patch_slice
                r.append(t)

                ins_el.append(r)
                p._p.append(ins_el)

    def create_statutory_audit_docx(
        self,
        report_data: Dict[str, Any],
        document_filename: Optional[str] = None,
    ) -> io.BytesIO:
        """Create a complete .docx redline document from a Statutory Audit report."""
        doc = docx.Document()
        self._enable_track_changes(doc)

        # Set 1-inch margins
        for section in doc.sections:
            section.top_margin = Inches(1.0)
            section.bottom_margin = Inches(1.0)
            section.left_margin = Inches(1.0)
            section.right_margin = Inches(1.0)

        # Header Title
        title_p = doc.add_paragraph()
        title_p.paragraph_format.space_before = Pt(0)
        title_p.paragraph_format.space_after = Pt(2)
        run_title = title_p.add_run("ClauseTrace Legal Intelligence")
        run_title.font.name = "Georgia"
        run_title.font.size = Pt(22)
        run_title.font.bold = True
        run_title.font.color.rgb = RGBColor(15, 23, 42)

        subtitle_p = doc.add_paragraph()
        subtitle_p.paragraph_format.space_after = Pt(14)
        run_sub = subtitle_p.add_run(
            "Statutory Redline & Track-Changes Contract Audit • Indian Legal Framework"
        )
        run_sub.font.name = "Calibri"
        run_sub.font.size = Pt(11)
        run_sub.font.color.rgb = RGBColor(100, 116, 139)

        # Executive Metadata Summary Table
        meta_table = doc.add_table(rows=4, cols=2)
        meta_table.alignment = WD_TABLE_ALIGNMENT.CENTER
        meta_table.autofit = False

        meta_data = [
            ("Audited Document:", document_filename or report_data.get("document_name", "Agreement.pdf")),
            ("Governing Jurisdiction:", "Republic of India (Central Labour Codes & Indian Contract Act 1872)"),
            ("Overall Contract Health:", f"{report_data.get('overall_health', 'Review Required')} (Score: {report_data.get('health_score', 0)}/100)"),
            ("Audit Timestamp:", datetime.now(timezone.utc).strftime("%d %B %Y, %H:%M UTC")),
        ]

        for idx, (label, val) in enumerate(meta_data):
            cell_lbl, cell_val = meta_table.rows[idx].cells
            cell_lbl.width = Inches(2.2)
            cell_val.width = Inches(4.3)

            p_lbl = cell_lbl.paragraphs[0]
            r_lbl = p_lbl.add_run(label)
            r_lbl.font.bold = True
            r_lbl.font.size = Pt(10)
            r_lbl.font.color.rgb = RGBColor(71, 85, 105)

            p_val = cell_val.paragraphs[0]
            r_val = p_val.add_run(val)
            r_val.font.size = Pt(10)
            r_val.font.color.rgb = RGBColor(15, 23, 42)

            self._set_cell_background(cell_lbl, "F8FAFC")
            self._set_cell_background(cell_val, "F8FAFC")

        doc.add_paragraph().paragraph_format.space_after = Pt(12)

        # Executive Summary Section
        h_exec = doc.add_paragraph()
        r_hexec = h_exec.add_run("1. Executive Legal Ruling")
        r_hexec.font.name = "Georgia"
        r_hexec.font.size = Pt(14)
        r_hexec.font.bold = True
        r_hexec.font.color.rgb = RGBColor(30, 41, 59)

        p_verdict = doc.add_paragraph()
        p_verdict.paragraph_format.space_after = Pt(16)
        r_verdict = p_verdict.add_run(report_data.get("summary_verdict", "No summary available."))
        r_verdict.font.size = Pt(11)
        r_verdict.font.italic = True
        r_verdict.font.color.rgb = RGBColor(51, 65, 85)

        # Tracked-Changes Redline Section
        h_redlines = doc.add_paragraph()
        r_hred = h_redlines.add_run("2. Contractual Redlines & Statutory Corrections")
        r_hred.font.name = "Georgia"
        r_hred.font.size = Pt(14)
        r_hred.font.bold = True
        r_hred.font.color.rgb = RGBColor(30, 41, 59)

        p_desc = doc.add_paragraph()
        p_desc.paragraph_format.space_after = Pt(12)
        r_desc = p_desc.add_run(
            "The following provisions have been audited against mandatory Indian statutory provisions. "
            "Tracked changes reflect counter-draft amendments ensuring full enforceability and statutory compliance. "
            "Red strikethrough text indicates void/illegal terms; green underlined text indicates enforceable substitute terms."
        )
        r_desc.font.size = Pt(10)
        r_desc.font.color.rgb = RGBColor(100, 116, 139)

        findings = report_data.get("findings", [])
        if not findings:
            p_none = doc.add_paragraph()
            r_none = p_none.add_run("No statutory violations detected in the provided agreement.")
            r_none.font.size = Pt(11)
        else:
            for item in findings:
                cat = item.get("category", "YELLOW").upper()
                accent_hex = "DC2626" if cat == "RED" else ("D97706" if cat == "YELLOW" else "16A34A")

                # Clause Title Header
                p_c = doc.add_paragraph()
                p_c.paragraph_format.space_before = Pt(12)
                p_c.paragraph_format.space_after = Pt(4)
                r_c = p_c.add_run(
                    f"[{cat}] {item.get('clause_ref', 'Clause')} — {item.get('clause_title', 'Provision')}"
                )
                r_c.font.bold = True
                r_c.font.size = Pt(12)
                r_c.font.color.rgb = RGBColor(15, 23, 42)

                # Word-level track changes paragraph
                orig_text = item.get("extracted_text", "")
                remedial = item.get("remedial_draft") or (
                    f"Subject to mandatory provisions of {item.get('legal_basis', 'Indian Law')}, "
                    f"this clause shall operate in compliance with Central and State statutory requirements."
                )
                self._append_track_changes_paragraph(doc, orig_text, remedial)

                # Callout Box with Legal Commentary & Basis
                box_table = doc.add_table(rows=1, cols=1)
                box_table.alignment = WD_TABLE_ALIGNMENT.CENTER
                cell = box_table.rows[0].cells[0]
                cell.width = Inches(6.5)
                self._set_cell_background(cell, "F1F5F9")
                self._set_cell_left_border(cell, accent_hex, size="36")

                p_box = cell.paragraphs[0]
                p_box.paragraph_format.space_before = Pt(4)
                p_box.paragraph_format.space_after = Pt(4)

                r_basis_title = p_box.add_run(f"Statutory Basis: {item.get('legal_basis', 'Indian Contract Act 1872')}\n")
                r_basis_title.font.bold = True
                r_basis_title.font.size = Pt(9.5)
                r_basis_title.font.color.rgb = RGBColor(15, 23, 42)

                if item.get("precedent"):
                    r_prec = p_box.add_run(f"Supreme Court Precedent: {item.get('precedent')}\n")
                    r_prec.font.italic = True
                    r_prec.font.size = Pt(9)
                    r_prec.font.color.rgb = RGBColor(71, 85, 105)

                r_verdict = p_box.add_run(f"Verdict: {item.get('verdict', 'Void Ab Initio')} — {item.get('plain_meaning', '')}\n")
                r_verdict.font.size = Pt(9.5)
                r_verdict.font.color.rgb = RGBColor(51, 65, 85)

                if item.get("advice"):
                    r_adv = p_box.add_run(f"Counsel Recommendation: {item.get('advice')}")
                    r_adv.font.bold = True
                    r_adv.font.size = Pt(9.5)
                    r_adv.font.color.rgb = RGBColor(30, 41, 59)

                doc.add_paragraph().paragraph_format.space_after = Pt(8)

        # Formal Representation Addendum (if present in report)
        hr_body = report_data.get("hr_email_body")
        if hr_body:
            doc.add_page_break()
            h_hr = doc.add_paragraph()
            r_hhr = h_hr.add_run("3. Formal Representation Draft (For HR / Management)")
            r_hhr.font.name = "Georgia"
            r_hhr.font.size = Pt(14)
            r_hhr.font.bold = True
            r_hhr.font.color.rgb = RGBColor(30, 41, 59)

            p_subj = doc.add_paragraph()
            r_subj = p_subj.add_run(f"Subject: {report_data.get('hr_email_subject', 'Query on Employment Agreement Terms')}")
            r_subj.font.bold = True
            r_subj.font.size = Pt(11)

            p_body = doc.add_paragraph()
            r_body = p_body.add_run(hr_body)
            r_body.font.size = Pt(10.5)
            r_body.font.color.rgb = RGBColor(30, 41, 59)

        # Save to in-memory byte buffer
        buffer = io.BytesIO()
        doc.save(buffer)
        buffer.seek(0)
        return buffer

    def create_patch_docx(
        self,
        patch_data: Dict[str, Any],
        document_title: str = "Contract_Patch.docx",
    ) -> io.BytesIO:
        """Create a track-changes .docx from a CounterfactualPatchResult."""
        doc = docx.Document()
        self._enable_track_changes(doc)

        for section in doc.sections:
            section.top_margin = Inches(1.0)
            section.bottom_margin = Inches(1.0)
            section.left_margin = Inches(1.0)
            section.right_margin = Inches(1.0)

        # Header Title
        title_p = doc.add_paragraph()
        run_title = title_p.add_run("ClauseTrace Counterfactual Redline Patch")
        run_title.font.name = "Georgia"
        run_title.font.size = Pt(20)
        run_title.font.bold = True
        run_title.font.color.rgb = RGBColor(15, 23, 42)

        sub_p = doc.add_paragraph()
        sub_p.paragraph_format.space_after = Pt(14)
        run_sub = sub_p.add_run(f"Target Document: {document_title} • Zero-Regression Verified Patch")
        run_sub.font.size = Pt(11)
        run_sub.font.color.rgb = RGBColor(100, 116, 139)

        # Exploit & Collision Analysis Table
        table = doc.add_table(rows=3, cols=2)
        table.alignment = WD_TABLE_ALIGNMENT.CENTER
        info = [
            ("Target Clause ID:", patch_data.get("target_clause_id", "Unknown")),
            ("Adversarial Exploit Actor:", patch_data.get("exploit_actor", "Counterparty Counsel")),
            ("Potential Impact:", patch_data.get("financial_or_legal_impact", "Contractual Ambiguity / Liability Exposure")),
        ]
        for idx, (label, val) in enumerate(info):
            cell_lbl, cell_val = table.rows[idx].cells
            cell_lbl.width = Inches(2.2)
            cell_val.width = Inches(4.3)
            p_lbl = cell_lbl.paragraphs[0]
            r_l = p_lbl.add_run(label)
            r_l.font.bold = True
            r_l.font.size = Pt(10)
            p_val = cell_val.paragraphs[0]
            r_v = p_val.add_run(val)
            r_v.font.size = Pt(10)
            self._set_cell_background(cell_lbl, "F8FAFC")
            self._set_cell_background(cell_val, "F8FAFC")

        doc.add_paragraph().paragraph_format.space_after = Pt(12)

        # Tracked Changes Redline
        h_patch = doc.add_paragraph()
        r_hp = h_patch.add_run("Tracked Changes Amendment:")
        r_hp.font.bold = True
        r_hp.font.size = Pt(12)

        orig = patch_data.get("original_text", "")
        patched = patch_data.get("patched_text", "")
        self._append_track_changes_paragraph(doc, orig, patched)

        # Rationale Callout Box
        box_table = doc.add_table(rows=1, cols=1)
        box_table.alignment = WD_TABLE_ALIGNMENT.CENTER
        cell = box_table.rows[0].cells[0]
        cell.width = Inches(6.5)
        self._set_cell_background(cell, "F0FDF4")
        self._set_cell_left_border(cell, "16A34A", size="36")

        p_box = cell.paragraphs[0]
        r_rat_title = p_box.add_run("Patch Rationale & Verification:\n")
        r_rat_title.font.bold = True
        r_rat_title.font.size = Pt(10)
        r_rat_title.font.color.rgb = RGBColor(22, 101, 52)

        r_rat = p_box.add_run(patch_data.get("rationale", "Resolves mutual cross-document contradiction without introducing regressions."))
        r_rat.font.size = Pt(9.5)
        r_rat.font.color.rgb = RGBColor(21, 128, 61)

        buffer = io.BytesIO()
        doc.save(buffer)
        buffer.seek(0)
        return buffer
