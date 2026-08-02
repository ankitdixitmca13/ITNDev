# ITNDev_UI

React (Vite) marketing website for ITN DevTech.

## Stack

- React 19
- Vite 8
- Tailwind CSS
- Axios → `ITNDev_API` only (`VITE_API_URL`)

## Local

```bash
npm install
cp .env.example .env
npm run dev
```

## Docker

Built from the solution root:

```bash
docker compose up --build frontend
```

See the root [README](../README.md) for full production setup.
