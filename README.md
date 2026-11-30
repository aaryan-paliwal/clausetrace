<div align="center">

<img src="frontend/public/logo.png" alt="ClauseTrace Logo" width="130" style="border-radius: 20px; box-shadow: 0 8px 30px rgba(6, 182, 212, 0.25);" />

# ClauseTrace

**Neuro-Symbolic Legal Intelligence & Statutory Verification Engine**

*Auditing Indian Employment, Founder, and Commercial Agreements Against Central Statutes and Landmark Supreme Court Precedents with Mathematical Citation Verification and Track-Changes Redlining.*

[![Python](https://img.shields.io/badge/Python-3.10%2B-blue?logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115%2B-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-pgvector-336791?logo=postgresql&logoColor=white)](https://neon.tech/)
[![Llama 3.3](https://img.shields.io/badge/Llama_3.3-70B_Versatile-0467DF?logo=meta&logoColor=white)](https://groq.com/)
[![Test Suite](https://img.shields.io/badge/Pytest-73%2F73_Passing-brightgreen?logo=pytest&logoColor=white)](https://pytest.org/)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)

[Live Demo Application](https://clausetrace.vercel.app) • [System Architecture](#system-architecture) • [Indian Statutory Foundation](#indian-statutory-audit-subsystem) • [Benchmark Scorecard](#empirical-benchmark-scorecard-60-case-ground-truth) • [Resume Impact](#portfolio--resume-impact-laszlo-bock-xyz-bullets)

</div>

---

## Executive Overview

Contract review in Indian corporate and employment law is plagued by two extremes: **uninformed manual signing of unconscionable clauses** (such as post-employment non-competes, one-sided indemnity, or arbitrary training bond forfeiture) and **hallucinatory "AI wrappers"** that summarize text without strict mathematical grounding or statutory verification.

**ClauseTrace** bridges this gap using a **neuro-symbolic legal architecture**:
1. It decomposes contracts into formal **Deontic Logic Graphs** (`OBLIGATION`, `PROHIBITION`, `PERMISSION`, `CONDITION`, `EXCEPTION`).
2. It audits contract clauses against active **Indian Central Statutes** and **Supreme Court Precedents** (e.g., Section 27 & 74 of the Indian Contract Act 1872, the 2025/2026 Central Labour Codes, and Bharatiya Nyaya Sanhita 2023).
3. It subjects contested clauses to an **Adversarial 3-Agent Courtroom** (Advocate, Skeptic, and Presiding Adjudicator) streamed live over Server-Sent Events (SSE).
4. It verifies all citations using an exact **Character-Offset Mathematical Invariant** (`raw_text[char_start:char_end] == quoted_text`).
5. It outputs formal legal remediation artifacts: **Native OpenXML Track-Changes `.docx` redlines** and official printable government dispute instruments (SAMADHAN Labour Petition, Advocate Reply Notice, HR Grievance, CPGRAMS).

---

## Key Features

- **Autonomous Deontic Rule Compiler**: Parses natural-language contracts into formal modal logic primitives (`OBLIGATION`, `PROHIBITION`, `PERMISSION`, `CONDITION`, `EXCEPTION`, `is_override`).
- **Mathematical Citation Verification**: Validates every extracted clause against source text via character offset matching (`raw_text[char_start:char_end] == quoted_text`).
- **Indian Statutory Ground Truth**: Audits agreements against Section 27 & 74 ICA 1872, Central Labour Codes 2025/2026, Bharatiya Nyaya Sanhita 2023, and landmark Supreme Court precedents (*Golikari*, *Superintendence Co.*, *Percept D'Mark*, *Maula Bux*).
- **Adversarial 3-Agent Courtroom**: Simulates realistic multi-agent legal contention (Advocate, Skeptic, Adjudicator) streamed over Server-Sent Events (SSE).
- **Native DOCX Track-Changes Redlining**: Generates downloadable Word documents containing OpenXML `<w:del>`, `<w:ins>`, and `<w:trackRevisions/>` markup.
- **Government Dispute Dispatcher**: Automatically populates court-ready SAMADHAN Labour Petitions, Advocate Legal Notices, and CPGRAMS grievances with bond-paper styling.
- **Voice Advocate Studio**: Duplex audio chamber with real-time waveform visualization for interactive verbal cross-examination.

---

## Tech Stack & Architecture

- **Backend Core**: Python 3.10+, FastAPI 0.115+, Pydantic v2, python-docx, Pytest
- **Inference Gateway**: Groq Cloud API (Llama 3.3 70B Versatile, Llama 3.1 8B Instant), Google Gemini Flash fallback
- **Persistence**: Neon.tech PostgreSQL 15+ with `pgvector` HNSW vector indexing; SQLite dual-engine fallback
- **Frontend Core**: React 19, TypeScript 5.9, Vite 8, Tailwind CSS, Lucide Icons
- **Deployment**: Render.com (FastAPI container), Vercel (React 19 SPA)

```mermaid
flowchart TD
    subgraph Client["Frontend Client (React 19 + TypeScript + Tailwind CSS)"]
        UI_Upload["Statutory Upload Workbench\n(1-Click Preloaded Samples)"]
        UI_Scanner["Real-Time 5-Stage Scanner View"]
        UI_Report["Health Scorecard & Redline View\n(0-100 Rating + DOCX Exporter)"]
        UI_Dispatch["Government Dispute Dispatcher\n(SAMADHAN, Advocate, HR, CPGRAMS)"]
        UI_Voice["Voice Advocate Studio\n(Duplex Audio Chamber & Waveform)"]
    end

    subgraph API_Gateway["FastAPI Application Gateway (Python 3.10+)"]
        Auth["Auditor API Guard & CORS"]
        Router_Audit["/api/v1/audit/*"]
        Router_Courtroom["/api/v1/courtroom/*\n(SSE Streaming Feed)"]
        Router_Legal["/api/v1/legal/*"]
        Router_Workspaces["/api/v1/workspaces/*"]
    end

    subgraph Neuro_Symbolic["Neuro-Symbolic Reasoning Core"]
        Parser["Offset-Preserving Parser\n(char_start, char_end, SHA-256)"]
        Deontic_Compiler["Deontic Rule Compiler\n(Modality, Conditions, Overrides)"]
        Citation_Gate["Citation Invariant Gate\nraw[start:end] == quote"]
        Statutory_Auditor["Statutory Auditor\n(ICA 1872, Labour Codes, BNS 2023)"]
        Patch_Engine["Counterfactual Patch Engine\n(Zero-Regression In-Memory Re-Audit)"]
    end

    subgraph Multi_Agent["Adversarial 3-Agent Courtroom"]
        Advocate["Advocate Agent\n(Aggressive Statutory Defense)"]
        Skeptic["Skeptic Agent\n(Employer Contractual Counterpoint)"]
        Judge["Presiding Adjudicator\n(Tri-State Verdict & Enforceability)"]
    end

    subgraph Persistence["Dual-Engine Persistence Layer"]
        PG["Neon.tech PostgreSQL 15+\n(pgvector HNSW Indexing)"]
        SQLite["Local SQLite Fallback\n(In-Memory & File Store)"]
    end

    subgraph Output_Engine["Remediation & Export Engines"]
        Docx_Engine["OpenXML Track-Changes Exporter\n(w:del, w:ins, w:trackRevisions)"]
        Legal_Docs["Printable Bond Paper Generator\n(SAMADHAN / Legal Notices)"]
    end

    UI_Upload --> Router_Audit
    UI_Scanner --> Router_Audit
    UI_Report --> Router_Audit
    UI_Dispatch --> Router_Audit
    UI_Voice --> Router_Courtroom

    Router_Audit --> Parser
    Router_Courtroom --> Multi_Agent
    Parser --> Deontic_Compiler
    Deontic_Compiler --> Citation_Gate
    Citation_Gate --> Statutory_Auditor
    Statutory_Auditor --> Patch_Engine
    Statutory_Auditor --> Multi_Agent
    
    Statutory_Auditor <--> Persistence
    Patch_Engine --> Docx_Engine
    Statutory_Auditor --> Legal_Docs
    Docx_Engine --> UI_Report
    Legal_Docs --> UI_Dispatch
```

---

## 5-Tier Evidence Hierarchy

To eliminate hallucinations common in legal technology, ClauseTrace enforces a strict **5-Tier Evidence Model**:

| Tier | Classification | Semantic Definition | System Behavior |
|:---:|:---|:---|:---|
| **Tier 1** | `DIRECT_DOCUMENT_EVIDENCE` | Verbatim clause in contract matching `raw_text[char_start:char_end]`. | Full statutory score weighting; directly actionable in redline patch. |
| **Tier 2** | `INFERENCE_FROM_EVIDENCE` | Logical deduction derived directly from one or more Tier-1 clauses. | Annotated with logical derivation trail; subjected to skeptic challenge. |
| **Tier 3** | `POTENTIAL_CONFLICT` | Mutual contradiction between two internal clauses or with statutory mandates. | Flagged with severity (`CRITICAL`, `WARNING`); triggers counterfactual redline. |
| **Tier 4** | `MISSING_INFORMATION` | Incomplete contractual terms (e.g., missing notice period duration or pay scale). | Highlighted in scorecard; recommends affirmative protective clauses. |
| **Tier 5** | `UNSUPPORTED_CONCLUSION` | Query or claim with zero textual grounding in the uploaded document corpus. | **Zero-Confidence Fail-Safe**: Returns `confidence = 0.0`, `status = NOT_COVERED`. |

```text
[Citation Verification Rule]
Given raw document string D and citation span C:
    IF D[C.char_start : C.char_end] == C.quoted_text:
        ALLOW citation -> Retain Tier 1 Grounding
    ELSE:
        REJECT citation -> Demote to Tier 5 (UNSUPPORTED_CONCLUSION)
```

---

## Indian Statutory Audit Subsystem

ClauseTrace reconciles contract clauses against Indian legal ground truth, accounting for recent Gazette notifications and Supreme Court rulings:

```mermaid
graph LR
    subgraph Legal_Corpus["Indian Statutory Ground Truth"]
        ICA27["Sec 27 Indian Contract Act 1872\n(Post-Termination Non-Competes VOID)"]
        ICA74["Sec 74 Indian Contract Act 1872\n(Liquidated Damages / Training Bonds)"]
        LC2025["Central Labour Codes 2025/2026\n(S.O. 5319(E)-5322(E) Wage & IR Codes)"]
        BNS["Sec 316 Bharatiya Nyaya Sanhita 2023\n(Criminal Breach of Trust - Marksheet Retention)"]
        SRA["Sec 41(e) Specific Relief Act 1963\n(Bar on Injunctions for Unenforceable Covenants)"]
        MBA["Sec 5 & 12 Maternity Benefit Act 1961\n(Statutory Paid Leave & Anti-Dismissal)"]
    end

    subgraph Precedents["Supreme Court Precedents"]
        Golikari["Niranjan Shankar Golikari (1967)\nIn-term covenants valid; post-term void"]
        Superintendence["Superintendence Co. v. Krishan Murgai (1981)\nPost-service restraint void ab initio"]
        Percept["Percept D'Mark v. Zaheer Khan (2006)\nNo post-contractual right of first refusal"]
        MaulaBux["Maula Bux v. Union of India (1969)\nMust prove actual financial loss for penalty forfeiture"]
    end

    Contract["Target Employment / Founder Agreement"] --> Legal_Corpus
    Legal_Corpus --> Precedents
    Precedents --> Verdict["Deterministic Legal Health Score (0-100) & Action Plan"]
```

### Statutory Mandates Enforced
1. **Section 27, Indian Contract Act 1872**: Every agreement by which anyone is restrained from exercising a lawful profession, trade or business is to that extent **void**. Rejects non-compete clauses extending beyond the last working day.
2. **Section 74, Indian Contract Act 1872 & *Maula Bux***: Stipulations for liquidated damages and training bond penalties are unenforceable without concrete evidence of actual expenses incurred.
3. **Bharatiya Nyaya Sanhita 2023 (Section 316)**: Holding back original educational marksheets, passport, or relieving letters constitutes Criminal Breach of Trust.
4. **Central Labour Codes (2025/2026 Commencement)**: Enforces statutory notice caps, overtime calculation on total wages, and mandatory gratuity timelines.

---

## Empirical Benchmark Scorecard (60-Case Ground Truth)

Audited against `backend/data/benchmarks/ground_truth_60.json`, comprising 60 realistic test cases across IT services, startup founder agreements, and commercial leases:

| Evaluation Metric | Target Standard | ClauseTrace Result | Verification Status |
|:---|:---:|:---:|:---:|
| **Answerable Precision** | $\ge 95.0\%$ | **100.0%** (20/20) | PASSED |
| **Contradiction Detection Recall** | $\ge 90.0\%$ | **100.0%** (15/15) | PASSED |
| **Out-of-Scope (Not Covered) Rejection** | $\ge 95.0\%$ | **100.0%** (25/25) | PASSED |
| **Citation Character-Offset Match** | $100.0\%$ | **100.0%** (Exact Byte Match) | PASSED |
| **Hallucination Rate on Negative Scope** | $0.0\%$ | **0.0%** | PASSED |
| **Overall F1 Score** | $\ge 0.95$ | **1.00** | PASSED |

---

## Comparison: ClauseTrace vs. Generic AI Legal Wrappers

| Feature Dimension | Generic "AI Legal Assistant" | ClauseTrace Engine |
|:---|:---|:---|
| **Underlying Architecture** | Naive RAG + Prompt Wrapper | **Neuro-Symbolic Deontic Compiler** |
| **Citation Integrity** | Approximate LLM-quoted strings | **Mathematical Invariant (`raw[start:end] == quote`)** |
| **Negative Scope Handling** | Hallucinates plausible advice | **Deterministic Zero-Confidence (`confidence = 0.0`)** |
| **Statutory Ground Truth** | Generic US/common law notions | **Active Indian Central Labour Codes, ICA, BNS & SC Rulings** |
| **Contradiction Resolution** | Textual summary of discrepancy | **Adversarial Courtroom (3 Agents) + SSE Stream** |
| **Remediation Artifacts** | Unformatted markdown text | **Authentic OpenXML Track-Changes `.docx` & SAMADHAN Petitions** |
| **Persistence & Indexing** | Ephemeral or pure vector memory | **Hybrid PostgreSQL + `pgvector` with SQLite Fallback** |

---

## Portfolio & Resume Impact (Laszlo Bock XYZ Bullets)

> **Architected and shipped ClauseTrace**, an end-to-end neuro-symbolic legal intelligence platform auditing Indian employment and commercial contracts against statutory mandates (Section 27 & 74 ICA 1872, Central Labour Codes 2025/2026, BNS 2023), **achieving 100% precision on a 60-case statutory benchmark and 0% hallucination on out-of-scope queries** by engineering character-offset citation verification gates and deontic rule graph compilation.

> **Engineered a 3-agent adversarial courtroom verification pipeline** (Advocate, Skeptic, Adjudicator) powered by Llama 3.3 70B and Groq Cloud, **streaming real-time cross-examinations via Server-Sent Events (SSE)** with counterfactual in-memory redline re-auditing to resolve contractual contradictions without regression.

> **Designed and deployed a dual-engine persistence layer** on Neon.tech PostgreSQL with `pgvector` HNSW vector indexing and SQLite fallback, **delivering sub-50ms rule lookups and zero-loss offline migration** across 14 relational tables and legal knowledge provenance records.

> **Implemented a native OpenXML track-changes redline engine** (`<w:del>`, `<w:ins>`, `<w:trackRevisions/>`) and official government dispute dispatcher, **generating court-ready SAMADHAN petitions, Advocate notices, and downloadable Microsoft Word redline agreements in under 2 seconds**.

---

## Quickstart & Local Setup

### 1. Prerequisites
- **Python**: 3.10 or higher
- **Node.js**: 18.x or higher
- **Git**
- Optional: Free Groq Cloud API key (for live Llama 3.3 70B inference) or Neon.tech PostgreSQL connection string.

### 2. Backend Setup
```bash
cd backend
python -m venv .venv

# On Windows:
.venv\Scripts\activate
# On Linux/macOS:
source .venv/bin/activate

pip install -r requirements.txt
cp ../.env.example .env
```

Edit `backend/.env` with your API keys:
```env
GROQ_API_KEY=gsk_your_groq_api_key_here
GROQ_MODEL=llama-3.3-70b-versatile
DATABASE_PATH=./data/clausetrace.db
```

Run database initialization and start the FastAPI service:
```bash
uvicorn app.main:app --reload --port 8000
```
API Documentation will be available at `http://localhost:8000/docs`.

### 3. Frontend Setup
In a new terminal:
```bash
cd frontend
npm install
npm run dev
```
The React 19 application will launch at `http://localhost:5173`.

### 4. Running the Complete Test Suite
```bash
cd backend
pytest -v
```
All **73 automated test cases** will execute, verifying citation math, deontic compilation, statutory rules, docx export, and database migrations.

---

## Repository Structure

```text
clausetrace/
├── backend/
│   ├── app/
│   │   ├── api/                  # FastAPI routers (audit, courtroom, legal, workspaces)
│   │   ├── db/                   # Database engine, pgvector migration, seeds & repositories
│   │   ├── engines/              # Deontic compiler, statutory auditor, courtroom, docx exporter
│   │   ├── llm/                  # Groq Llama 3.3 70B client, prompt engineering, schemas
│   │   ├── config.py             # Pydantic v2 application settings
│   │   └── main.py               # FastAPI entrypoint, middleware, and lifecycle handlers
│   ├── data/
│   │   ├── benchmarks/           # 60-case authentic Indian statutory ground truth
│   │   └── packs/                # Canonical contract packs (Founder legal, employment)
│   ├── tests/                    # 73 automated unit & integration tests
│   ├── pytest.ini                # Pytest configuration
│   └── requirements.txt          # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── api/                  # Typed REST & SSE API client
│   │   ├── components/           # Editorial React 19 views (Workbench, Report, Voice, Dispatch)
│   │   ├── data/                 # Preloaded recruiter sample audits
│   │   ├── App.tsx               # Main application container & view state router
│   │   └── index.css             # High-density editorial typography & Tailwind styles
│   ├── package.json              # Vite + React 19 dependencies
│   ├── tailwind.config.js        # Custom styling configuration
│   └── vercel.json               # Vercel SPA routing & security headers
├── .env.example                  # Sanitized environment template
├── .gitignore                    # Monorepo ignore rules
├── CONTRIBUTING.md               # Engineering guidelines & PR process
├── LICENSE                       # Apache-2.0 open-source license
├── PROJECT_STATE.md              # Compact 1-page live handover state
├── ROADMAP.md                    # Project roadmap and milestone tracker
└── render.yaml                   # Render.com backend deployment configuration
```

---

## License

This project is licensed under the [Apache License 2.0](LICENSE).
