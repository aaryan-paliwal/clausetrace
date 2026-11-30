import React, { useState, useRef } from 'react';
import { 
  FileText, 
  UploadCloud, 
  X, 
  ArrowRight, 
  Sparkles, 
  Scale, 
  Layers, 
  Lock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { AuditReport } from '../api/client';
import { SAMPLE_BOND_REPORT, SAMPLE_NONCOMPETE_REPORT } from '../data/sampleAuditReports';

interface StatutoryUploadWorkbenchProps {
  onStartAudit: (docName: string, file: File | null, sampleReport?: AuditReport) => void;
  onSwitchToWorkspace: () => void;
  isProcessing?: boolean;
}

export const StatutoryUploadWorkbench: React.FC<StatutoryUploadWorkbenchProps> = ({
  onStartAudit,
  onSwitchToWorkspace,
  isProcessing = false,
}) => {
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedSample, setSelectedSample] = useState<'bond' | 'noncompete' | null>(null);
  const [selectedDocName, setSelectedDocName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const f = e.dataTransfer.files[0];
      setSelectedFile(f);
      setSelectedDocName(f.name);
      setSelectedSample(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const f = e.target.files[0];
      setSelectedFile(f);
      setSelectedDocName(f.name);
      setSelectedSample(null);
    }
  };

  const selectSample = (type: 'bond' | 'noncompete') => {
    setSelectedSample(type);
    setSelectedFile(null);
    setSelectedDocName(
      type === 'bond'
        ? 'Employment_Offer_Letter_Bond_Clause.pdf'
        : 'Tech_Lead_Post_Termination_NonCompete.pdf'
    );
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setSelectedSample(null);
    setSelectedDocName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleStart = () => {
    if (!selectedDocName) return;
    if (selectedSample === 'bond') {
      onStartAudit(selectedDocName, null, SAMPLE_BOND_REPORT);
    } else if (selectedSample === 'noncompete') {
      onStartAudit(selectedDocName, null, SAMPLE_NONCOMPETE_REPORT);
    } else {
      onStartAudit(selectedDocName, selectedFile);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8F7F4] text-espresso font-sans selection:bg-taupe/30">
      {/* Top Header */}
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between relative z-20">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-stone-800 shadow-sm bg-[#0B0F17] flex items-center justify-center">
            <img src="/logo.png" alt="ClauseTrace Logo" className="w-full h-full object-cover" />
          </div>
          <div className="flex items-baseline">
            <span className="text-xl font-bold tracking-tight text-espresso font-sans">ClauseTrace</span>
            <span className="w-1.5 h-1.5 rounded-full bg-copper ml-0.5"></span>
          </div>
        </div>

        {/* Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-stone-200 text-xs font-mono text-stone-600 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Indian Labour Codes &amp; Contract Act 2026</span>
        </div>

        {/* Workspace Switcher */}
        <div className="flex items-center gap-3">
          <button
            onClick={onSwitchToWorkspace}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-stone-600 hover:text-espresso px-3 py-1.5 rounded-full bg-white border border-stone-200 hover:border-stone-400 transition-all shadow-sm cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-copper" />
            <span>3-Agent Courtroom &amp; Graph</span>
            <ArrowRight className="w-3 h-3 text-stone-400" />
          </button>
        </div>
      </header>

      {/* Main 2-Column Hero */}
      <main className="w-full max-w-6xl mx-auto px-6 pt-4 pb-16 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Headline, Copy, Credibility Badges */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200/90 text-copper text-xs font-mono font-medium mb-4 shadow-sm">
              <Scale className="w-3.5 h-3.5 text-copper" />
              <span>Instant Statutory Checker</span>
              <span className="text-stone-300">•</span>
              <span>100% Free &amp; Private</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-espresso tracking-tight leading-[1.08] font-normal">
              Know what you're signing<br />
              <span className="italic font-normal">before you sign it.</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-stone-600 max-w-lg font-normal leading-relaxed">
              Upload any employment offer letter, bond, or consultancy NDA. In 5 seconds, we verify every term against the <strong className="text-espresso font-semibold">Indian Contract Act</strong> and <strong className="text-espresso font-semibold">Labour Codes</strong>, flagging what is unfair or completely void.
            </p>

            {/* Statutory Pillars Card */}
            <div className="mt-6 w-full max-w-md p-4 rounded-2xl bg-white/80 border border-stone-200/80 shadow-sm space-y-2.5">
              <div className="text-xs font-mono font-semibold text-espresso flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-copper" />
                <span>Deterministic Statutory Benchmark Grounding</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-left">
                <div className="p-2 rounded-xl bg-cream/70 border border-stone-200/60">
                  <div className="text-[11px] font-bold text-espresso">Section 27 ICA</div>
                  <div className="text-[10px] text-stone-500">Non-competes declared void ab initio</div>
                </div>
                <div className="p-2 rounded-xl bg-cream/70 border border-stone-200/60">
                  <div className="text-[11px] font-bold text-espresso">Section 74 ICA</div>
                  <div className="text-[10px] text-stone-500">Unreasonable bond liquidated damages</div>
                </div>
                <div className="p-2 rounded-xl bg-cream/70 border border-stone-200/60">
                  <div className="text-[11px] font-bold text-espresso">Labour Codes 2026</div>
                  <div className="text-[10px] text-stone-500">48-hour weekly maximum &amp; overtime</div>
                </div>
                <div className="p-2 rounded-xl bg-cream/70 border border-stone-200/60">
                  <div className="text-[11px] font-bold text-espresso">Supreme Court Law</div>
                  <div className="text-[10px] text-stone-500">Niranjan Shankar &amp; Maula Bux precedents</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Upload & Audit Workbench */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-stone-200/90 relative">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-bold text-espresso font-sans">Audit Document</h2>
                <span className="text-[11px] font-mono text-stone-400">PDF, DOCX or TXT</span>
              </div>

              {/* Dropzone */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`w-full border-2 border-dashed rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                  dragActive
                    ? 'border-copper bg-[#F8F3F0] scale-[1.008]'
                    : 'border-stone-200/90 hover:border-copper/70 bg-[#FCFBF9]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <div className="w-12 h-12 rounded-full bg-cream border border-stone-200 flex items-center justify-center text-copper mb-3 shadow-sm">
                  <UploadCloud className="w-6 h-6" />
                </div>

                <div className="text-xs sm:text-sm font-medium text-espresso mb-1">
                  {selectedDocName ? (
                    <span className="text-copper font-semibold">{selectedDocName}</span>
                  ) : (
                    <span>Drag &amp; drop your contract PDF here</span>
                  )}
                </div>
                <div className="text-[11px] text-stone-400 font-mono">or click to browse local files</div>
              </div>

              {/* Staged File Banner */}
              {selectedDocName && (
                <div className="mt-4 p-3 rounded-xl bg-cream border border-stone-200 flex items-center justify-between animate-fadeIn">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <FileText className="w-4 h-4 text-copper shrink-0" />
                    <span className="text-xs font-mono font-medium text-espresso truncate">
                      {selectedDocName}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      clearSelection();
                    }}
                    className="text-xs font-mono text-stone-400 hover:text-red-700 px-2 py-1 rounded hover:bg-stone-200/60 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              )}

              {/* Action Button */}
              <div className="mt-5">
                <button
                  onClick={handleStart}
                  disabled={!selectedDocName || isProcessing}
                  className={`w-full inline-flex items-center justify-center gap-2.5 font-medium px-6 py-3.5 rounded-full text-sm transition-all shadow-soft ${
                    selectedDocName && !isProcessing
                      ? 'bg-espresso hover:bg-roast text-cream hover:shadow-card cursor-pointer'
                      : 'bg-stone-300 text-stone-500 cursor-not-allowed shadow-sm'
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <span className="w-4 h-4 border-2 border-cream border-t-transparent rounded-full animate-spin"></span>
                      <span>Initializing Legal AI...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-copper" />
                      <span>Start Statutory Audit</span>
                    </>
                  )}
                </button>
                <p className="text-[11px] text-stone-400 text-center font-mono mt-2">
                  {selectedDocName ? (
                    <span className="text-emerald-700 font-semibold font-mono">
                      ✓ Ready! Click above to begin statutory verification
                    </span>
                  ) : (
                    <span>Upload a document or choose a sample below to begin</span>
                  )}
                </p>
              </div>

              {/* Sample Cards */}
              <div className="mt-6 pt-5 border-t border-stone-100">
                <div className="text-[11px] font-mono text-stone-400 mb-2.5 uppercase tracking-wider">
                  Or test with high-risk sample clauses:
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => selectSample('bond')}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedSample === 'bond'
                        ? 'border-copper bg-cream'
                        : 'border-stone-200/90 hover:border-copper/70 bg-[#FAF9F6]'
                    }`}
                  >
                    <div className="text-xs font-bold text-espresso">₹3L Training Bond Offer</div>
                    <div className="text-[10px] text-stone-500 mt-0.5">36-month clawback clause</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => selectSample('noncompete')}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedSample === 'noncompete'
                        ? 'border-copper bg-cream'
                        : 'border-stone-200/90 hover:border-copper/70 bg-[#FAF9F6]'
                    }`}
                  >
                    <div className="text-xs font-bold text-espresso">2-Year Non-Compete Offer</div>
                    <div className="text-[10px] text-stone-500 mt-0.5">Post-exit software restriction</div>
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-stone-200/80 bg-white/50 backdrop-blur-sm py-4 px-6 text-xs text-stone-500 text-center relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>ClauseTrace Indian Statutory Knowledge Subsystem Active</span>
          </div>
          <div>
            <span>Private client verification. Documents are processed locally or via dedicated sandboxed API.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

