import React, { useState } from 'react';
import { 
  FileText, 
  CheckSquare, 
  Square, 
  ArrowRight, 
  ArrowLeft, 
  ShieldAlert, 
  AlertTriangle, 
  Clock, 
  Cpu, 
  CheckCircle2,
  Scale
} from 'lucide-react';

interface StatutoryTriageViewProps {
  documentName: string;
  onProceedToScanner: (focusAreas: string[], jurisdiction: string) => void;
  onBack: () => void;
}

export const StatutoryTriageView: React.FC<StatutoryTriageViewProps> = ({
  documentName,
  onProceedToScanner,
  onBack,
}) => {
  const [selectedFocus, setSelectedFocus] = useState<Record<string, boolean>>({
    non_compete: true,
    bonds: true,
    hours: true,
    ip: true,
  });
  const [jurisdiction, setJurisdiction] = useState<string>('central_karnataka');

  const focusKeys = Object.keys(selectedFocus);
  const activeCount = focusKeys.filter((k) => selectedFocus[k]).length;
  const allSelected = activeCount === focusKeys.length;

  const toggleSelectAll = () => {
    const nextVal = !allSelected;
    const nextState: Record<string, boolean> = {};
    focusKeys.forEach((k) => {
      nextState[k] = nextVal;
    });
    setSelectedFocus(nextState);
  };

  const toggleFocus = (key: string) => {
    setSelectedFocus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleProceed = () => {
    const active = focusKeys.filter((k) => selectedFocus[k]);
    if (active.length === 0) return;
    onProceedToScanner(active, jurisdiction);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8F7F4] text-espresso font-sans selection:bg-taupe/30">
      {/* Top Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-20">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-8 h-8 rounded-full border border-stone-200 bg-white flex items-center justify-center text-stone-600 hover:text-espresso hover:border-stone-400 transition-all shadow-sm cursor-pointer"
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

        {/* Step Indicator */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-xs font-mono text-stone-600 shadow-sm">
          <span className="text-copper font-bold">Step 2 of 3</span>
          <span className="text-stone-300">•</span>
          <span>Audit Triage &amp; Focus</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-7xl mx-auto px-6 pt-2 pb-16 flex-1">
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-serif text-espresso tracking-tight font-normal">
            Review Parsed Contract &amp; Focus Areas
          </h1>
          <p className="text-sm text-stone-600 mt-1 max-w-2xl">
            ClauseTrace extracted all covenants from your document. Confirm your audit focus below to tune high-priority statutory cross-checks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Document Identity & Extracted Clause Map */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-stone-200/90 shadow-card">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <div className="w-8 h-8 rounded-lg bg-cream border border-stone-200 flex items-center justify-center text-copper shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <div className="text-xs font-mono font-medium text-stone-400">Target Agreement</div>
                  <div className="text-sm font-bold text-espresso truncate">{documentName}</div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-mono font-semibold">
                Parsed
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <div className="text-xs font-mono text-stone-500 uppercase tracking-wider">
                Extracted Clause Preview Map
              </div>

              {/* Clause preview items */}
              <div className="p-3 rounded-xl bg-cream/70 border border-stone-200/80 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-espresso">
                  <span>Clause 8.2 — Restraint of Trade</span>
                  <span className="text-[10px] font-mono text-red-600 font-semibold bg-red-50 px-1.5 py-0.5 rounded">High Risk</span>
                </div>
                <p className="text-[11px] text-stone-600 line-clamp-2 italic font-mono">
                  "Employee covenants not to engage in competing business in India for 24 months post exit..."
                </p>
              </div>

              <div className="p-3 rounded-xl bg-cream/70 border border-stone-200/80 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-espresso">
                  <span>Clause 12.4 — Training &amp; Service Bond</span>
                  <span className="text-[10px] font-mono text-amber-600 font-semibold bg-amber-50 px-1.5 py-0.5 rounded">Penalty Check</span>
                </div>
                <p className="text-[11px] text-stone-600 line-clamp-2 italic font-mono">
                  "Liquidated damages of INR 3,00,000 payable upon exit before 36 months without proof of actual costs..."
                </p>
              </div>

              <div className="p-3 rounded-xl bg-cream/70 border border-stone-200/80 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-espresso">
                  <span>Clause 3.1 — Standard Work Schedule</span>
                  <span className="text-[10px] font-mono text-emerald-600 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">Standard</span>
                </div>
                <p className="text-[11px] text-stone-600 line-clamp-2 italic font-mono">
                  "Core working hours shall be 45 hours weekly during normal business operations..."
                </p>
              </div>

              <div className="p-3 rounded-xl bg-cream/70 border border-stone-200/80 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-espresso">
                  <span>Clause 7.1 — Inventions &amp; Works</span>
                  <span className="text-[10px] font-mono text-emerald-600 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">Standard</span>
                </div>
                <p className="text-[11px] text-stone-600 line-clamp-2 italic font-mono">
                  "Work-for-hire assignment of intellectual property created using employer resources..."
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Focus Selection & Jurisdiction */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-card">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100">
              <h2 className="text-base sm:text-lg font-bold text-espresso font-sans">
                Select Your Audit Focus Areas
              </h2>
              <button
                type="button"
                onClick={toggleSelectAll}
                className="text-xs font-semibold text-copper hover:text-roast font-mono transition-colors cursor-pointer"
              >
                {allSelected ? 'Deselect All' : `Select All (${focusKeys.length})`}
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {/* Card 1: Non-Compete */}
              <div
                onClick={() => toggleFocus('non_compete')}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                  selectedFocus.non_compete
                    ? 'border-copper bg-cream shadow-sm'
                    : 'border-stone-200/80 bg-white hover:border-stone-300'
                }`}
              >
                <div className="pt-0.5 text-copper">
                  {selectedFocus.non_compete ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-stone-300" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-red-600" />
                    <span className="text-sm font-bold text-espresso">Post-Employment Non-Competes &amp; Restraints</span>
                    <span className="text-[10px] font-mono font-bold text-red-700 bg-red-100/80 px-2 py-0.5 rounded">
                      Section 27 ICA
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                    Verify whether post-exit competitor restrictions or client poaching bans are void ab initio under Indian law.
                  </p>
                </div>
              </div>

              {/* Card 2: Training Bonds */}
              <div
                onClick={() => toggleFocus('bonds')}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                  selectedFocus.bonds
                    ? 'border-copper bg-cream shadow-sm'
                    : 'border-stone-200/80 bg-white hover:border-stone-300'
                }`}
              >
                <div className="pt-0.5 text-copper">
                  {selectedFocus.bonds ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-stone-300" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span className="text-sm font-bold text-espresso">Service Agreements, Notice Period Bonds &amp; Clawbacks</span>
                    <span className="text-[10px] font-mono font-bold text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded">
                      Section 74 ICA
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                    Check if multi-lakh exit fines are illegal penalties unsupported by documented training receipts.
                  </p>
                </div>
              </div>

              {/* Card 3: Working Hours */}
              <div
                onClick={() => toggleFocus('hours')}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                  selectedFocus.hours
                    ? 'border-copper bg-cream shadow-sm'
                    : 'border-stone-200/80 bg-white hover:border-stone-300'
                }`}
              >
                <div className="pt-0.5 text-copper">
                  {selectedFocus.hours ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-stone-300" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-stone-700" />
                    <span className="text-sm font-bold text-espresso">Working Hours, Leave Entitlements &amp; Notice</span>
                    <span className="text-[10px] font-mono font-bold text-stone-700 bg-stone-100 px-2 py-0.5 rounded">
                      OSH Code 2020
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                    Audit maximum weekly hour commitments, overtime eligibility, and statutory notice rights.
                  </p>
                </div>
              </div>

              {/* Card 4: IP Assignment */}
              <div
                onClick={() => toggleFocus('ip')}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                  selectedFocus.ip
                    ? 'border-copper bg-cream shadow-sm'
                    : 'border-stone-200/80 bg-white hover:border-stone-300'
                }`}
              >
                <div className="pt-0.5 text-copper">
                  {selectedFocus.ip ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-stone-300" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-stone-700" />
                    <span className="text-sm font-bold text-espresso">Intellectual Property &amp; Personal Inventions Carve-out</span>
                    <span className="text-[10px] font-mono font-bold text-stone-700 bg-stone-100 px-2 py-0.5 rounded">
                      Copyright Act
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                    Ensure personal side-projects created on personal devices outside hours are not claimed by employer.
                  </p>
                </div>
              </div>
            </div>

            {/* Jurisdiction Select */}
            <div className="mt-6 p-4 rounded-2xl bg-cream/70 border border-stone-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-espresso">Applicable Legal Jurisdiction</div>
                <div className="text-[11px] text-stone-500">ClauseTrace automatically tunes applicable state gazettes.</div>
              </div>
              <select
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value)}
                className="bg-white border border-stone-300 rounded-xl px-3 py-2 text-xs font-semibold text-espresso focus:outline-none focus:ring-2 focus:ring-copper"
              >
                <option value="central_karnataka">Republic of India (Central + Karnataka Shops)</option>
                <option value="central_maharashtra">Republic of India (Central + Maharashtra)</option>
                <option value="central_delhi">Republic of India (Central + NCT Delhi)</option>
                <option value="central">Central Indian Labour Codes Only</option>
              </select>
            </div>

            {/* Launch CTA */}
            <div className="mt-8 pt-5 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-stone-500 font-mono flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span><strong className="text-espresso">{activeCount} of {focusKeys.length}</strong> focus categories armed</span>
              </div>

              <button
                type="button"
                onClick={handleProceed}
                disabled={activeCount === 0}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 font-medium px-8 py-3.5 rounded-full text-sm shadow-soft transition-all cursor-pointer ${
                  activeCount > 0
                    ? 'bg-espresso hover:bg-roast text-cream hover:shadow'
                    : 'bg-stone-300 text-stone-500 cursor-not-allowed'
                }`}
              >
                <span>Run Statutory Verification</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

