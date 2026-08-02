-- =============================================================================
-- ITN DevTech — Mutation stored procedures (sp_)
-- Database: itndevtech_db
-- INSERT / UPDATE / DELETE only via sp_
-- =============================================================================

-- Create contact request
CREATE OR REPLACE PROCEDURE sp_create_contact_request(
    IN p_full_name VARCHAR,
    IN p_email VARCHAR,
    IN p_phone VARCHAR,
    IN p_company_name VARCHAR,
    IN p_service VARCHAR,
    IN p_message TEXT,
    IN p_created_by UUID DEFAULT NULL,
    INOUT p_id UUID DEFAULT NULL
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO contact_requests (
        full_name,
        email,
        phone,
        company_name,
        service,
        message,
        created_by
    )
    VALUES (
        TRIM(p_full_name),
        LOWER(TRIM(p_email)),
        NULLIF(TRIM(COALESCE(p_phone, '')), ''),
        NULLIF(TRIM(COALESCE(p_company_name, '')), ''),
        NULLIF(TRIM(COALESCE(p_service, '')), ''),
        TRIM(p_message),
        p_created_by
    )
    RETURNING id INTO p_id;
END;
$$;

-- Soft-delete contact request
CREATE OR REPLACE PROCEDURE sp_soft_delete_contact_request(
    IN p_id UUID,
    IN p_updated_by UUID DEFAULT NULL
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE contact_requests
    SET
        is_deleted = TRUE,
        is_active = FALSE,
        updated_by = p_updated_by,
        updated_at = NOW()
    WHERE id = p_id
      AND is_deleted = FALSE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'contact_request not found: %', p_id
            USING ERRCODE = 'P0002';
    END IF;
END;
$$;

-- Create consultation request
CREATE OR REPLACE PROCEDURE sp_create_consultation_request(
    IN p_full_name VARCHAR,
    IN p_company_name VARCHAR,
    IN p_email VARCHAR,
    IN p_phone VARCHAR,
    IN p_business_type VARCHAR,
    IN p_employees VARCHAR,
    IN p_service VARCHAR,
    IN p_project_details TEXT,
    IN p_budget VARCHAR,
    IN p_contact_method VARCHAR,
    IN p_meeting_date DATE,
    IN p_message TEXT,
    IN p_intent VARCHAR,
    IN p_created_by UUID DEFAULT NULL,
    INOUT p_id UUID DEFAULT NULL
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO consultation_requests (
        full_name,
        company_name,
        email,
        phone,
        business_type,
        employees,
        service,
        project_details,
        budget,
        contact_method,
        meeting_date,
        message,
        intent,
        created_by
    )
    VALUES (
        TRIM(p_full_name),
        TRIM(p_company_name),
        LOWER(TRIM(p_email)),
        TRIM(p_phone),
        NULLIF(TRIM(COALESCE(p_business_type, '')), ''),
        NULLIF(TRIM(COALESCE(p_employees, '')), ''),
        TRIM(p_service),
        TRIM(p_project_details),
        NULLIF(TRIM(COALESCE(p_budget, '')), ''),
        NULLIF(TRIM(COALESCE(p_contact_method, '')), ''),
        p_meeting_date,
        NULLIF(TRIM(COALESCE(p_message, '')), ''),
        COALESCE(NULLIF(TRIM(COALESCE(p_intent, '')), ''), 'consultation'),
        p_created_by
    )
    RETURNING id INTO p_id;
END;
$$;

-- Soft-delete consultation request
CREATE OR REPLACE PROCEDURE sp_soft_delete_consultation_request(
    IN p_id UUID,
    IN p_updated_by UUID DEFAULT NULL
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE consultation_requests
    SET
        is_deleted = TRUE,
        is_active = FALSE,
        updated_by = p_updated_by,
        updated_at = NOW()
    WHERE id = p_id
      AND is_deleted = FALSE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'consultation_request not found: %', p_id
            USING ERRCODE = 'P0002';
    END IF;
END;
$$;

-- Create quote request
CREATE OR REPLACE PROCEDURE sp_create_quote_request(
    IN p_full_name VARCHAR,
    IN p_company_name VARCHAR,
    IN p_email VARCHAR,
    IN p_phone VARCHAR,
    IN p_business_type VARCHAR,
    IN p_employees VARCHAR,
    IN p_service VARCHAR,
    IN p_project_details TEXT,
    IN p_budget VARCHAR,
    IN p_contact_method VARCHAR,
    IN p_meeting_date DATE,
    IN p_message TEXT,
    IN p_intent VARCHAR,
    IN p_created_by UUID DEFAULT NULL,
    INOUT p_id UUID DEFAULT NULL
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO quote_requests (
        full_name,
        company_name,
        email,
        phone,
        business_type,
        employees,
        service,
        project_details,
        budget,
        contact_method,
        meeting_date,
        message,
        intent,
        created_by
    )
    VALUES (
        TRIM(p_full_name),
        NULLIF(TRIM(COALESCE(p_company_name, '')), ''),
        LOWER(TRIM(p_email)),
        TRIM(p_phone),
        NULLIF(TRIM(COALESCE(p_business_type, '')), ''),
        NULLIF(TRIM(COALESCE(p_employees, '')), ''),
        TRIM(p_service),
        TRIM(p_project_details),
        NULLIF(TRIM(COALESCE(p_budget, '')), ''),
        NULLIF(TRIM(COALESCE(p_contact_method, '')), ''),
        p_meeting_date,
        NULLIF(TRIM(COALESCE(p_message, '')), ''),
        COALESCE(NULLIF(TRIM(COALESCE(p_intent, '')), ''), 'quote'),
        p_created_by
    )
    RETURNING id INTO p_id;
END;
$$;

-- Soft-delete quote request
CREATE OR REPLACE PROCEDURE sp_soft_delete_quote_request(
    IN p_id UUID,
    IN p_updated_by UUID DEFAULT NULL
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE quote_requests
    SET
        is_deleted = TRUE,
        is_active = FALSE,
        updated_by = p_updated_by,
        updated_at = NOW()
    WHERE id = p_id
      AND is_deleted = FALSE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'quote_request not found: %', p_id
            USING ERRCODE = 'P0002';
    END IF;
END;
$$;

-- Subscribe newsletter (handles duplicate)
CREATE OR REPLACE PROCEDURE sp_subscribe_newsletter(
    IN p_email VARCHAR,
    IN p_source VARCHAR DEFAULT 'website',
    IN p_created_by UUID DEFAULT NULL,
    INOUT p_id UUID DEFAULT NULL,
    INOUT p_status VARCHAR DEFAULT NULL
)
LANGUAGE plpgsql
AS $$
DECLARE
    v_existing UUID;
BEGIN
    SELECT n.id
    INTO v_existing
    FROM newsletter_subscribers n
    WHERE LOWER(n.email) = LOWER(TRIM(p_email))
      AND n.is_deleted = FALSE
    LIMIT 1;

    IF v_existing IS NOT NULL THEN
        p_id := v_existing;
        p_status := 'duplicate';
        RETURN;
    END IF;

    INSERT INTO newsletter_subscribers (
        email,
        source,
        created_by
    )
    VALUES (
        LOWER(TRIM(p_email)),
        COALESCE(NULLIF(TRIM(COALESCE(p_source, '')), ''), 'website'),
        p_created_by
    )
    RETURNING id INTO p_id;

    p_status := 'created';
END;
$$;

-- Soft-delete / unsubscribe newsletter
CREATE OR REPLACE PROCEDURE sp_unsubscribe_newsletter(
    IN p_email VARCHAR,
    IN p_updated_by UUID DEFAULT NULL
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE newsletter_subscribers
    SET
        is_deleted = TRUE,
        is_active = FALSE,
        updated_by = p_updated_by,
        updated_at = NOW()
    WHERE LOWER(email) = LOWER(TRIM(p_email))
      AND is_deleted = FALSE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'newsletter subscriber not found: %', p_email
            USING ERRCODE = 'P0002';
    END IF;
END;
$$;
