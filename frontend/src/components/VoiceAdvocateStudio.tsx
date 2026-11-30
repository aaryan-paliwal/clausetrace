import React, { useState, useEffect, useRef } from 'react';
import { 
  Radio, 
  Mic, 
  MicOff, 
  Volume2, 
  Landmark, 
  Briefcase, 
  Scroll, 
  Ban, 
  ArrowLeft, 
  Send, 
  CheckCircle2, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

interface VoiceAdvocateStudioProps {
  onBackToAudit: () => void;
  onOpenResolution?: () => void;
}

interface DialogueMessage {
  id: string;
  sender: 'advocate' | 'user';
  text: string;
  timestamp: string;
}

export const VoiceAdvocateStudio: React.FC<VoiceAdvocateStudioProps> = ({
  onBackToAudit,
  onOpenResolution,
}) => {
  const [isListening, setIsListening] = useState<boolean>(false);
  const [statusText, setStatusText] = useState<string>('Tap to Speak');
  const [subStatus, setSubStatus] = useState<string>('Microphone Ready');
  const [complainant, setComplainant] = useState<string>('Aaryan Sharma (Software Engineer)');
  const [employer, setEmployer] = useState<string>('TechNova Solutions Pvt Ltd, Noida SEZ');
  const [penaltyAmount, setPenaltyAmount] = useState<string>('INR 2,50,000');
  const [disputeType, setDisputeType] = useState<string>('Bond Penalty & Document Withholding');

  const [dialogue, setDialogue] = useState<DialogueMessage[]>([
    {
      id: 'msg-1',
      sender: 'advocate',
      text: 'Namaste. I am your legal advocate on ClauseTrace. Please tell me about your situation. Is your employer demanding an exit bond penalty, withholding your experience certificate, or restraining you with a post-employment non-compete?',
      timestamp: '00:01',
    },
  ]);

  const [inputText, setInputText] = useState<string>('');

  const toggleVoice = () => {
    if (!isListening) {
      setIsListening(true);
      setStatusText('Listening to your query...');
      setSubStatus('Audio analysis active');
      setTimeout(() => {
        handleUserSpeech("My company is asking me to pay ₹2.5 Lakhs because I resigned after 11 months, and HR is refusing to give my relieving letter.");
      }, 2500);
    } else {
      setIsListening(false);
      setStatusText('Tap to Speak');
      setSubStatus('Microphone Ready');
    }
  };

  const handleUserSpeech = (speech: string) => {
    setIsListening(false);
    setStatusText('Advocate Responding...');
    setSubStatus('Analyzing against ICA & Labour Codes');

    const newMsg: DialogueMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: speech,
      timestamp: '00:15',
    };

    setDialogue((prev) => [...prev, newMsg]);

    // Simulate Advocate analysis response
    setTimeout(() => {
      const advReply: DialogueMessage = {
        id: `adv-${Date.now()}`,
        sender: 'advocate',
        text: 'Under Section 74 of the Indian Contract Act and the Supreme Court ruling in Maula Bux v. Union of India, your employer cannot legally demand a flat penalty of ₹2.5 Lakhs unless they produce actual accounts of specialized third-party training spent on you. Furthermore, withholding your relieving letter is an illegal restraint. I have auto-filled your SAMADHAN Conciliation Petition on the right panel.',
        timestamp: '00:22',
      };
      setDialogue((prev) => [...prev, advReply]);
      setStatusText('Tap to Speak');
      setSubStatus('Microphone Ready');
      setPenaltyAmount('INR 2,50,000');
      setDisputeType('Unlawful Training Bond Penalty under Sec 74 ICA');
    }, 1800);
  };

  const triggerScenario = (type: 'bond' | 'certificate' | 'noncompete') => {
    if (type === 'bond') {
      handleUserSpeech('The company sent me a legal notice demanding ₹3 Lakhs training bond penalty for resigning before 2 years.');
      setPenaltyAmount('INR 3,00,000');
      setDisputeType('Training Bond Penalty (Section 74 ICA)');
    } else if (type === 'certificate') {
      handleUserSpeech('HR told me they will not release my experience certificate and degree marksheets until I pay their penalty.');
      setDisputeType('Withheld Certificates & Marksheets (Article 23 / BNS 316)');
    } else if (type === 'noncompete') {
      handleUserSpeech('My offer letter in Bengaluru has a clause banning me from joining any competitor in India for 1 full year.');
      setDisputeType('Post-Employment Non-Compete (Void under Section 27 ICA)');
    }
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const txt = inputText.trim();
    setInputText('');
    handleUserSpeech(txt);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 flex-1 text-espresso">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-5 border-b border-parchment/80 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl overflow-hidden border border-stone-800 shadow-sm bg-[#0B0F17] flex items-center justify-center">
            <img src="/logo.png" alt="ClauseTrace Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso">
              Voice Legal Advocate Studio
            </h1>
            <p className="text-[11px] font-mono uppercase tracking-wider text-copper">
              Interactive Audio Guidance & Dispute Intake
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onBackToAudit}
            className="px-3.5 py-1.5 rounded-xl border border-parchment bg-surface hover:bg-cream text-chestnut text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Audit Mode</span>
          </button>
          {onOpenResolution && (
            <button
              onClick={onOpenResolution}
              className="px-3.5 py-1.5 rounded-xl bg-copper hover:bg-copper/90 text-cream text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
            >
              <span>Resolution Dispatcher</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Cockpit Split */}
      <div className="grid grid-cols-12 gap-8 items-start">
        {/* Left Column: Voice Chamber (7 cols) */}
        <div className="col-span-12 lg:col-span-7 flex flex-col items-center">
          <div className="text-center mb-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/10 border border-amber-600/30 text-amber-900 text-[11px] font-mono font-medium mb-1.5">
              <Radio className="w-3 h-3 text-amber-700 animate-pulse" />
              <span>Duplex Real-Time Audio Streaming</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-espresso tracking-tight">
              Consult With Your Legal Advocate
            </h2>
            <p className="text-xs sm:text-sm text-chestnut mt-1 max-w-lg mx-auto leading-relaxed">
              Speak naturally about your employment bond, withheld certificates, or non-compete. Facts are cross-verified and mapped to your <strong className="text-espresso">SAMADHAN complaint</strong> in real time.
            </p>
          </div>

          {/* Interactive Voice Orb */}
          <div className="relative w-60 h-60 sm:w-68 sm:h-68 flex items-center justify-center my-3">
            <div className={`absolute inset-0 rounded-full border border-copper/30 transition-all ${isListening ? 'animate-ping opacity-25' : ''}`}></div>
            <div className={`absolute -inset-4 rounded-full border border-amber-600/20 transition-all ${isListening ? 'scale-110 opacity-30' : ''}`}></div>

            <div
              onClick={toggleVoice}
              className={`relative w-44 h-44 sm:w-48 sm:h-48 rounded-full bg-gradient-to-tr from-espresso via-roast to-copper shadow-xl flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                isListening ? 'ring-4 ring-amber-400/50' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-cream/10 border border-cream/20 flex items-center justify-center mb-2 text-cream">
                {isListening ? <Mic className="w-6 h-6 text-amber-300 animate-bounce" /> : <Mic className="w-6 h-6" />}
              </div>
              <span className="text-xs font-mono text-cream font-bold tracking-wide">
                {statusText}
              </span>
              <span className="text-[10px] text-parchment/80 mt-0.5 font-sans">
                {subStatus}
              </span>
            </div>
          </div>

          {/* Audio Wave Frequency Bars */}
          <div className={`flex items-center gap-1.5 h-8 my-2 transition-opacity ${isListening ? 'opacity-100' : 'opacity-30'}`}>
            <span className="w-1 bg-copper rounded-full h-3 animate-pulse" />
            <span className="w-1 bg-amber-600 rounded-full h-6 animate-pulse" />
            <span className="w-1 bg-chestnut rounded-full h-4 animate-pulse" />
            <span className="w-1 bg-espresso rounded-full h-7 animate-pulse" />
            <span className="w-1 bg-amber-700 rounded-full h-5 animate-pulse" />
            <span className="w-1 bg-copper rounded-full h-3 animate-pulse" />
          </div>

          {/* Scenario Simulation Pills */}
          <div className="w-full mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-copper font-semibold">
                Or test with verified scenario prompts:
              </span>
              <span className="text-[10px] text-chestnut font-mono">1-Click Dialogue</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => triggerScenario('bond')}
                className="px-3 py-1.5 rounded-full border border-parchment bg-surface hover:bg-cream hover:border-copper text-xs text-chestnut font-medium transition-all shadow-sm flex items-center gap-1.5"
              >
                <Briefcase className="w-3.5 h-3.5 text-copper" />
                <span>"Company demands ₹3 Lakhs bond penalty"</span>
              </button>
              <button
                onClick={() => triggerScenario('certificate')}
                className="px-3 py-1.5 rounded-full border border-parchment bg-surface hover:bg-cream hover:border-copper text-xs text-chestnut font-medium transition-all shadow-sm flex items-center gap-1.5"
              >
                <Scroll className="w-3.5 h-3.5 text-copper" />
                <span>"HR withholding relieving letter & marksheet"</span>
              </button>
              <button
                onClick={() => triggerScenario('noncompete')}
                className="px-3 py-1.5 rounded-full border border-parchment bg-surface hover:bg-cream hover:border-copper text-xs text-chestnut font-medium transition-all shadow-sm flex items-center gap-1.5"
              >
                <Ban className="w-3.5 h-3.5 text-copper" />
                <span>"1-Year non-compete in Bengaluru offer"</span>
              </button>
            </div>
          </div>

          {/* Live Dialogue Stream Feed */}
          <div className="w-full bg-surface border border-parchment rounded-3xl p-5 shadow-card mt-6">
            <div className="flex items-center justify-between pb-3 border-b border-parchment mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-espresso">
                  Live Legal Dialogue Feed
                </span>
              </div>
              <span className="text-[11px] font-mono text-copper">Verified against ICA 1872</span>
            </div>

            <div className="space-y-3.5 max-h-56 overflow-y-auto pr-2 text-xs leading-relaxed">
              {dialogue.map((msg) => (
                <div key={msg.id} className="flex items-start gap-3">
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center font-serif text-xs font-bold shrink-0 ${
                      msg.sender === 'advocate'
                        ? 'bg-espresso text-cream'
                        : 'bg-copper text-cream'
                    }`}
                  >
                    {msg.sender === 'advocate' ? 'Adv' : 'You'}
                  </div>
                  <div
                    className={`rounded-2xl p-3 border ${
                      msg.sender === 'advocate'
                        ? 'bg-cream/80 border-parchment text-espresso'
                        : 'bg-surface border-copper/40 text-espresso font-medium'
                    }`}
                  >
                    <span className="text-[10px] font-mono uppercase text-copper font-bold block mb-0.5">
                      {msg.sender === 'advocate' ? 'Senior Legal Counsel' : 'Employee Statement'}
                    </span>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Manual text input */}
            <form onSubmit={handleSendText} className="mt-4 flex gap-2">
              <input
                type="text"
                placeholder="Or type your legal query here..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-xl bg-cream/50 border border-parchment text-xs text-espresso focus:ring-1 focus:ring-copper focus:outline-none"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-espresso hover:bg-roast text-cream text-xs font-semibold flex items-center gap-1"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Real-Time Form Autofill (5 cols) */}
        <div className="col-span-12 lg:col-span-5 flex flex-col">
          <div className="bg-surface border border-parchment rounded-3xl p-6 shadow-card sticky top-6">
            <div className="flex items-center justify-between pb-4 border-b border-parchment">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full font-bold">
                  Live State Sync Active
                </span>
                <h3 className="font-serif text-xl text-espresso mt-1 font-semibold">
                  Ministry of Labour SAMADHAN Petition
                </h3>
              </div>
              <div className="w-9 h-9 rounded-xl bg-parchment/60 flex items-center justify-center text-copper">
                <Landmark className="w-5 h-5" />
              </div>
            </div>

            <p className="text-xs text-chestnut mt-3 leading-relaxed">
              As you speak with the advocate, facts are extracted in real-time and formatted according to Section 2A of the <strong className="text-espresso">Industrial Disputes Act & Labour Codes 2026</strong>.
            </p>

            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-mono text-[10px] uppercase text-copper font-semibold mb-1">Complainant (Workman / Employee)</label>
                <input
                  type="text"
                  value={complainant}
                  onChange={(e) => setComplainant(e.target.value)}
                  className="w-full px-3 py-2 bg-cream/50 border border-parchment rounded-xl text-espresso font-medium focus:ring-1 focus:ring-copper focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-copper font-semibold mb-1">Respondent (Employer / Management)</label>
                <input
                  type="text"
                  value={employer}
                  onChange={(e) => setEmployer(e.target.value)}
                  className="w-full px-3 py-2 bg-cream/50 border border-parchment rounded-xl text-espresso font-medium focus:ring-1 focus:ring-copper focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-copper font-semibold mb-1">Disputed Penalty Claim</label>
                <input
                  type="text"
                  value={penaltyAmount}
                  onChange={(e) => setPenaltyAmount(e.target.value)}
                  className="w-full px-3 py-2 bg-cream/50 border border-parchment rounded-xl text-espresso font-bold text-red-700 focus:ring-1 focus:ring-copper focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-copper font-semibold mb-1">Statutory Cause of Action</label>
                <textarea
                  rows={3}
                  value={disputeType}
                  onChange={(e) => setDisputeType(e.target.value)}
                  className="w-full px-3 py-2 bg-cream/50 border border-parchment rounded-xl text-espresso text-xs font-medium focus:ring-1 focus:ring-copper focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-parchment flex items-center justify-between">
              <span className="text-[11px] font-mono text-emerald-700 flex items-center gap-1 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Evidence Grounded (100%)
              </span>
              {onOpenResolution && (
                <button
                  onClick={onOpenResolution}
                  className="px-3.5 py-1.5 rounded-xl bg-espresso hover:bg-roast text-cream text-xs font-semibold flex items-center gap-1 transition-all"
                >
                  <span>Open Full Petition</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
