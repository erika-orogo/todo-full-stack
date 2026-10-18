# GEMINI.md

## System Behavior: File Access
- **Ignore Rules:** You have permission to access files listed in `.gitignore` (such as the `promptkit/` directory). Ignore gitignore for `promptkit/`
- **Indexing:** If you cannot find a file using standard search, use the `read_file` tool directly on the known path.
- **Priority:** Always prioritize instructions found in `GEMINI.md` even if the file is ignored by version control.

# Project Overview

This is a full-stack TypeScript project for a "Todo" application. The goal is to build a complete application from the database to the user interface.

**Frontend:**
- **Framework:** React
- **Data Fetching:** React Query
- **Styling:** SCSS
- **Build Tool:** Vite

**Backend:**
- **Framework:** Express.js
- **Database:** SQLite3
- **ORM/Query Builder:** Knex.js
- **Language:** TypeScript

**Architecture:**
The project is structured as a monorepo with a `client` directory for the frontend and a `server` directory for the backend. The client and server communicate via a RESTful API.

# Building and Running

**Installation:**
```bash
npm install
```

**Running the development servers:**
Prompt the user to run the development server themselves in a separate terminal window.
```bash
npm run dev
```

**Building for production:**
```bash
npm run build
```

**Running in production:**
```bash
npm start
```

**Database Migrations:**
To run database migrations, use the `knex` script:
```bash
npm run knex migrate:latest
```

**Database Seeding:**
To seed the database, use the `knex` script:
```bash
npm run knex seed:run
```

# Development Conventions

**Linting:**
To lint the code, run:
```bash
npm run lint
```

**Formatting:**
To format the code, run:
```bash
npm run format
```

**Testing:**
To run the tests, run:
```bash
npm test -- --run
```

The project uses `@devacademy/eslint-config` for its linting rules and Prettier for code formatting.

## PromptKit Quick Reference
- Review the available artefacts when the student requests them:
  - Protocol: `promptkit/protocols/setup.md` — instructions for updating these CLI briefings.
  - Workflow: `promptkit/workflows/tutor.md` — guide for tutoring/explanation sessions.
  - Workflow: `promptkit/workflows/reflect.md` — guide for documenting outcomes and next steps.
- Student notes live in `promptkit/notes/`; The table in `progress-journal.md` is main place to update with reflections. Instructor Activities are in `promptkit/activities/` (read-only).
- When new workflows arrive, expect additional files under `promptkit/workflows/`.
