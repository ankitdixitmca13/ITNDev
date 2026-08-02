# Repository Layer (Phase 2)

Repositories are the **only** Python layer that talks to PostgreSQL.

- INSERT / UPDATE / DELETE → `CALL sp_...`
- SELECT → `SELECT * FROM fn_...`

## Files

```
app/repositories/
  base_repository.py
  contact_repository.py
  consultation_repository.py
  quote_repository.py
  newsletter_repository.py
  records.py
```

## Methods

| Repository | Methods |
|------------|---------|
| ContactRepository | `create`, `get_by_id`, `get_all`, `soft_delete` |
| ConsultationRepository | `create`, `get_by_id`, `get_all`, `soft_delete` |
| QuoteRepository | `create`, `get_by_id`, `get_all`, `soft_delete` |
| NewsletterRepository | `subscribe`, `unsubscribe`, `exists`, `get_all` |

## Tests

```bash
cd ITNDev_API
.\.venv\Scripts\python.exe -m pytest tests\test_repositories.py -v
```

**Status:** Repository layer complete. Waiting for approval before Service layer.
