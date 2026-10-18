# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

---

## Student Exercises

This is a build-from-scratch challenge — there are no stubs to fill in. Students create all layers from nothing, guided by the README task list:

**Backend (create these files):**
- `server/db/migrations/<timestamp>_create_todos.ts` — design and write the todos table schema (at minimum: `id`, `task`, `completed`)
- `server/db/seeds/<timestamp>_todos.ts` — insert sample tasks
- `server/db/todos.ts` — Knex query functions: `getTodos()`, `addTodo(task)`, `updateTodo(id, data)`, `deleteTodo(id)`, `toggleTodo(id)`
- `server/routes/todos.ts` — Express router with GET, POST, PATCH, DELETE handlers calling `db` functions
- Mount the router in `server/server.ts`: `server.use('/api/v1/todos', todosRouter)`

**Frontend (extend these files):**
- `client/components/AddTodo.tsx` — add state, `onChange`, and submit handler (Enter key or form submit); call a `useMutation` add hook
- `client/components/App.tsx` — add `useQuery` to fetch todos; render a todo list in `<section className="main">`; add filtering/completion UI in `<footer className="footer">`
- `client/api.ts` (create) — `superagent` or `fetch` functions matching each backend route
- `client/hooks.ts` (create) — TanStack Query hooks: `useTodos()`, `useAddTodo()`, `useUpdateTodo()`, `useDeleteTodo()`

**Stretch:**
- Add priority or due-date columns to the schema (via a new migration)
- Filter todos by completion status (All / Active / Completed)
- Clear completed todos button

## Tutoring Guidelines

- Follow the `promptkit/workflows/tutor.md` workflow for explanation sessions.
- Ask questions that move students toward the answer rather than stating it.
- The README's step order (database → API → React component → API client → React Query) is a good guide — encourage students to complete and test each layer before moving to the next.
- When a student is stuck on the schema, ask: "What information does a todo need? Which of those would you store vs derive?"
- When a student is stuck on React Query, point them to the `query-em-all` challenge as a reference for `useQuery` and `useMutation` patterns.
- Do not implement entire files on behalf of the student — ask them to describe the operation in plain English first, then guide them to the relevant Knex or React Query docs.
