import React, { useState } from 'react';
import { 
  Landmark, 
  Scale, 
  Mail, 
  Building, 
  Copy, 
  ExternalLink, 
  Printer, 
  ArrowLeft, 
  Check, 
  AlertCircle,
  FileText
} from 'lucide-react';
import { AuditReport } from '../api/client';

interface StatutoryResolutionViewProps {
  report?: AuditReport | null;
  onBackToReport: () => void;
  onOpenVoiceStudio?: () => void;
}

type TabKey = 'samadhan' | 'notice' | 'hr' | 'cpgrams';

export const StatutoryResolutionView: React.FC<StatutoryResolutionViewProps> = ({
  report,
  onBackToReport,
  onOpenVoiceStudio,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('samadhan');
  const [copied, setCopied] = useState<boolean>(false);

  const docTitle = report?.document_name || "Offer_Letter_Service_Bond.pdf";

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 flex-1 text-espresso">
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-parchment/80 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-copper font-bold">Actionable Dispute Resolution</span>
            <span className="text-taupe">•</span>
            <span className="text-[11px] font-mono text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300 font-semibold">
              Step 5: Resolution Dispatcher
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-espresso tracking-tight font-semibold">
            Statutory Grievance & Legal Notice Dispatcher
          </h1>
          <p className="text-xs sm:text-sm text-chestnut mt-1 max-w-2xl leading-relaxed">
            Select a formal draft below. All documents are auto-filled with your verified facts and cited against <strong className="text-espresso">Section 27 & 74 ICA</strong> and <strong className="text-espresso">Bharatiya Nyaya Sanhita 2023</strong>.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onBackToReport}
            className="px-3.5 py-2 rounded-xl border border-parchment bg-surface hover:bg-cream text-chestnut hover:text-espresso text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Audit Report</span>
          </button>
          {onOpenVoiceStudio && (
            <button
              onClick={onOpenVoiceStudio}
              className="px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
            >
              <span>Voice Advocate Studio</span>
            </button>
          )}
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-espresso hover:bg-roast text-cream text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm hover:scale-105"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Formal Dossier</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Dispatcher Grid */}
      <div className="grid grid-cols-12 gap-8 items-start">
        {/* Left Column: 4 Document Selectors */}
        <div className="col-span-12 lg:col-span-4 space-y-3">
          <span className="text-[11px] font-mono uppercase text-copper tracking-wider block font-bold mb-1">
            Select Dispute Instrument:
          </span>

          {/* TAB 1: SAMADHAN */}
          <div
            onClick={() => setActiveTab('samadhan')}
            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3.5 ${
              activeTab === 'samadhan'
                ? 'border-espresso bg-surface shadow-card'
                : 'border-parchment bg-surface hover:border-copper shadow-sm'
            }`}
          >
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-espresso block">1. SAMADHAN Conciliation Petition</span>
              <span className="text-[10px] font-mono text-copper bg-parchment/60 px-1.5 py-0.5 rounded font-semibold inline-block mt-1">
                Ministry of Labour (Sec 2A)
              </span>
              <p className="text-[11px] text-chestnut mt-1">
                Official industrial dispute petition for bond harassment & withheld certificates.
              </p>
            </div>
          </div>

          {/* TAB 2: ADVOCATE REPLY NOTICE */}
          <div
            onClick={() => setActiveTab('notice')}
            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3.5 ${
              activeTab === 'notice'
                ? 'border-espresso bg-surface shadow-card'
                : 'border-parchment bg-surface hover:border-copper shadow-sm'
            }`}
          >
            <div className="w-9 h-9 rounded-xl bg-red-100 text-red-900 flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-espresso block">2. Reply to Employer Demand Notice</span>
              <span className="text-[10px] font-mono text-red-800 bg-red-50 px-1.5 py-0.5 rounded font-semibold inline-block mt-1">
                Advocate Legal Reply
              </span>
              <p className="text-[11px] text-chestnut mt-1">
                Formal legal defense citing Maula Bux v. UOI to drop penalty demands.
              </p>
            </div>
          </div>

          {/* TAB 3: DIPLOMATIC HR EMAIL */}
          <div
            onClick={() => setActiveTab('hr')}
            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3.5 ${
              activeTab === 'hr'
                ? 'border-espresso bg-surface shadow-card'
                : 'border-parchment bg-surface hover:border-copper shadow-sm'
            }`}
          >
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-espresso block">3. Diplomatic HR Negotiation Email</span>
              <span className="text-[10px] font-mono text-blue-800 bg-blue-50 px-1.5 py-0.5 rounded font-semibold inline-block mt-1">
                Pre-Signing / Counter-Draft
              </span>
              <p className="text-[11px] text-chestnut mt-1">
                Polite, constructive counter-proposal capping training reimbursements.
              </p>
            </div>
          </div>

          {/* TAB 4: CPGRAMS GRIEVANCE */}
          <div
            onClick={() => setActiveTab('cpgrams')}
            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-3.5 ${
              activeTab === 'cpgrams'
                ? 'border-espresso bg-surface shadow-card'
                : 'border-parchment bg-surface hover:border-copper shadow-sm'
            }`}
          >
            <div className="w-9 h-9 rounded-xl bg-stone-200 text-stone-800 flex items-center justify-center shrink-0">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-espresso block">4. CPGRAMS Central Public Grievance</span>
              <span className="text-[10px] font-mono text-stone-800 bg-stone-100 px-1.5 py-0.5 rounded font-semibold inline-block mt-1">
                Govt. of India PMO Portal
              </span>
              <p className="text-[11px] text-chestnut mt-1">
                Administrative complaint for degree retention and regulatory breaches.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-[11px] text-amber-900 leading-relaxed">
            <span className="font-bold flex items-center gap-1.5 mb-1">
              <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
              Statutory Advisory
            </span>
            All drafts are calibrated against established judicial rulings of the Supreme Court of India. Modify specific dates and company addresses before submission.
          </div>
        </div>

        {/* Right Column: Authentic Legal Paper Preview */}
        <div className="col-span-12 lg:col-span-8">
          <div className="flex items-center justify-between pb-3 mb-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-mono text-espresso font-bold">
                {activeTab === 'samadhan' && 'Official SAMADHAN Legal Petition Form'}
                {activeTab === 'notice' && 'Formal Advocate Legal Reply Notice'}
                {activeTab === 'hr' && 'Polite HR Negotiation Counter-Draft'}
                {activeTab === 'cpgrams' && 'Central PMO CPGRAMS Grievance Petition'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const el = document.getElementById(`doc-content-${activeTab}`);
                  if (el) handleCopyText(el.innerText);
                }}
                className="px-3.5 py-1.5 rounded-xl border border-parchment bg-surface hover:bg-cream text-espresso text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Document Text'}</span>
              </button>

              <a
                href={
                  activeTab === 'samadhan'
                    ? 'https://samadhan.labour.gov.in'
                    : activeTab === 'cpgrams'
                    ? 'https://pgportal.gov.in'
                    : 'mailto:hr@company.com'
                }
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-xl bg-copper hover:bg-copper/90 text-cream text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
              >
                <span>Launch Official Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Legal Bond Paper Container */}
          <div className="bg-[#FFFEFC] border border-parchment rounded-3xl p-8 sm:p-10 text-xs sm:text-sm text-espresso font-serif leading-relaxed shadow-card">
            {/* TAB 1: SAMADHAN PETITION */}
            {activeTab === 'samadhan' && (
              <div id="doc-content-samadhan" className="space-y-4">
                <div className="text-center pb-5 border-b border-parchment font-sans">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-copper font-bold block">
                    Ministry of Labour & Employment — Government of India
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-espresso mt-1 font-serif">
                    BEFORE THE REGIONAL CONCILIATION OFFICER / LABOUR COMMISSIONER
                  </h2>
                  <p className="text-[11px] text-chestnut mt-0.5 font-mono">
                    (Conciliation Petition under Section 2A of the Industrial Disputes Act, 1947 & Central Labour Codes 2026)
                  </p>
                </div>

                <div className="my-4 space-y-1.5 font-sans text-xs bg-cream/50 p-4 rounded-2xl border border-parchment">
                  <div><strong>APPLICANT / WORKMAN:</strong> Employee / Candidate</div>
                  <div><strong>RESPONDENT MANAGEMENT:</strong> Employer Corporation / Management</div>
                  <div><strong>SUBJECT MATTER:</strong> Coercive Enforcement of Void Service Bond Penalty (INR 2,50,000) & Withholding of Relieving Letter</div>
                </div>

                <div className="space-y-3.5 text-justify">
                  <p><strong>MOST RESPECTFULLY SHOWETH:</strong></p>
                  <p>
                    1. That the Applicant was engaged as an employee with the Respondent organization and completed all assigned project handovers in good faith.
                  </p>
                  <p>
                    2. That the Respondent has issued a coercive recovery notice demanding an extortionate exit penalty citing Service Agreement bond clauses for not completing mandatory tenure.
                  </p>
                  <p>
                    3. That under <strong>Section 74 of the Indian Contract Act, 1872</strong> and settled decisions of the Hon'ble Supreme Court in <em>Fateh Chand v. Balkishan Das (AIR 1963 SC 1405)</em> and <em>Maula Bux v. Union of India (1969 2 SCC 554)</em>, an employer cannot forfeit an unliquidated penalty without strict judicial proof of actual customized expenditure incurred specifically on the employee.
                  </p>
                  <p>
                    4. That the Respondent did not impart any specialized third-party external certifications and only provided routine internal onboarding. Demanding exit penalties constitutes bonded labour conditions contrary to <strong>Article 23 of the Constitution of India</strong>.
                  </p>
                  <p>
                    5. That withholding the Applicant's Experience Certificate and Relieving Letter violates Section 2A of the Industrial Disputes Act and constitutes unlawful coercion.
                  </p>
                </div>

                <div className="pt-3 border-t border-parchment font-sans text-xs bg-cream/70 p-4 rounded-2xl">
                  <strong className="font-mono text-copper uppercase text-[11px] block mb-1">PRAYER:</strong>
                  The Applicant respectfully prays that the Ld. Conciliation Officer be pleased to:
                  <ol className="list-decimal pl-5 mt-1 space-y-1">
                    <li>Direct the Respondent to unconditionally release the Applicant's Relieving Letter and Experience Certificate.</li>
                    <li>Restrain the Respondent from enforcing the unlawful penalty bond contrary to Section 74 ICA.</li>
                    <li>Direct immediate settlement of unpaid salary and full-and-final settlement.</li>
                  </ol>
                </div>
              </div>
            )}

            {/* TAB 2: ADVOCATE REPLY NOTICE */}
            {activeTab === 'notice' && (
              <div id="doc-content-notice" className="space-y-4">
                <div className="text-center pb-4 border-b border-parchment font-sans">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-red-900 font-bold block">
                    LEGAL NOTICE IN REPLY TO UNLAWFUL PENALTY DEMAND
                  </span>
                  <p className="text-[11px] text-chestnut mt-0.5 font-mono">
                    (Dispatched via Registered A.D. & Electronic Mail)
                  </p>
                </div>

                <div className="space-y-2 text-xs font-sans bg-cream/50 p-4 rounded-2xl border border-parchment">
                  <div><strong>TO:</strong> The Board of Directors / Head of Legal & HR</div>
                  <div><strong>DATE:</strong> {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</div>
                  <div><strong>RE:</strong> Reply to Demand Notice concerning Alleged Service Agreement / Employment Bond</div>
                </div>

                <div className="space-y-3.5 text-justify">
                  <p>Sir/Madam,</p>
                  <p>
                    Under instructions from our client, we place on record that your demand notice seeking recovery of training bond sums is completely devoid of statutory merits and contrary to Indian Law.
                  </p>
                  <p>
                    Be pleased to note that under <strong>Section 27 of the Indian Contract Act, 1872</strong>, every agreement in restraint of lawful profession or trade is <strong>VOID AB INITIO</strong>. The Supreme Court in <em>Superintendence Company of India v. Krishan Murgai (1980 AIR 1717)</em> has held that post-service restrictive covenants cannot be enforced.
                  </p>
                  <p>
                    Furthermore, your stipulation of fixed liquidated damages without proof of actual pecuniary expenditure violates <strong>Section 74 of the Indian Contract Act</strong>. In <em>Maula Bux v. Union of India</em>, the Supreme Court unequivocally ruled that penalty amounts named in contracts are subject to reasonable compensation only upon strict proof of actual loss.
                  </p>
                  <p>
                    You are hereby called upon to withdraw the said demand notice within <strong>seven (7) days</strong> and release all service certificates, failing which our client shall initiate conciliation proceedings under the Industrial Disputes Act and seek damages before the appropriate forum at your sole risk and costs.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 3: DIPLOMATIC HR EMAIL */}
            {activeTab === 'hr' && (
              <div id="doc-content-hr" className="space-y-4 font-sans text-xs sm:text-sm">
                <div className="bg-cream/60 p-4 rounded-2xl border border-parchment space-y-1.5 text-xs">
                  <div><strong>Subject:</strong> Query & Constructive Clarification regarding Employment Terms ({docTitle})</div>
                  <div><strong>To:</strong> Human Resources & Talent Acquisition Team</div>
                </div>

                <div className="space-y-3 text-espresso font-sans text-xs sm:text-sm leading-relaxed p-2">
                  <p>Dear HR Team,</p>
                  <p>
                    Thank you for the opportunity to join the team. I am excited about the role and the contributions I can make.
                  </p>
                  <p>
                    Upon reviewing the agreement draft, I noticed Clause regarding mandatory service bond commitments and post-employment restrictions. To align our agreement with standard statutory benchmarks under <strong>Section 27 & 74 of the Indian Contract Act</strong>, I would appreciate discussing a mutually agreeable modification:
                  </p>
                  <div className="bg-surface p-4 rounded-xl border border-parchment space-y-1.5 text-xs">
                    <div><strong>1. Training Bond:</strong> Pro-rate any verified external course expenses over the tenure rather than a fixed penalty, limited to actual third-party receipts.</div>
                    <div><strong>2. Post-Employment Non-Compete:</strong> Replace the post-employment non-compete with standard non-disclosure of proprietary trade secrets during and after employment, consistent with Indian law.</div>
                  </div>
                  <p>
                    I value this partnership and look forward to finalizing terms so we can proceed smoothly.
                  </p>
                  <p>Warm regards,<br />Candidate</p>
                </div>
              </div>
            )}

            {/* TAB 4: CPGRAMS GRIEVANCE */}
            {activeTab === 'cpgrams' && (
              <div id="doc-content-cpgrams" className="space-y-4">
                <div className="text-center pb-4 border-b border-parchment font-sans">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-stone-800 font-bold block">
                    CENTRAL PUBLIC GRIEVANCE REDRESS AND MONITORING SYSTEM (CPGRAMS)
                  </span>
                  <p className="text-[11px] text-chestnut mt-0.5 font-mono">
                    Department of Administrative Reforms and Public Grievances — Government of India
                  </p>
                </div>

                <div className="space-y-2 text-xs font-sans bg-cream/50 p-4 rounded-2xl border border-parchment">
                  <div><strong>MINISTRY / DEPARTMENT:</strong> Ministry of Labour and Employment / Chief Labour Commissioner (Central)</div>
                  <div><strong>GRIEVANCE CATEGORY:</strong> Withholding of Education Marksheets / Coercive Service Bond Execution</div>
                </div>

                <div className="space-y-3.5 text-justify text-xs sm:text-sm">
                  <p>
                    <strong>GRIEVANCE DESCRIPTION:</strong>
                  </p>
                  <p>
                    The Complainant submits that private corporate entities are unlawfully holding original educational marksheets/degree certificates and demanding ransom sums under the guise of 'training bonds' upon resignation.
                  </p>
                  <p>
                    Under guidelines of the Ministry of Human Resource Development (UGC Notification No. F. 1-3/2007) and Section 316 of the Bharatiya Nyaya Sanhita, 2023 (Criminal Breach of Trust), retaining original documents of a citizen without statutory authority is illegal and cognizable.
                  </p>
                  <p>
                    The Complainant requests urgent administrative intervention and notice to the concerned employer to return withheld documents and comply with fair labour practices.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
