# ITNDev_API

FastAPI backend for the ITN DevTech website. Independent of ChatPilot.

## Stack

- Python 3.12
- FastAPI + Uvicorn
- SQLAlchemy (async) + asyncpg
- PostgreSQL `itndevtech_db` (existing server)

## Local

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

## Docker

Built from the solution root (no Postgres container):

```bash
docker compose up --build backend
```

Configure `DATABASE_URL` in `.env`. See the root [README](../README.md).
