# Database Layer — ITN DevTech (Phase 1)

**Status:** Database layer complete. Waiting for approval before Repository / API work.

## Database

- **Name:** `itndevtech_db`
- **Host:** VPS PostgreSQL (from `.env`)
- **Independent of ChatPilot** — does not use `chatpilot_db` or ChatPilot tables

## Apply order

```bash
psql -h $POSTGRES_HOST -p $POSTGRES_PORT -U $POSTGRES_USER -d itndevtech_db -f sql/001_tables.sql
psql -h $POSTGRES_HOST -p $POSTGRES_PORT -U $POSTGRES_USER -d itndevtech_db -f sql/002_functions.sql
psql -h $POSTGRES_HOST -p $POSTGRES_PORT -U $POSTGRES_USER -d itndevtech_db -f sql/003_procedures.sql
```

## Tables

| Table | Purpose |
|-------|---------|
| `contact_requests` | Contact form submissions |
| `consultation_requests` | Consultation / proposal requests |
| `quote_requests` | Custom quote requests |
| `newsletter_subscribers` | Newsletter emails |

Every table includes: `id`, `created_at`, `updated_at`, `created_by`, `updated_by`, `is_active`, `is_deleted`.

## Functions (`fn_`)

- `fn_set_updated_at` (trigger helper)
- `fn_get_contact_requests` / `fn_get_contact_request_by_id`
- `fn_get_consultation_requests` / `fn_get_consultation_request_by_id`
- `fn_get_quote_requests` / `fn_get_quote_request_by_id`
- `fn_get_newsletter_subscribers`
- `fn_newsletter_email_exists`

## Procedures (`sp_`)

- `sp_create_contact_request` / `sp_soft_delete_contact_request`
- `sp_create_consultation_request` / `sp_soft_delete_consultation_request`
- `sp_create_quote_request` / `sp_soft_delete_quote_request`
- `sp_subscribe_newsletter` / `sp_unsubscribe_newsletter`

## Naming

- Tables/columns: `snake_case`
- Indexes: `idx_`
- Check constraints: `ck_`
- Unique: `uq_`
- SELECT: `fn_`
- INSERT/UPDATE/DELETE: `sp_`
