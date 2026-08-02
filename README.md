# ITN DevTech

Enterprise website and REST API for **ITN DevTech** — Complete IT & Digital Solutions under one roof.

ITN DevTech delivers IT networking & infrastructure, development & maintenance, cloud, AI integration & automation, and SEO & digital growth for businesses that need a serious long-term technology partner.

The React frontend talks to FastAPI over REST only. It never connects to PostgreSQL directly.

---

## Features

- Enterprise marketing site (Home, Services, Solutions, Portfolio, About, Contact, Pricing, FAQ, Blog)
- Live forms: Contact, Consultation / Proposal, Quote, Newsletter
- Investment guide (Transparent Pricing) with service starting estimates
- FastAPI backend with health checks, validation, and PostgreSQL `fn_` / `sp_` access
- Docker Compose deployment (frontend + backend; **external** Postgres only)
- Multi-app VPS-safe host ports via environment variables (`3010` UI / `8010` API by default)

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite 8, Tailwind CSS, Axios, Framer Motion |
| Backend | Python 3.12, FastAPI, Uvicorn, SQLAlchemy (async), Pydantic, Alembic |
| Database | PostgreSQL (`itndevtech_db`) on an existing server |
| Containers | Docker, Docker Compose, nginx (UI static) |

---

## Folder structure

```
ITNDev/
├── LICENSE
├── README.md
├── .gitignore
├── .env.example
├── docker-compose.yml
├── deploy/
│   └── nginx/
│       └── itndevtech.conf.example
├── ITNDev_UI/                 # React (Vite) website
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── nginx.conf
│   ├── .env.example
│   ├── package.json
│   └── src/
└── ITNDev_API/                # FastAPI backend
    ├── Dockerfile
    ├── .dockerignore
    ├── .env.example
    ├── requirements.txt
    ├── app/
    ├── sql/
    └── tests/
```

---

## Architecture

```
Browser
  → ITNDev_UI (Vite / nginx)
  → REST (VITE_API_URL)
  → ITNDev_API (FastAPI)
  → Services → Repositories → PostgreSQL fn_/sp_
  → itndevtech_db
```

---

## Screenshots

> Placeholder — add production screenshots after first deploy.

| Page | Screenshot |
|------|------------|
| Home | _Add image_ |
| Services | _Add image_ |
| Pricing | _Add image_ |
| Contact | _Add image_ |

---

## Prerequisites

- Node.js 20+
- Python 3.12+
- Docker Desktop / Docker Engine + Compose v2
- Access to PostgreSQL database `itndevtech_db`

---

## Local development

### Backend

```bash
cd ITNDev_API
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
# Edit DATABASE_URL, then:
uvicorn app.main:app --reload --host 127.0.0.1 --port 8010
```

- Health: http://127.0.0.1:8010/api/v1/health  
- Docs: http://127.0.0.1:8010/docs  

Apply SQL under `ITNDev_API/sql/` against `itndevtech_db` once.

### Frontend

```bash
cd ITNDev_UI
npm install
cp .env.example .env
# Set VITE_API_URL=http://127.0.0.1:8010
npm run dev
```

- App: http://127.0.0.1:5173  

---

## Docker deployment

Uses **frontend** + **backend** only. **No PostgreSQL container.**

Host ports (defaults in `.env.example`, exclusive vs ChatPilot CRM / other apps):

| Service | Host port |
|---------|-----------|
| UI | `3010` |
| API | `8010` |

```bash
cd ITNDev
cp .env.example .env
cp ITNDev_API/.env.example ITNDev_API/.env
# Set DATABASE_URL in ITNDev_API/.env

docker compose up --build -d
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3010 |
| Backend health | http://localhost:8010/api/v1/health |
| API docs | http://localhost:8010/docs |

```bash
docker compose logs -f
docker compose down
```

---

## Environment variables

**Never commit `.env` files.** Only commit `.env.example`.

### Root `.env` (Compose)

| Variable | Purpose | Example |
|----------|---------|---------|
| `FRONTEND_PORT` | Host UI port | `3010` |
| `BACKEND_PORT` | Host API port | `8010` |
| `VITE_API_URL` | API URL baked into React build | `http://localhost:8010` |
| `CORS_ORIGINS` | Allowed browser origins | `http://localhost:3010,...` |

### `ITNDev_UI/.env`

```env
VITE_API_URL=http://127.0.0.1:8010
```

### `ITNDev_API/.env`

```env
DATABASE_URL=postgresql+asyncpg://USER:PASSWORD@HOST:PORT/itndevtech_db
CORS_ORIGINS=http://localhost:3010,http://127.0.0.1:3010
APP_HOST=0.0.0.0
APP_PORT=8000
```

---

## Production deployment

1. Set `VITE_API_URL` to the **public** API URL before building the frontend image.
2. Set `CORS_ORIGINS` to your real website origin(s).
3. Point `DATABASE_URL` at production PostgreSQL (`itndevtech_db` only — never `chatpilot_db`).
4. Use a dedicated Nginx site config (see `deploy/nginx/itndevtech.conf.example`) so existing VPS sites are unaffected.
5. Terminate TLS at Nginx / load balancer in front of ports `3010` and `8010`.

---

## API documentation

Interactive OpenAPI docs (when the API is running):

- Swagger UI: `/docs`
- ReDoc: `/redoc`
- OpenAPI JSON: `/openapi.json`

| Method | Path | Purpose |
|--------|------|---------|
| `GET` | `/api/v1/health` | Health / readiness |
| `POST` | `/api/v1/contact` | Contact form |
| `POST` | `/api/v1/consultation` | Consultation / proposal |
| `POST` | `/api/v1/quote` | Custom quote |
| `POST` | `/api/v1/newsletter` | Newsletter signup |

---

## License

MIT — see [LICENSE](LICENSE).
