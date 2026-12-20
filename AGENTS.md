# Splitwise Web — Agent Instructions

Monorepo containing the full-stack Splitwise Web app:
- `backend/` — Node.js 18+, Express 4, TypeScript (ESM), Mongoose 8, Swagger YAML docs (see `backend/AGENTS.md`)
- `frontend/` — React 18, Vite 5, MUI v5, Axios, Formik + Yup (see `frontend/AGENTS.md`)

## Commands (run from repo root)

- Install both packages: `npm run install:all`
- Run dev servers (separate terminals): `npm run dev:backend` and `npm run dev:frontend`
- Build both: `npm run build` (`npm run build:backend`, `npm run build:frontend`)
- Lint both: `npm run lint` (`npm run lint:backend`, `npm run lint:frontend`)

## Cross-Stack Contracts

- **API base path:** Backend mounts all routes under `/api/v1` (`backend/src/routes/index.ts`).
- **Local ports:** Backend uses `PORT` from `backend/.env` (Docker/dev convention: `4002`, code fallback: `3000`); Frontend Vite dev server runs on `6002`.
- **Frontend → Backend URL:** Set via `VITE_BACKEND_BASE_URL` in `frontend/.env` (must include `/api/v1`, e.g., `http://localhost:4002/api/v1`).
- **CORS allowlist:** Hardcoded in `backend/src/server.ts`. Update it if adding a new frontend origin/port.
- **Auth header:** Frontend sends `Authorization: token <jwt>`; backend (`backend/src/utils/apiAuthentication.ts`) extracts the second whitespace-separated token.

## Rules

- Never commit `.env` files or secrets. Whenever you add or rename an env var, update the matching `.env.example` file.
- Whenever you add or change a backend endpoint, update the matching YAML spec in `backend/docs/swagger-docs/` and check callers in `frontend/src/api/`.
- Run `npm run lint` and `npm run build` before finishing any non-trivial change.
