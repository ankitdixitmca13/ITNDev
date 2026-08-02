-- =============================================================================
-- ITN DevTech Website — Database First Schema (Phase 1)
-- Database: itndevtech_db
-- Independent of ChatPilot. Do NOT share ChatPilot tables.
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- -----------------------------------------------------------------------------
-- Utility: keep updated_at current on row changes
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION fn_set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

-- =============================================================================
-- TABLE: contact_requests
-- =============================================================================
CREATE TABLE IF NOT EXISTS contact_requests (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name       VARCHAR(200) NOT NULL,
    email           VARCHAR(320) NOT NULL,
    phone           VARCHAR(50),
    company_name    VARCHAR(200),
    service         VARCHAR(200),
    message         TEXT NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by      UUID NULL,
    updated_by      UUID NULL,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    is_deleted      BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT ck_contact_requests_full_name_not_blank
        CHECK (LENGTH(TRIM(full_name)) > 0),
    CONSTRAINT ck_contact_requests_email_not_blank
        CHECK (LENGTH(TRIM(email)) > 0),
    CONSTRAINT ck_contact_requests_message_not_blank
        CHECK (LENGTH(TRIM(message)) > 0)
);

CREATE INDEX IF NOT EXISTS idx_contact_requests_email
    ON contact_requests (email)
    WHERE is_deleted = FALSE;

CREATE INDEX IF NOT EXISTS idx_contact_requests_created_at
    ON contact_requests (created_at DESC)
    WHERE is_deleted = FALSE;

CREATE INDEX IF NOT EXISTS idx_contact_requests_is_active
    ON contact_requests (is_active)
    WHERE is_deleted = FALSE;

DROP TRIGGER IF EXISTS trg_contact_requests_updated_at ON contact_requests;
CREATE TRIGGER trg_contact_requests_updated_at
    BEFORE UPDATE ON contact_requests
    FOR EACH ROW
    EXECUTE FUNCTION fn_set_updated_at();

-- =============================================================================
-- TABLE: consultation_requests
-- =============================================================================
CREATE TABLE IF NOT EXISTS consultation_requests (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name           VARCHAR(200) NOT NULL,
    company_name        VARCHAR(200) NOT NULL,
    email               VARCHAR(320) NOT NULL,
    phone               VARCHAR(50) NOT NULL,
    business_type       VARCHAR(120),
    employees           VARCHAR(80),
    service             VARCHAR(200) NOT NULL,
    project_details     TEXT NOT NULL,
    budget              VARCHAR(120),
    contact_method      VARCHAR(80),
    meeting_date        DATE,
    message             TEXT,
    intent              VARCHAR(80),
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by          UUID NULL,
    updated_by          UUID NULL,
    is_active           BOOLEAN NOT NULL DEFAULT TRUE,
    is_deleted          BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT ck_consultation_requests_full_name_not_blank
        CHECK (LENGTH(TRIM(full_name)) > 0),
    CONSTRAINT ck_consultation_requests_company_name_not_blank
        CHECK (LENGTH(TRIM(company_name)) > 0),
    CONSTRAINT ck_consultation_requests_email_not_blank
        CHECK (LENGTH(TRIM(email)) > 0),
    CONSTRAINT ck_consultation_requests_phone_not_blank
        CHECK (LENGTH(TRIM(phone)) > 0),
    CONSTRAINT ck_consultation_requests_service_not_blank
        CHECK (LENGTH(TRIM(service)) > 0),
    CONSTRAINT ck_consultation_requests_project_details_not_blank
        CHECK (LENGTH(TRIM(project_details)) > 0)
);

CREATE INDEX IF NOT EXISTS idx_consultation_requests_email
    ON consultation_requests (email)
    WHERE is_deleted = FALSE;

CREATE INDEX IF NOT EXISTS idx_consultation_requests_created_at
    ON consultation_requests (created_at DESC)
    WHERE is_deleted = FALSE;

CREATE INDEX IF NOT EXISTS idx_consultation_requests_service
    ON consultation_requests (service)
    WHERE is_deleted = FALSE;

CREATE INDEX IF NOT EXISTS idx_consultation_requests_is_active
    ON consultation_requests (is_active)
    WHERE is_deleted = FALSE;

DROP TRIGGER IF EXISTS trg_consultation_requests_updated_at ON consultation_requests;
CREATE TRIGGER trg_consultation_requests_updated_at
    BEFORE UPDATE ON consultation_requests
    FOR EACH ROW
    EXECUTE FUNCTION fn_set_updated_at();

-- =============================================================================
-- TABLE: quote_requests
-- =============================================================================
CREATE TABLE IF NOT EXISTS quote_requests (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name           VARCHAR(200) NOT NULL,
    company_name        VARCHAR(200),
    email               VARCHAR(320) NOT NULL,
    phone               VARCHAR(50) NOT NULL,
    business_type       VARCHAR(120),
    employees           VARCHAR(80),
    service             VARCHAR(200) NOT NULL,
    project_details     TEXT NOT NULL,
    budget              VARCHAR(120),
    contact_method      VARCHAR(80),
    meeting_date        DATE,
    message             TEXT,
    intent              VARCHAR(80) DEFAULT 'quote',
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by          UUID NULL,
    updated_by          UUID NULL,
    is_active           BOOLEAN NOT NULL DEFAULT TRUE,
    is_deleted          BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT ck_quote_requests_full_name_not_blank
        CHECK (LENGTH(TRIM(full_name)) > 0),
    CONSTRAINT ck_quote_requests_email_not_blank
        CHECK (LENGTH(TRIM(email)) > 0),
    CONSTRAINT ck_quote_requests_phone_not_blank
        CHECK (LENGTH(TRIM(phone)) > 0),
    CONSTRAINT ck_quote_requests_service_not_blank
        CHECK (LENGTH(TRIM(service)) > 0),
    CONSTRAINT ck_quote_requests_project_details_not_blank
        CHECK (LENGTH(TRIM(project_details)) > 0)
);

CREATE INDEX IF NOT EXISTS idx_quote_requests_email
    ON quote_requests (email)
    WHERE is_deleted = FALSE;

CREATE INDEX IF NOT EXISTS idx_quote_requests_created_at
    ON quote_requests (created_at DESC)
    WHERE is_deleted = FALSE;

CREATE INDEX IF NOT EXISTS idx_quote_requests_service
    ON quote_requests (service)
    WHERE is_deleted = FALSE;

CREATE INDEX IF NOT EXISTS idx_quote_requests_is_active
    ON quote_requests (is_active)
    WHERE is_deleted = FALSE;

DROP TRIGGER IF EXISTS trg_quote_requests_updated_at ON quote_requests;
CREATE TRIGGER trg_quote_requests_updated_at
    BEFORE UPDATE ON quote_requests
    FOR EACH ROW
    EXECUTE FUNCTION fn_set_updated_at();

-- =============================================================================
-- TABLE: newsletter_subscribers
-- =============================================================================
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email           VARCHAR(320) NOT NULL,
    source          VARCHAR(120) DEFAULT 'website',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by      UUID NULL,
    updated_by      UUID NULL,
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    is_deleted      BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT uq_newsletter_subscribers_email UNIQUE (email),
    CONSTRAINT ck_newsletter_subscribers_email_not_blank
        CHECK (LENGTH(TRIM(email)) > 0)
);

CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_email
    ON newsletter_subscribers (email)
    WHERE is_deleted = FALSE AND is_active = TRUE;

CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_created_at
    ON newsletter_subscribers (created_at DESC)
    WHERE is_deleted = FALSE;

CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_is_active
    ON newsletter_subscribers (is_active)
    WHERE is_deleted = FALSE;

DROP TRIGGER IF EXISTS trg_newsletter_subscribers_updated_at ON newsletter_subscribers;
CREATE TRIGGER trg_newsletter_subscribers_updated_at
    BEFORE UPDATE ON newsletter_subscribers
    FOR EACH ROW
    EXECUTE FUNCTION fn_set_updated_at();
