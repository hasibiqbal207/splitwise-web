# Frontend Agent Instructions

## Stack & Commands

- React 18, Vite 5 (`vite.config.js`, dev port `6002`), MUI v5, Axios, Formik + Yup, React Router v6, Chart.js.
- `npm run dev` — starts Vite on `http://localhost:6002`.
- `npm run build` — builds production bundle into `dist/`.
- `npm run lint` — runs ESLint v8 (`eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0`).
- `npm run preview` — previews the production build locally.

## Code Structure

- `src/api/` — Axios clients (`authentication.api.js`, `group.api.js`, `expense.api.js`) reading `import.meta.env.VITE_BACKEND_BASE_URL` and reading JWT from `localStorage.getItem("profile")`.
- `src/services/` — higher-level service wrappers over `src/api/`.
- `src/components/` — feature folders (`dashboard`, `expense`, `groups`, `layouts`, `login`, `profile`, `registration`).
- `src/config/`, `src/theme/`, `src/utils/` — app config, MUI theme/overrides, utilities.

## Rules

- This app runs and builds via **Vite** (ignore `react-scripts` still listed in `package.json`).
- All browser-exposed env vars must start with `VITE_` and be documented in `frontend/.env.example`.
- Keep touched files clean under ESLint (`npx eslint <file>`); full-repo `npm run lint` currently has pre-existing errors.
- No `test` script is configured yet (even though `@testing-library/*` is installed).
