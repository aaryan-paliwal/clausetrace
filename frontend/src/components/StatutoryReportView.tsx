import React, { useState } from 'react';
import { 
  Printer, 
  ArrowLeft, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  FileText, 
  ExternalLink, 
  Copy, 
  Share2, 
  Sparkles, 
  Scale, 
  Layers, 
  Check, 
  X,
  HelpCircle,
  Download
} from 'lucide-react';
import { AuditReport, FindingItem, api } from '../api/client';

interface StatutoryReportViewProps {
  report: AuditReport;
  onAuditAnother: () => void;
  onSwitchToWorkspace: () => void;
  onProceedToResolution?: () => void;
}

interface AutofillData {
  portalTitle: string;
  portalUrl: string;
  subject: string;
  dept: string;
  desc: string;
}

export const StatutoryReportView: React.FC<StatutoryReportViewProps> = ({
  report,
  onAuditAnother,
  onSwitchToWorkspace,
  onProceedToResolution,
}) => {
  // Modal states
  const [activeNoticeModal, setActiveNoticeModal] = useState<{ title: string; body: string } | null>(null);
  const [activeAutofillModal, setActiveAutofillModal] = useState<AutofillData | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`✓ ${label} copied to clipboard!`);
    });
  };

  const handleCopyEmail = () => {
    handleCopy(report.hr_email_body, 'HR Email');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const [isDownloadingDocx, setIsDownloadingDocx] = useState<boolean>(false);

  const handleDownloadDocx = async () => {
    setIsDownloadingDocx(true);
    try {
      await api.downloadAuditDocx(report);
      showToast('✓ Track-changes .docx downloaded successfully!');
    } catch (err: any) {
      showToast(`✗ Export failed: ${err.message || 'Error generating .docx'}`);
    } finally {
      setIsDownloadingDocx(false);
    }
  };

  const handlePrintLegalNotice = () => {
    if (!activeNoticeModal) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>${activeNoticeModal.title}</title>
          <style>
            body { font-family: 'Courier New', monospace; font-size: 13px; line-height: 1.6; padding: 40px; color: #111; }
            pre { white-space: pre-wrap; word-wrap: break-word; }
          </style>
        </head>
        <body>
          <pre>${activeNoticeModal.body}</pre>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  // Find Category RED, YELLOW, GREEN items from report
  const redFindings = report.findings.filter((f) => f.category === 'RED');
  const yellowFindings = report.findings.filter((f) => f.category === 'YELLOW');
  const greenFindings = report.findings.filter((f) => f.category === 'GREEN');

  // Helper to open autofill
  const openAutofillFor = (finding: FindingItem, defaultPortal: string) => {
    const isSamadhan = defaultPortal.includes('samadhan') || finding.legal_basis.includes('27');
    setActiveAutofillModal({
      portalTitle: isSamadhan
        ? 'Ministry of Labour SAMADHAN Portal Autofill'
        : 'CPGRAMS Central Public Grievance Portal Autofill',
      portalUrl: isSamadhan ? 'https://samadhan.labour.gov.in/' : 'https://pgportal.gov.in/',
      subject: `Formal Grievance: Unlawful ${finding.clause_title} under ${finding.legal_basis}`,
      dept: isSamadhan
        ? 'Ministry of Labour & Employment / Chief Labour Commissioner'
        : 'Department of Administrative Reforms & Public Grievances (DARPG)',
      desc: `DETAILS OF COMPLAINT:\n1. The employment agreement contains ${finding.clause_ref}: "${finding.extracted_text}".\n2. This covenant violates ${finding.legal_basis}.\n3. Under landmark Supreme Court precedent (${finding.precedent || 'Niranjan Shankar Golikari'}), negative covenants are strictly void.\n4. Relief sought: Declaration that the disputed provision is void ab initio without forfeiture of employment rights.`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8F7F4] text-espresso font-sans selection:bg-taupe/30">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-espresso text-cream px-5 py-3 rounded-2xl shadow-xl text-xs font-mono flex items-center gap-2 border border-stone-700 animate-slideUp">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between relative z-20">
        <div className="flex items-center gap-4">
          <button
            onClick={onAuditAnother}
            className="w-8 h-8 rounded-full border border-stone-200 bg-white flex items-center justify-center text-stone-600 hover:text-espresso hover:border-stone-400 transition-all shadow-sm cursor-pointer"
            title="Audit another document"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-stone-800 shadow-sm bg-[#0B0F17] flex items-center justify-center">
              <img src="/logo.png" alt="ClauseTrace Logo" className="w-full h-full object-cover" />
            </div>
            <div className="flex items-baseline">
              <span className="text-xl font-bold tracking-tight text-espresso font-sans">ClauseTrace</span>
              <span className="w-1.5 h-1.5 rounded-full bg-copper ml-0.5"></span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {onProceedToResolution && (
            <button
              onClick={onProceedToResolution}
              className="inline-flex items-center gap-1.5 bg-copper hover:bg-copper/90 text-cream text-xs font-mono font-medium px-4 py-2 rounded-full shadow-sm transition-all cursor-pointer"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Grievances &amp; Notices</span>
            </button>
          )}

          <button
            onClick={handleDownloadDocx}
            disabled={isDownloadingDocx}
            className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-stone-400 text-cream text-xs font-mono font-medium px-4 py-2 rounded-full shadow-sm transition-all cursor-pointer"
            title="Download authentic Microsoft Word (.docx) with embedded track changes"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isDownloadingDocx ? 'Exporting .docx...' : 'Track-Changes .docx'}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 bg-espresso hover:bg-roast text-cream text-xs font-mono font-medium px-4 py-2 rounded-full shadow-sm transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>

          <button
            onClick={handleDownloadDocx}
            disabled={isDownloadingDocx}
            className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs font-mono font-medium px-4 py-2 rounded-full shadow-sm transition-all cursor-pointer"
            title="Download authentic Microsoft Word (.docx) with embedded track changes"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isDownloadingDocx ? 'Generating .docx...' : 'Track-Changes .docx'}</span>
          </button>

          <button
            onClick={onSwitchToWorkspace}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-stone-600 hover:text-espresso px-3.5 py-2 rounded-full bg-white border border-stone-200 hover:border-stone-400 transition-all shadow-sm cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-copper" />
            <span>Courtroom &amp; Graph</span>
          </button>
        </div>
      </header>

      {/* Main Verdict Viewport */}
      <main className="w-full max-w-6xl mx-auto px-6 pt-2 pb-16 flex-1 space-y-8">
        
        {/* Executive Summary Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-stone-100">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-mono font-semibold mb-3">
                <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
                <span>{report.overall_health}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif text-espresso tracking-tight font-normal leading-tight">
                {report.summary_verdict}
              </h1>
              <div className="mt-2 text-xs font-mono text-stone-500">
                Document: <strong className="text-espresso font-semibold">{report.document_name}</strong>
              </div>
            </div>

            {/* Health Score Pill */}
            <div className="shrink-0 flex items-center gap-4 p-4 rounded-2xl bg-cream border border-stone-200">
              <div className="text-right">
                <div className="text-[11px] font-mono text-stone-400 uppercase tracking-wider">Statutory Health</div>
                <div className="text-xs font-bold text-red-700">High Legal Risk</div>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-red-100 border border-red-200 text-red-800 flex items-center justify-center font-mono font-bold text-2xl shadow-inner">
                {report.health_score}
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-stone-500">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Grounded in Indian Contract Act 1872 &amp; Central Labour Codes 2026</span>
            </div>
            <div>
              <span>{report.findings.length} contractual covenants verified</span>
            </div>
          </div>
        </div>

        {/* 🔴 RED CARD: UNCONSTITUTIONAL NON-COMPETE */}
        {redFindings.map((finding, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl border-2 border-red-200/90 p-6 sm:p-8 shadow-box relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full pointer-events-none -mr-8 -mt-8"></div>
            
            <div className="flex items-center justify-between pb-4 border-b border-red-100 mb-6">
              <div className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full bg-red-500 animate-pulse"></span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-red-700">
                  CATEGORY RED • VOID AB INITIO
                </span>
              </div>
              <span className="text-xs font-mono text-stone-400 font-semibold">{finding.clause_ref}</span>
            </div>

            <div className="space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-espresso font-sans">
                  {finding.clause_title}
                </h2>
                <div className="mt-2 p-3 rounded-xl bg-red-50/70 border border-red-200/80 font-mono text-xs text-red-950 italic">
                  "{finding.extracted_text}"
                </div>
              </div>

              {/* Plain English Translation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-cream/70 border border-stone-200/80 space-y-1">
                  <div className="text-xs font-mono text-stone-400 font-bold uppercase">Plain English Translation</div>
                  <p className="text-xs text-stone-700 leading-relaxed font-normal">
                    {finding.plain_meaning}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-cream/70 border border-stone-200/80 space-y-1">
                  <div className="text-xs font-mono text-stone-400 font-bold uppercase">Legal Reality &amp; Precedent</div>
                  <p className="text-xs text-stone-700 leading-relaxed font-normal">
                    <strong className="text-espresso font-semibold">{finding.legal_basis}</strong>
                    {finding.precedent && ` • Precedent: ${finding.precedent}`}
                  </p>
                </div>
              </div>

              {/* Practical Advice */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-950 space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-amber-900">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>Practical Guidance for Candidate:</span>
                </div>
                <p className="leading-relaxed">
                  {finding.advice}
                </p>
              </div>

              {/* Suggested Counter-Draft */}
              {finding.remedial_draft && (
                <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-stone-200 space-y-1.5">
                  <div className="text-xs font-mono text-stone-400 font-bold uppercase flex items-center justify-between">
                    <span>Suggested Counter-Draft Wording</span>
                    <button
                      onClick={() => handleCopy(finding.remedial_draft || '', 'Counter-draft')}
                      className="text-copper hover:text-roast text-[11px] font-mono underline cursor-pointer"
                    >
                      Copy Draft
                    </button>
                  </div>
                  <p className="text-xs text-stone-800 font-mono italic">
                    "{finding.remedial_draft}"
                  </p>
                </div>
              )}

              {/* Action Escalations */}
              <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => openAutofillFor(finding, 'samadhan')}
                  className="w-full sm:flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-cream bg-red-700 hover:bg-red-800 px-4 py-3 rounded-full transition-all shadow-sm cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>File Online Grievance via SAMADHAN Portal</span>
                </button>

                {finding.escalation && (
                  <button
                    onClick={() =>
                      setActiveNoticeModal({
                        title: finding.escalation?.document_title || 'Formal Representation',
                        body: finding.escalation?.document_body || '',
                      })
                    }
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-espresso bg-cream hover:bg-stone-200/80 border border-stone-300 px-5 py-3 rounded-full transition-all cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-copper" />
                    <span>View Ready-to-Print Legal Notice Draft</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* 🟡 YELLOW CARD: UNREASONABLE PENALTY BOND */}
        {yellowFindings.map((finding, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl border-2 border-amber-200/90 p-6 sm:p-8 shadow-card relative overflow-hidden"
          >
            <div className="flex items-center justify-between pb-4 border-b border-amber-100 mb-6">
              <div className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full bg-amber-500 animate-pulse"></span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-700">
                  CATEGORY YELLOW • UNENFORCEABLE ARBITRARY PENALTY
                </span>
              </div>
              <span className="text-xs font-mono text-stone-400 font-semibold">{finding.clause_ref}</span>
            </div>

            <div className="space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-espresso font-sans">
                  {finding.clause_title}
                </h2>
                <div className="mt-2 p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 font-mono text-xs text-amber-950 italic">
                  "{finding.extracted_text}"
                </div>
              </div>

              {/* Plain English Translation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-cream/70 border border-stone-200/80 space-y-1">
                  <div className="text-xs font-mono text-stone-400 font-bold uppercase">Plain English Translation</div>
                  <p className="text-xs text-stone-700 leading-relaxed font-normal">
                    {finding.plain_meaning}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-cream/70 border border-stone-200/80 space-y-1">
                  <div className="text-xs font-mono text-stone-400 font-bold uppercase">Legal Basis &amp; Precedent</div>
                  <p className="text-xs text-stone-700 leading-relaxed font-normal">
                    <strong className="text-espresso font-semibold">{finding.legal_basis}</strong>
                    {finding.precedent && ` • Precedent: ${finding.precedent}`}
                  </p>
                </div>
              </div>

              {/* Advice */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-950 space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-amber-900">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>Enforceability Benchmark:</span>
                </div>
                <p className="leading-relaxed">
                  {finding.advice}
                </p>
              </div>

              {/* Counter-Draft */}
              {finding.remedial_draft && (
                <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-stone-200 space-y-1.5">
                  <div className="text-xs font-mono text-stone-400 font-bold uppercase flex items-center justify-between">
                    <span>Recommended Fair Counter-Draft</span>
                    <button
                      onClick={() => handleCopy(finding.remedial_draft || '', 'Counter-draft')}
                      className="text-copper hover:text-roast text-[11px] font-mono underline cursor-pointer"
                    >
                      Copy Draft
                    </button>
                  </div>
                  <p className="text-xs text-stone-800 font-mono italic">
                    "{finding.remedial_draft}"
                  </p>
                </div>
              )}

              {/* Action Escalations */}
              <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => openAutofillFor(finding, 'cpgrams')}
                  className="w-full sm:flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-cream bg-amber-700 hover:bg-amber-800 px-4 py-3 rounded-full transition-all shadow-sm cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Lodge Redressal on CPGRAMS Portal</span>
                </button>

                {finding.escalation && (
                  <button
                    onClick={() =>
                      setActiveNoticeModal({
                        title: finding.escalation?.document_title || 'Disputed Penalty Notice',
                        body: finding.escalation?.document_body || '',
                      })
                    }
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-espresso bg-cream hover:bg-stone-200/80 border border-stone-300 px-5 py-3 rounded-full transition-all cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-copper" />
                    <span>View Formal Dispute Notice Draft</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* 🟢 GREEN CARD: STATUTORY SOUND PROVISIONS */}
        {greenFindings.map((finding, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl border border-emerald-200 p-6 sm:p-8 shadow-card"
          >
            <div className="flex items-center justify-between pb-4 border-b border-emerald-100 mb-4">
              <div className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-500"></span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700">
                  CATEGORY GREEN • STATUTARILY SOUND &amp; COMPLIANT
                </span>
              </div>
              <span className="text-xs font-mono text-stone-400 font-semibold">{finding.clause_ref}</span>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl font-bold text-espresso font-sans">
                {finding.clause_title}
              </h2>
              <p className="mt-2 text-xs text-stone-600 leading-relaxed font-normal">
                {finding.plain_meaning}
              </p>
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-mono">
                <Check className="w-3 h-3 text-emerald-600" />
                <span>{finding.legal_basis}</span>
              </div>
            </div>
          </div>
        ))}

        {/* HR Email Card */}
        <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100 mb-4">
            <div>
              <div className="text-xs font-mono text-copper font-semibold uppercase tracking-wider">
                Polite Resolution Script
              </div>
              <h2 className="text-xl font-bold text-espresso font-sans">
                Ready-to-Send Constructive Email to HR
              </h2>
            </div>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 bg-espresso hover:bg-roast text-cream text-xs font-mono font-medium px-5 py-2.5 rounded-full shadow-sm transition-all cursor-pointer"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedEmail ? 'Copied to Clipboard!' : 'Copy Email'}</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-stone-200 font-mono text-xs text-stone-800 leading-relaxed whitespace-pre-wrap">
            {report.hr_email_body}
          </div>
        </div>

      </main>

      {/* ================= MODAL 1: GOVERNMENT PORTAL AUTOFILL ASSISTANT ================= */}
      {activeAutofillModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="w-full max-w-xl bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-2xl relative animate-scaleUp">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-5">
              <div className="flex items-center gap-2.5">
                <Scale className="w-5 h-5 text-copper" />
                <h3 className="font-bold text-espresso text-base font-sans">
                  {activeAutofillModal.portalTitle}
                </h3>
              </div>
              <button
                onClick={() => setActiveAutofillModal(null)}
                className="w-8 h-8 rounded-full hover:bg-stone-100 text-stone-400 hover:text-espresso flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-stone-500 mb-1">
                  <span>Complaint Subject Line</span>
                  <button
                    onClick={() => handleCopy(activeAutofillModal.subject, 'Subject')}
                    className="text-copper hover:text-roast underline cursor-pointer"
                  >
                    Copy
                  </button>
                </div>
                <input
                  type="text"
                  readOnly
                  value={activeAutofillModal.subject}
                  className="w-full bg-[#FAF9F6] border border-stone-300 rounded-xl px-3 py-2 text-xs font-mono text-espresso"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-mono text-stone-500 mb-1">
                  <span>Target Authority / Ministry</span>
                  <button
                    onClick={() => handleCopy(activeAutofillModal.dept, 'Department')}
                    className="text-copper hover:text-roast underline cursor-pointer"
                  >
                    Copy
                  </button>
                </div>
                <input
                  type="text"
                  readOnly
                  value={activeAutofillModal.dept}
                  className="w-full bg-[#FAF9F6] border border-stone-300 rounded-xl px-3 py-2 text-xs font-mono text-espresso"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-mono text-stone-500 mb-1">
                  <span>Factual Statement of Grievance</span>
                  <button
                    onClick={() => handleCopy(activeAutofillModal.desc, 'Grievance description')}
                    className="text-copper hover:text-roast underline cursor-pointer"
                  >
                    Copy
                  </button>
                </div>
                <textarea
                  readOnly
                  rows={6}
                  value={activeAutofillModal.desc}
                  className="w-full bg-[#FAF9F6] border border-stone-300 rounded-xl p-3 text-xs font-mono text-espresso whitespace-pre-wrap leading-relaxed"
                />
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={() =>
                  handleCopy(
                    `SUBJECT:\n${activeAutofillModal.subject}\n\nDEPARTMENT:\n${activeAutofillModal.dept}\n\n${activeAutofillModal.desc}`,
                    'Complete grievance'
                  )
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-stone-300 text-xs font-mono text-espresso hover:bg-stone-50 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy All Fields</span>
              </button>

              <a
                href={activeAutofillModal.portalUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-espresso hover:bg-roast text-cream text-xs font-mono font-medium shadow-sm transition-all"
              >
                <span>Open Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL 2: READY-TO-PRINT FORMAL LEGAL NOTICE ================= */}
      {activeNoticeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="w-full max-w-2xl bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-2xl relative animate-scaleUp max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-4 shrink-0">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-copper" />
                <h3 className="font-bold text-espresso text-base font-sans">
                  {activeNoticeModal.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveNoticeModal(null)}
                className="w-8 h-8 rounded-full hover:bg-stone-100 text-stone-400 hover:text-espresso flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 rounded-2xl bg-[#FAF9F6] border border-stone-200 font-mono text-xs text-stone-900 leading-relaxed whitespace-pre-wrap">
              {activeNoticeModal.body}
            </div>

            <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between gap-3 shrink-0">
              <button
                onClick={() => handleCopy(activeNoticeModal.body, 'Legal Notice Draft')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-stone-300 text-xs font-mono text-espresso hover:bg-stone-50 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Draft Text</span>
              </button>

              <button
                onClick={handlePrintLegalNotice}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-espresso hover:bg-roast text-cream text-xs font-mono font-medium shadow-sm transition-all cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Notice</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="w-full border-t border-stone-200/80 bg-white/50 backdrop-blur-sm py-4 px-6 text-xs text-stone-500 text-center relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>ClauseTrace Statutory Intelligence Subsystem Active</span>
          </div>
          <div>
            <span>Official advisory benchmark tool. Grounded in authoritative Indian High Court and Supreme Court law.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

