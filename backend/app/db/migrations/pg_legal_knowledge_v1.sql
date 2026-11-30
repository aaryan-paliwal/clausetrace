-- PostgreSQL DDL Migration for ClauseTrace Legal Knowledge Foundation
-- Iteration 2A: Indian Legal Knowledge Subsystem

CREATE TABLE IF NOT EXISTS legal_jurisdictions (
    id VARCHAR(32) PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    jurisdiction_type VARCHAR(32) NOT NULL DEFAULT 'STATE', -- CENTRAL, STATE, UNION_TERRITORY, LOCAL
    parent_jurisdiction_id VARCHAR(32) REFERENCES legal_jurisdictions(id) ON DELETE RESTRICT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS legal_authorities (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    official_url TEXT NOT NULL,
    jurisdiction_id VARCHAR(32) REFERENCES legal_jurisdictions(id) ON DELETE SET NULL,
    authority_type VARCHAR(64) NOT NULL DEFAULT 'LEGISLATIVE', -- LEGISLATIVE, EXECUTIVE, JUDICIAL, GAZETTE
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS legal_sources (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    short_title VARCHAR(128),
    source_type VARCHAR(64) NOT NULL, -- ACT, AMENDMENT_ACT, RULES, REGULATION, GAZETTE_NOTIFICATION, CIRCULAR, ORDER, JUDGMENT
    authority_id VARCHAR(64) REFERENCES legal_authorities(id) ON DELETE SET NULL,
    jurisdiction_id VARCHAR(32) NOT NULL REFERENCES legal_jurisdictions(id) ON DELETE RESTRICT,
    official_url TEXT,
    citation_ref VARCHAR(128),
    publication_date DATE,
    enactment_date DATE,
    effective_from DATE,
    effective_to DATE,
    content_hash VARCHAR(64),
    source_language VARCHAR(16) NOT NULL DEFAULT 'en',
    ingestion_status VARCHAR(32) NOT NULL DEFAULT 'DISCOVERED', -- DISCOVERED, RETRIEVED, PARSED, PENDING_VERIFICATION, VERIFIED, FAILED
    verification_status VARCHAR(32) NOT NULL DEFAULT 'PENDING_VERIFICATION', -- PENDING_VERIFICATION, VERIFIED, REJECTED, SUPERSEDED
    raw_text TEXT,
    metadata_json TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_legal_sources_citation_jurisdiction UNIQUE (citation_ref, jurisdiction_id)
);

CREATE TABLE IF NOT EXISTS legal_source_versions (
    id VARCHAR(64) PRIMARY KEY,
    source_id VARCHAR(64) NOT NULL REFERENCES legal_sources(id) ON DELETE CASCADE,
    version_label VARCHAR(128) NOT NULL,
    version_type VARCHAR(32) NOT NULL DEFAULT 'ORIGINAL', -- ORIGINAL, AMENDED, CONSOLIDATED, REPEALED, NOT_IN_FORCE
    effective_from DATE,
    effective_to DATE,
    amendment_act_id VARCHAR(64) REFERENCES legal_sources(id) ON DELETE SET NULL,
    gazette_ref VARCHAR(255),
    content_hash VARCHAR(64),
    is_current BOOLEAN NOT NULL DEFAULT FALSE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_source_version_label UNIQUE (source_id, version_label)
);

CREATE TABLE IF NOT EXISTS legal_provisions (
    id VARCHAR(64) PRIMARY KEY,
    source_id VARCHAR(64) NOT NULL REFERENCES legal_sources(id) ON DELETE CASCADE,
    version_id VARCHAR(64) REFERENCES legal_source_versions(id) ON DELETE SET NULL,
    jurisdiction_id VARCHAR(32) NOT NULL REFERENCES legal_jurisdictions(id) ON DELETE RESTRICT,
    parent_provision_id VARCHAR(64) REFERENCES legal_provisions(id) ON DELETE SET NULL,
    part VARCHAR(64),
    chapter VARCHAR(64),
    section VARCHAR(32),
    subsection VARCHAR(32),
    clause_letter VARCHAR(32),
    subclause VARCHAR(32),
    rule_number VARCHAR(32),
    schedule_number VARCHAR(32),
    paragraph VARCHAR(32),
    heading TEXT,
    provision_text TEXT NOT NULL,
    citation_key VARCHAR(255),
    effective_from DATE,
    effective_to DATE,
    status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE', -- ACTIVE, REPEALED, AMENDED, NOT_YET_ENFORCED
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS legal_applicability_conditions (
    id VARCHAR(64) PRIMARY KEY,
    provision_id VARCHAR(64) NOT NULL REFERENCES legal_provisions(id) ON DELETE CASCADE,
    condition_type VARCHAR(64) NOT NULL, -- JURISDICTION, ESTABLISHMENT_TYPE, INDUSTRY, EMPLOYEE_CATEGORY, THRESHOLD, DATE_RANGE
    operator VARCHAR(32) NOT NULL DEFAULT 'EQUALS', -- EQUALS, IN, GTE, LTE, EXCLUDES
    condition_value TEXT NOT NULL,
    condition_description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS provision_provenances (
    id VARCHAR(64) PRIMARY KEY,
    provision_id VARCHAR(64) NOT NULL REFERENCES legal_provisions(id) ON DELETE CASCADE,
    source_id VARCHAR(64) NOT NULL REFERENCES legal_sources(id) ON DELETE CASCADE,
    official_uri TEXT NOT NULL,
    source_title VARCHAR(255) NOT NULL,
    issuing_authority VARCHAR(255) NOT NULL,
    document_identifier VARCHAR(128),
    publication_date DATE,
    effective_date DATE,
    version_label VARCHAR(128),
    content_hash VARCHAR(64),
    extraction_method VARCHAR(64) NOT NULL DEFAULT 'MANUAL_CURATED', -- MANUAL_CURATED, OFFICIAL_XML, PDF_PARSER
    source_location_page VARCHAR(64),
    verification_state VARCHAR(32) NOT NULL DEFAULT 'PENDING_VERIFICATION', -- DISCOVERED, RETRIEVED, PARSED, PENDING_VERIFICATION, VERIFIED, REJECTED, SUPERSEDED, FAILED
    verified_by VARCHAR(128),
    verified_at TIMESTAMP WITH TIME ZONE,
    verification_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_provision_provenance UNIQUE (provision_id, source_id)
);

CREATE INDEX IF NOT EXISTS idx_provisions_source ON legal_provisions(source_id);
CREATE INDEX IF NOT EXISTS idx_provisions_jurisdiction ON legal_provisions(jurisdiction_id);
CREATE INDEX IF NOT EXISTS idx_provisions_effective ON legal_provisions(effective_from, effective_to);
CREATE INDEX IF NOT EXISTS idx_sources_jurisdiction ON legal_sources(jurisdiction_id);
CREATE INDEX IF NOT EXISTS idx_sources_hash ON legal_sources(content_hash);

-- Enable pgvector extension for native vector embedding similarity search
CREATE EXTENSION IF NOT EXISTS vector;

-- Workspace and Contract Verification Core Tables
CREATE TABLE IF NOT EXISTS workspaces (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    domain_pack VARCHAR(128),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS documents (
    id VARCHAR(64) PRIMARY KEY,
    workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    filename VARCHAR(255) NOT NULL,
    content_hash VARCHAR(64),
    doc_type VARCHAR(64) DEFAULT 'contract',
    authority_rank INTEGER DEFAULT 1,
    raw_text TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS clauses (
    id VARCHAR(64) PRIMARY KEY,
    doc_id VARCHAR(64) NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    section_number VARCHAR(64),
    heading TEXT,
    text TEXT NOT NULL,
    char_start INTEGER NOT NULL,
    char_end INTEGER NOT NULL,
    embedding vector(384),
    embedding_json TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS deontic_rules (
    id VARCHAR(64) PRIMARY KEY,
    clause_id VARCHAR(64) NOT NULL REFERENCES clauses(id) ON DELETE CASCADE,
    doc_id VARCHAR(64) NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    subject TEXT NOT NULL,
    modality VARCHAR(64) NOT NULL, -- OBLIGATION, PROHIBITION, PERMISSION, POWER, IMMUNITY
    action_category VARCHAR(128) NOT NULL,
    action_summary TEXT NOT NULL,
    conditions_json TEXT,
    exceptions_json TEXT,
    is_override INTEGER DEFAULT 0,
    temporal_scope TEXT,
    numeric_constraint TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS rule_conflicts (
    id VARCHAR(64) PRIMARY KEY,
    workspace_id VARCHAR(64) NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    clause_a_id VARCHAR(64) NOT NULL REFERENCES clauses(id) ON DELETE CASCADE,
    clause_b_id VARCHAR(64) NOT NULL REFERENCES clauses(id) ON DELETE CASCADE,
    conflict_type VARCHAR(64) NOT NULL,
    severity VARCHAR(32) NOT NULL,
    description TEXT NOT NULL,
    is_active INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS counterfactual_patches (
    id VARCHAR(64) PRIMARY KEY,
    conflict_id VARCHAR(64) NOT NULL REFERENCES rule_conflicts(id) ON DELETE CASCADE,
    target_clause_id VARCHAR(64) NOT NULL REFERENCES clauses(id) ON DELETE CASCADE,
    original_text TEXT NOT NULL,
    patched_text TEXT NOT NULL,
    diff_unified TEXT NOT NULL,
    resolution_strategy TEXT NOT NULL,
    verification_status VARCHAR(64) DEFAULT 'VERIFIED_ZERO_REGRESSION',
    new_conflict_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS citation_verifications (
    id VARCHAR(64) PRIMARY KEY,
    verdict_id VARCHAR(64) NOT NULL,
    doc_id VARCHAR(64) NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    clause_id VARCHAR(64) NOT NULL REFERENCES clauses(id) ON DELETE CASCADE,
    exact_quotation TEXT NOT NULL,
    char_start INTEGER NOT NULL,
    char_end INTEGER NOT NULL,
    verification_hash VARCHAR(64) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_clauses_workspace ON clauses(workspace_id);
CREATE INDEX IF NOT EXISTS idx_clauses_doc ON clauses(doc_id);
CREATE INDEX IF NOT EXISTS idx_clauses_offsets ON clauses(doc_id, char_start, char_end);
CREATE INDEX IF NOT EXISTS idx_rules_clause ON deontic_rules(clause_id);
CREATE INDEX IF NOT EXISTS idx_rules_workspace ON deontic_rules(workspace_id);
CREATE INDEX IF NOT EXISTS idx_conflicts_workspace ON rule_conflicts(workspace_id);

