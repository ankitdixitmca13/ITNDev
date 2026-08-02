# API Layer (Phase 4+)

Versioned under `/api/v1`.

| Method | Path |
|--------|------|
| GET | `/api/v1/health` |
| POST | `/api/v1/contact` |
| POST | `/api/v1/consultation` |
| POST | `/api/v1/quote` |
| POST | `/api/v1/newsletter` |

Legacy `/api/*` paths temporarily redirect (307) to `/api/v1/*`.

Every JSON response includes top-level `requestId` (also `X-Request-ID`).

## Docs

- Swagger: `/docs`
- ReDoc: `/redoc`
