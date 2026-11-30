# ClauseTrace — Project Roadmap

A neuro-symbolic legal intelligence and policy verification engine for Indian corporate, commercial, and employment agreements.

---

## Phase 1: Core Grounding & Citation Integrity [COMPLETED]
- [x] Character-offset preservation parser (`char_start`, `char_end`) linking every clause directly to raw document text.
- [x] Mathematical citation verification slice check: `raw_text[char_start:char_end] == quoted_text`.
- [x] 5-Tier Evidence Classification (`DIRECT_DOCUMENT_EVIDENCE`, `INFERENCE_FROM_EVIDENCE`, `POTENTIAL_CONFLICT`, `MISSING_INFORMATION`, `UNSUPPORTED_CONCLUSION`).
- [x] Zero-confidence `NOT_COVERED` fail-safe gate returning `confidence_score = 0.0` with empty citations on out-of-scope queries.
- [x] SHA-256 workspace-scoped document upload deduplication preventing duplicated graph compilation.

---

## Phase 2: Neuro-Symbolic Deontic Compiler & Adversarial Courtroom [COMPLETED]
- [x] Autonomous Deontic Rule Graph Compiler (`subject`, `modality`, `action_category`, `conditions`, `exceptions`, `is_override`).
- [x] Cross-document conflict sweeper discovering mutual contradictions between contractual agreements.
- [x] 3-Agent Adversarial Courtroom Pipeline (Advocate, Skeptic, Adjudicator) powered by Llama 3.3 70B.
- [x] Real-time Server-Sent Events (SSE) streaming debate feed (`/api/v1/courtroom/stream`).
- [x] Counterfactual Redline Patch Verifier with in-memory zero-regression re-audit.

---

## Phase 3: Indian Statutory Foundation & Legal Subsystem [COMPLETED]
- [x] Official Gazette commencement reconciliation (21 November 2025 Central Labour Codes commencement via S.O. 5319(E) to 5322(E)).
- [x] Statutory Audit Engine auditing contracts against:
  - Section 27, Indian Contract Act 1872 (voiding post-termination non-competes).
  - Section 74, Indian Contract Act 1872 (invalidating arbitrary penalty bonds without proof of actual expenses).
  - Central Labour Codes 2025/2026 (Code on Wages, IR Code, Social Security Code, OSHWC Code).
  - Bharatiya Nyaya Sanhita 2023 (Section 316 Criminal Breach of Trust for marksheet/relieving letter retention).
  - Specific Relief Act 1963 (Section 41(e) barring injunctions on unenforceable contracts).
  - Maternity Benefit Act 1961 (Section 5 & 12 paid leave protection).
  - State Shops and Commercial Establishments Acts (Karnataka 1961 & Maharashtra 2017).
  - Landmark Supreme Court Precedents (*Golikari*, *Maula Bux*, *Superintendence Co.*, *Percept D'Mark*).
- [x] Replacement of synthetic university policy benchmark with **60 authentic Indian legal & statutory test cases** in `backend/data/benchmarks/ground_truth_60.json` (20 Answerable, 15 Contradiction, 25 Not Covered).
- [x] 60/60 automated Pytest test suite passing with 0 failures.

---

## Phase 4: UI/UX Modernization & Prototype Integration [COMPLETED]
- [x] Ported all standalone HTML prototype designs into high-density, editorial React components:
  - `StatutoryUploadWorkbench.tsx`: 1-Click preloaded samples + drag-and-drop document upload.
  - `StatutoryScannerView.tsx`: Real-time 5-stage scanning progress animation.
  - `StatutoryReportView.tsx`: 0–100 Contract Health scorecard, Red/Yellow/Green cards, HR counter-email drafter.
  - `StatutoryResolutionView.tsx`: Official 4-instrument government dispatcher (SAMADHAN petition, Advocate reply notice, HR email, CPGRAMS petition) with printable legal bond paper formatting.
  - `VoiceAdvocateStudio.tsx`: Real-time duplex audio chamber, frequency bars, scenario simulation pills, and live-sync SAMADHAN petition form.
- [x] Unified 4-mode navigation in `Navbar.tsx` & `App.tsx` (`statutory`, `voice`, `workspace`, `entry`).
- [x] Purged all dead prototype HTML files and redundant base64 image dumps.
- [x] Verified zero TypeScript compilation errors with `npm run build` (5.80s).

---

## Phase 5: Free-Tier LLM Gateway & PostgreSQL + pgvector Migration [COMPLETED]
- [x] Configured 100% Free-Tier LLM stack (Groq Cloud `llama-3.3-70b-versatile` & `llama-3.1-8b-instant`, with Google Gemini Flash fallback).
- [x] Generated comprehensive PostgreSQL + `pgvector` production DDL schema (`backend/app/db/migrations/pg_legal_knowledge_v1.sql`).
- [x] Implemented Neon.tech PostgreSQL + `pgvector` migration engine (`backend/app/db/migrate_pg.py`), connection verifier, and dual-engine fallback in `database.py`.
- [x] Implemented native `.docx` track-changes export engine (`python-docx`, OpenXML `<w:del>` and `<w:ins>`, `<w:trackRevisions/>`) with REST endpoints in `audit.py` and `courtroom.py`.
- [x] Wired 1-click Word track-changes redline downloads in React UI (`StatutoryReportView.tsx` & `PatchSandboxModal.tsx`).
- [x] Prepared production deployment configs: `render.yaml`, `Dockerfile` (root & backend), `vercel.json` (root & frontend), and dynamic `VITE_API_BASE_URL` resolution.
- [x] Verified 100% test pass rate on migration and docx export test suites and 0 TypeScript build errors.

---

## Phase 6: Top 0.1% Portfolio & GitHub Packaging [COMPLETED]
- [x] Overhaul root `README.md` with system architecture diagrams (Mermaid), 5-tier evidence hierarchy, Indian statutory benchmark metrics (60/60 passing), comparison table against naive RAG, and Laszlo Bock XYZ resume bullets.
- [x] Create open-source foundation documents (`LICENSE` Apache-2.0, `CONTRIBUTING.md`, sanitized `.env.example`).
- [x] Verify zero secret leakage, zero blockers, and 100% audit compliance with `audit_project.py`.
- [x] Verify complete test suite (73/73 unit tests passing) and production frontend build (React 19 / Vite in 3.18s).
- [x] Finalize deployment architecture across Neon.tech (PostgreSQL + pgvector), Render (FastAPI Docker), and Vercel (Frontend SPA).

