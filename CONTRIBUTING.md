# Contributing to ClauseTrace

Thank you for your interest in contributing to ClauseTrace. This document details engineering standards, local development workflows, and testing expectations.

---

## 1. Development Principles

- **Citation Verification Guarantee**: Every extracted clause must preserve exact `char_start` and `char_end` character offsets. The slice `raw_text[char_start:char_end]` must match the clause text byte-for-byte.
- **Statutory Ground Truth**: Legal audit rules must cite recognized statutes (e.g., Indian Contract Act 1872, Central Labour Codes 2025/2026, Bharatiya Nyaya Sanhita 2023) or Supreme Court precedents.
- **Fail-Safe Retrieval**: Queries outside the evidence scope must return `NOT_COVERED` with `confidence_score = 0.0` rather than speculative answers.
- **Deterministic Modality**: Contract rules must map cleanly to deontic logic categories (`OBLIGATION`, `PROHIBITION`, `PERMISSION`, `CONDITION`, `EXCEPTION`).

---

## 2. Setting Up Your Environment

### Prerequisites
- Python 3.10+
- Node.js 18+ and npm
- PostgreSQL 15+ with `pgvector` extension (optional; SQLite fallback enabled by default)

### Backend Setup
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

### Frontend Setup
```bash
cd frontend
npm install
```

---

## 3. Running Verification & Tests

### Backend Tests
Ensure all unit tests pass before opening a pull request:
```bash
cd backend
pytest
```

To run a specific test suite:
```bash
pytest tests/test_citation_verification.py
pytest tests/test_statutory_audit.py
pytest tests/test_docx_exporter.py
pytest tests/test_pg_migration.py
```

### Frontend Typechecking & Production Build
```bash
cd frontend
npm run build
```

---

## 4. Submitting Pull Requests

1. Create a descriptive branch: `git checkout -b feat/statutory-rule-enhancement`
2. Write unit tests covering new rules or components under `backend/tests/` or `frontend/src/`.
3. Verify that zero secrets, local paths, or generated database dumps are tracked.
4. Open a pull request with a clear description of the legal logic, performance benchmarks, and test coverage.
