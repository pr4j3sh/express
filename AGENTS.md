# AGENTS.md

Express API template. The entire app is the single file `index.js` — it is both entrypoint and app. Default branch is `master`.

## Commands

- `npm run dev` — dev server via `nodemon --env-file=.env .` (auto-reload).
- `npm start` — `node .`. No test script; none exists.
- No lint, typecheck, or build step exists; there is nothing to run for verification beyond starting the server.

## Env setup (required)

- Copy `.env.example` to `.env` before running; `.env` is gitignored. Node's `--env-file` **errors** (`node: /path: not found`) if the file is missing, so `npm run dev` fails without it.
- Node `--env-file` does **not** expand `${VAR}` references; `ORIGINS` in `.env` must be a concrete URL, not a template string. The example already uses concrete values.
- Config is read from env in `index.js` (`PORT`, `HOSTNAME`, `ORIGINS`) with fallback defaults (5000, `127.0.0.1`, `http://127.0.0.1:5000`), so `npm start` works without `.env`.

## Conventions

- All middleware (CORS, logging, rate limit, async wrapper, not-found, error handler) comes from the `exhandlers` package, not express. Add new endpoints inside `index.js` between the middleware stack and `server.use(notFoundHandler)`.
- Handlers must respond with the repo's JSON envelope: `{ message, error, data }` (see the `/` route and git history "fix: response structure").
- Default wiring already applied in `index.js`: JSON body parser, `corsHandler(origins)`, `logHandler` via `streamHandler(logger)`, and `rateLimitHandler({ windowMs: 10*60*1000, limit: 100 })`.
