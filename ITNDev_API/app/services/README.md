# Service Layer (Phase 3)

Services own **business logic** only.

- Talk only to repositories
- Never call PostgreSQL directly
- Never return HTTP / JSON

## Files

```
app/services/
  exceptions.py
  validation.py
  contact_service.py
  consultation_service.py
  quote_service.py
  newsletter_service.py
```

## Exceptions

- `BusinessValidationError`
- `DuplicateRecordError`
- `InvalidRequestError`

## Tests

```bash
cd ITNDev_API
.\.venv\Scripts\python.exe -m pytest tests\test_services.py -v
```

**Status:** Service layer complete. Waiting for approval before FastAPI routes.
