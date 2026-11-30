import React, { useState, useEffect } from 'react';
import { Check, ShieldCheck, ArrowRight } from 'lucide-react';

interface ScannerStep {
  title: string;
  desc: string;
  badge: string;
  pill: string;
}

const STEPS: ScannerStep[] = [
  {
    title: 'Parsing Document Structure & Extracting Covenants',
    desc: 'Extracting clauses, post-exit restraints, penalty clauses, and employee representations.',
    badge: 'STAGE 1/5',
    pill: 'Reading Document',
  },
  {
    title: 'Cross-Referencing Section 27, Indian Contract Act 1872',
    desc: 'Auditing 24-month non-compete restraint against statutory nullity and Supreme Court rulings.',
    badge: 'STAGE 2/5',
    pill: 'Section 27 Audit',
  },
  {
    title: 'Validating Training Bond Against Section 74 & Supreme Court Law',
    desc: 'Evaluating ₹3,00,000 liquidated damages claim against Maula Bux v UOI actual expense rules.',
    badge: 'STAGE 3/5',
    pill: 'Section 74 Verification',
  },
  {
    title: 'Auditing Working Hours & OSH Code 2020 Compliance',
    desc: 'Checking 45-hour work week commitment and notice period parity against Central Labour Codes.',
    badge: 'STAGE 4/5',
    pill: 'Labour Code Check',
  },
  {
    title: 'Synthesizing Plain-English Verdict & Counter-Draft Notices',
    desc: 'Preparing ready-to-print legal drafts and autofill templates for Ministry grievance portals.',
    badge: 'STAGE 5/5',
    pill: '✓ Audit Complete',
  },
];

interface StatutoryScannerViewProps {
  documentName: string;
  onComplete: () => void;
}

export const StatutoryScannerView: React.FC<StatutoryScannerViewProps> = ({
  documentName,
  onComplete,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < STEPS.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 800);
          return prev;
        }
      });
    }, 1100);

    return () => clearInterval(timer);
  }, [onComplete]);

  const activeStep = STEPS[currentStepIndex];
  const progressPercent = Math.round(((currentStepIndex + 1) / STEPS.length) * 100);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8F7F4] text-espresso font-sans selection:bg-taupe/30">
      {/* Top Header */}
      <header className="w-full max-w-4xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-stone-800 shadow-sm bg-[#0B0F17] flex items-center justify-center">
            <img src="/logo.png" alt="ClauseTrace Logo" className="w-full h-full object-cover" />
          </div>
          <div className="flex items-baseline">
            <span className="text-xl font-bold tracking-tight text-espresso font-sans">ClauseTrace</span>
            <span className="w-1.5 h-1.5 rounded-full bg-copper ml-0.5"></span>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200 text-xs font-mono text-stone-600 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>{activeStep.pill}</span>
        </div>
      </header>

      {/* Main Calm Progress Content */}
      <main className="w-full max-w-2xl mx-auto px-6 py-6 flex-1 flex flex-col justify-center">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-stone-200/90 text-copper text-xs font-mono font-medium mb-3 shadow-sm">
            <span>{activeStep.badge}</span>
            <span className="text-stone-300">•</span>
            <span className="text-stone-500">{progressPercent}% complete</span>
          </div>

          <h1 className="text-3xl font-serif text-espresso font-normal tracking-tight">
            Reading &amp; Verifying Your Agreement
          </h1>
          <p className="mt-2 text-xs sm:text-sm font-mono text-stone-500">
            Document: <strong className="text-espresso font-semibold">{documentName}</strong>
          </p>
        </div>

        {/* Calm Progress Bar */}
        <div className="w-full bg-stone-200/80 rounded-full h-2 mb-10 overflow-hidden shadow-inner">
          <div
            className="bg-copper h-2 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        {/* Step Breakdown Cards */}
        <div className="space-y-3.5">
          {STEPS.map((step, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;

            return (
              <div
                key={idx}
                className={`p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                  isCurrent
                    ? 'border-copper bg-white shadow-soft scale-[1.01]'
                    : isCompleted
                    ? 'border-stone-200/70 bg-cream/70 opacity-90'
                    : 'border-stone-200/40 bg-white/40 opacity-40'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {isCompleted ? (
                    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  ) : isCurrent ? (
                    <div className="w-6 h-6 rounded-full bg-copper text-cream flex items-center justify-center animate-pulse">
                      <span className="w-2 h-2 rounded-full bg-white"></span>
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full border border-stone-300 flex items-center justify-center text-[10px] font-mono text-stone-400">
                      {idx + 1}
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="text-xs font-bold text-espresso">{step.title}</div>
                  <div className="text-[11px] text-stone-500 mt-0.5 leading-relaxed">
                    {step.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Skip to Report Button */}
        <div className="mt-8 text-center">
          <button
            onClick={onComplete}
            className="text-xs font-mono text-copper hover:text-roast font-semibold underline cursor-pointer"
          >
            Skip animation &amp; jump directly to Statutory Verdict →
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-4 text-center text-xs font-mono text-stone-400">
        ClauseTrace Statutory Verification Core • Section 27 &amp; 74 Indian Contract Act Engine
      </footer>
    </div>
  );
};

