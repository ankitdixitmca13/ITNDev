-- =============================================================================
-- ITN DevTech — SELECT functions (fn_)
-- Database: itndevtech_db
-- =============================================================================

-- Contact requests list
CREATE OR REPLACE FUNCTION fn_get_contact_requests(
    p_limit INTEGER DEFAULT 50,
    p_offset INTEGER DEFAULT 0
)
RETURNS TABLE (
    id UUID,
    full_name VARCHAR,
    email VARCHAR,
    phone VARCHAR,
    company_name VARCHAR,
    service VARCHAR,
    message TEXT,
    created_at TIMESTAMPTZ,
    is_active BOOLEAN
)
LANGUAGE sql
STABLE
AS $$
    SELECT
        cr.id,
        cr.full_name,
        cr.email,
        cr.phone,
        cr.company_name,
        cr.service,
        cr.message,
        cr.created_at,
        cr.is_active
    FROM contact_requests cr
    WHERE cr.is_deleted = FALSE
    ORDER BY cr.created_at DESC
    LIMIT GREATEST(COALESCE(p_limit, 50), 1)
    OFFSET GREATEST(COALESCE(p_offset, 0), 0);
$$;

-- Contact request by id
CREATE OR REPLACE FUNCTION fn_get_contact_request_by_id(p_id UUID)
RETURNS TABLE (
    id UUID,
    full_name VARCHAR,
    email VARCHAR,
    phone VARCHAR,
    company_name VARCHAR,
    service VARCHAR,
    message TEXT,
    created_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ,
    is_active BOOLEAN
)
LANGUAGE sql
STABLE
AS $$
    SELECT
        cr.id,
        cr.full_name,
        cr.email,
        cr.phone,
        cr.company_name,
        cr.service,
        cr.message,
        cr.created_at,
        cr.updated_at,
        cr.is_active
    FROM contact_requests cr
    WHERE cr.id = p_id
      AND cr.is_deleted = FALSE;
$$;

-- Consultation requests list
CREATE OR REPLACE FUNCTION fn_get_consultation_requests(
    p_limit INTEGER DEFAULT 50,
    p_offset INTEGER DEFAULT 0
)
RETURNS TABLE (
    id UUID,
    full_name VARCHAR,
    company_name VARCHAR,
    email VARCHAR,
    phone VARCHAR,
    service VARCHAR,
    intent VARCHAR,
    created_at TIMESTAMPTZ,
    is_active BOOLEAN
)
LANGUAGE sql
STABLE
AS $$
    SELECT
        c.id,
        c.full_name,
        c.company_name,
        c.email,
        c.phone,
        c.service,
        c.intent,
        c.created_at,
        c.is_active
    FROM consultation_requests c
    WHERE c.is_deleted = FALSE
    ORDER BY c.created_at DESC
    LIMIT GREATEST(COALESCE(p_limit, 50), 1)
    OFFSET GREATEST(COALESCE(p_offset, 0), 0);
$$;

-- Consultation request by id
CREATE OR REPLACE FUNCTION fn_get_consultation_request_by_id(p_id UUID)
RETURNS TABLE (
    id UUID,
    full_name VARCHAR,
    company_name VARCHAR,
    email VARCHAR,
    phone VARCHAR,
    business_type VARCHAR,
    employees VARCHAR,
    service VARCHAR,
    project_details TEXT,
    budget VARCHAR,
    contact_method VARCHAR,
    meeting_date DATE,
    message TEXT,
    intent VARCHAR,
    created_at TIMESTAMPTZ,
    is_active BOOLEAN
)
LANGUAGE sql
STABLE
AS $$
    SELECT
        c.id,
        c.full_name,
        c.company_name,
        c.email,
        c.phone,
        c.business_type,
        c.employees,
        c.service,
        c.project_details,
        c.budget,
        c.contact_method,
        c.meeting_date,
        c.message,
        c.intent,
        c.created_at,
        c.is_active
    FROM consultation_requests c
    WHERE c.id = p_id
      AND c.is_deleted = FALSE;
$$;

-- Quote requests list
CREATE OR REPLACE FUNCTION fn_get_quote_requests(
    p_limit INTEGER DEFAULT 50,
    p_offset INTEGER DEFAULT 0
)
RETURNS TABLE (
    id UUID,
    full_name VARCHAR,
    company_name VARCHAR,
    email VARCHAR,
    phone VARCHAR,
    service VARCHAR,
    intent VARCHAR,
    created_at TIMESTAMPTZ,
    is_active BOOLEAN
)
LANGUAGE sql
STABLE
AS $$
    SELECT
        q.id,
        q.full_name,
        q.company_name,
        q.email,
        q.phone,
        q.service,
        q.intent,
        q.created_at,
        q.is_active
    FROM quote_requests q
    WHERE q.is_deleted = FALSE
    ORDER BY q.created_at DESC
    LIMIT GREATEST(COALESCE(p_limit, 50), 1)
    OFFSET GREATEST(COALESCE(p_offset, 0), 0);
$$;

-- Quote request by id
CREATE OR REPLACE FUNCTION fn_get_quote_request_by_id(p_id UUID)
RETURNS TABLE (
    id UUID,
    full_name VARCHAR,
    company_name VARCHAR,
    email VARCHAR,
    phone VARCHAR,
    business_type VARCHAR,
    employees VARCHAR,
    service VARCHAR,
    project_details TEXT,
    budget VARCHAR,
    contact_method VARCHAR,
    meeting_date DATE,
    message TEXT,
    intent VARCHAR,
    created_at TIMESTAMPTZ,
    is_active BOOLEAN
)
LANGUAGE sql
STABLE
AS $$
    SELECT
        q.id,
        q.full_name,
        q.company_name,
        q.email,
        q.phone,
        q.business_type,
        q.employees,
        q.service,
        q.project_details,
        q.budget,
        q.contact_method,
        q.meeting_date,
        q.message,
        q.intent,
        q.created_at,
        q.is_active
    FROM quote_requests q
    WHERE q.id = p_id
      AND q.is_deleted = FALSE;
$$;

-- Newsletter email existence check
CREATE OR REPLACE FUNCTION fn_newsletter_email_exists(p_email VARCHAR)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM newsletter_subscribers n
        WHERE LOWER(n.email) = LOWER(TRIM(p_email))
          AND n.is_deleted = FALSE
    );
$$;

-- Newsletter subscribers list
CREATE OR REPLACE FUNCTION fn_get_newsletter_subscribers(
    p_limit INTEGER DEFAULT 50,
    p_offset INTEGER DEFAULT 0
)
RETURNS TABLE (
    id UUID,
    email VARCHAR,
    source VARCHAR,
    created_at TIMESTAMPTZ,
    is_active BOOLEAN
)
LANGUAGE sql
STABLE
AS $$
    SELECT
        n.id,
        n.email,
        n.source,
        n.created_at,
        n.is_active
    FROM newsletter_subscribers n
    WHERE n.is_deleted = FALSE
    ORDER BY n.created_at DESC
    LIMIT GREATEST(COALESCE(p_limit, 50), 1)
    OFFSET GREATEST(COALESCE(p_offset, 0), 0);
$$;
