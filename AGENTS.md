@promptkit/

# AGENTS.md

## Project Overview

todo-full-stack is an open-ended full-stack exercise where students build a complete Todo application from the database up to the UI. Unlike other challenges with pre-built routes or stubs, students design the schema and implement every layer themselves.

**Key Technologies:**
- **Frontend**: React, TypeScript, Vite, TanStack Query (React Query), SCSS
- **Backend**: Node.js, Express.js, TypeScript, Knex.js, SQLite3
- **Testing**: Vitest

**Architecture:**
- `client/`: React SPA — `App.tsx` and `AddTodo.tsx` are minimal scaffolds
- `server/`: Express backend — `server.ts` has no routes yet; students add them
- API base path: (student-defined, typically `/api/v1/todos`)

## Building and Running

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run knex migrate:latest` | Run database migrations |
| `npm run knex seed:run` | Seed database with initial data |
| `npm run dev` | Start client (`http://localhost:5173`) and server (`http://localhost:3000`) |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm test -- --run` | Run all tests once |
| `npm run lint` | Check code with ESLint |
| `npm run format` | Format code with Prettier |

**Important:** Always use `npm run dev`. Opening `index.html` directly won't load TypeScript.

## Development Conventions

- **Code Style**: ESLint (`@devacademy/eslint-config`) and Prettier enforce consistent style.
- **Testing**: Vitest. Students are encouraged to test their API routes with Vitest/Supertest and DB functions independently.
- **Design reference**: `public/designs/index.html` shows the expected UI layout with class names and element structure to follow.

## Architecture Decisions

- **Full-stack from scratch**: Unlike other challenges, there are no pre-built route files or DB stubs. Students create `server/routes/todos.ts`, `server/db/todos.ts`, and migrations from nothing — the README provides the task list but no code.
- **`server.ts` is bare**: The existing `server.ts` only sets up `express.json()` and static production serving. Students must import and mount their own router.
- **`AddTodo.tsx` is a minimal stub**: The input element is rendered but has no state, no `onChange`, and no submit handler — students implement the full interactive component.
- **App.tsx has empty sections**: The `<section className="main">` and `<footer className="footer">` are empty — students add the todo list and filtering UI.
- **TanStack Query for data fetching**: The project is pre-configured with React Query. Students should use `useQuery` for listing todos and `useMutation` for add/update/delete operations.
- **SCSS for styling**: The project uses SCSS; class names in the design template use TodoMVC conventions (`.main`, `.footer`, `.new-todo`, `.todo-list`, `.toggle`, etc.).

## Key Conventions

- Follow the design template in `public/designs/index.html` for class names and HTML structure.
- DB functions live in `server/db/todos.ts`; route handlers live in `server/routes/todos.ts`.
- Route file must be imported and mounted in `server/server.ts` with `server.use('/api/v1/todos', todosRouter)`.
- Migrations go in `server/db/migrations/`; seeds go in `server/db/seeds/`.
- `server/db/connection.ts` exports the Knex connection — import it in `server/db/todos.ts`.
- **Note:** This is a pedagogical project with intentionally strict TypeScript, ESLint, and Prettier rules. These enforce industry best practices — follow them exactly.

## Potential Pitfalls

- **No routes means nothing works**: `server.ts` has no API routes. Students must create a routes file and mount it — the server will return 404 for all API calls until then.
- **Schema design is open-ended**: The README suggests including task details, priority, and a completed boolean — but students choose the exact column names. TypeScript types in `models/` (if created) should match the schema.
- **TanStack Query cache invalidation**: After a mutation (add/update/delete), `queryClient.invalidateQueries({ queryKey: ['todos'] })` must be called to refetch the list — forgetting this causes stale UI.
- **`AddTodo` has no state**: The input renders but nothing happens on typing or pressing Enter — students must add `useState`, an `onChange` handler, and a submission mechanism (`onKeyDown` or a form `onSubmit`).
- **Migrations must be run before seeding**: Running `seed:run` before `migrate:latest` will fail — the table does not exist yet.
- **CORS not needed**: Both client and server run on different ports in dev, but Vite proxies `/api` requests to the server via `vite.config.js` — no CORS configuration is required.

## Related Documentation

- [README.md](README.md): Project requirements, design reference link, and step-by-step task list.
- [AGENTS.md](AGENTS.md): Shared AI context file — source of truth for all agent briefings.
- [CLAUDE.md](CLAUDE.md): Claude Code context (imports AGENTS.md; may include tutoring guidelines if used in educational settings).
- [GEMINI.md](GEMINI.md): Gemini AI context (self-contained copy of this file's content).
- [todo-full-stack-solution](../todo-full-stack-solution/): Reference implementation.

## PromptKit Quick Reference
- Review the available artefacts when the student requests them:
  - Protocol: `promptkit/protocols/setup.md` — instructions for updating these CLI briefings.
  - Workflow: `promptkit/workflows/tutor.md` — guide for tutoring/explanation sessions.
  - Workflow: `promptkit/workflows/reflect.md` — guide for documenting outcomes and next steps.
- Student notes live in `promptkit/notes/`; The table in `progress-journal.md` is main place to update with reflections. Instructor Activities are in `promptkit/activities/` (read-only).
- When new workflows arrive, expect additional files under `promptkit/workflows/`.
