# Backend Agent Instructions

## Stack & Commands

- Node.js 18+, Express 4, TypeScript ESM (`tsconfig.json`), Mongoose 8, JWT (`jsonwebtoken` + `bcrypt`), Winston/Morgan, Swagger UI.
- `npm run dev` — runs `nodemon` (`NODE_ENV=development ts-node-esm src/server.ts`).
- `npm run build` — cleans `dist/`, runs `NODE_ENV=production tsc`, copies `docs/swagger-docs/` into `dist/docs/`.
- `npm run prod` — runs `node ./dist/src/server.js`.
- `npm run lint` — runs ESLint v9 with TypeScript flat config (`eslint.config.js`) across `src/` and `config/`.
- `npm run format` — formats `.ts` files via Prettier (note: `npm test` is currently a placeholder until tests are added).

## Code Structure

- `src/server.ts` — Express setup, CORS allowlist, `/api/v1` mount, Swagger mount.
- `src/routes/` — route definitions (`/auth`, `/user`, `/group`, `/expense`); `/group` and `/expense` are guarded by `validateToken`.
- `src/controllers/`, `src/services/`, `src/models/` — request handlers, business logic, Mongoose schemas.
- `src/middlewares/`, `src/utils/` — logging and JWT auth helpers (`apiAuthentication.ts`).
- `config/` — DB (`database.config.ts`), logger (`logger.config.ts`), Swagger loader (`swagger.config.ts`).
- `docs/swagger-docs/` — modular OpenAPI YAML files merged at startup by `config/swagger.config.ts` and served at `/api-docs` and `/docs.json`.

## Rules

- **ESM imports:** Always include `.js` extensions on relative imports in `.ts` files (e.g., `import routes from "./routes/index.js";`), required by `"type": "module"` + `moduleResolution: "node"`.
- **Env vars:** Document any new env var in `backend/.env.example` (`MONGODB_URL`, `PORT`, `ACCESS_TOKEN_SECRET`, `DISABLE_API_AUTH`).
- **API docs:** Update the relevant YAML file under `docs/swagger-docs/` whenever routes or payloads change (and register any new YAML file in `config/swagger.config.ts`).
