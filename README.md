# Todo Full Stack ✅

**A full-stack todo app.** You can add, edit, complete and delete tasks, filter them, and clear finished ones. Your todos are saved on the server, so they're still there after a refresh.

I built it on my own at Dev Academy Aotearoa, working through every layer: the database, the API, the API client and the React UI.

**🔗 Live site:** [erika-orogo-todos.onrender.com](https://erika-orogo-todos.onrender.com/)

## Features

- Add, edit, tick off and delete todos
- Double-click a todo to edit it
- Filter by All, Active or Completed (the filter is kept in the URL)
- Mark every todo done or not done at once
- Clear all completed todos
- Works with a keyboard, with fixes from WAVE accessibility checks

## How it works

- **Client:** React and TypeScript, with TanStack Query hooks (`useTodos`, `useAddTodo`, `useUpdateTodo`, `useToggleTodo`, `useDeleteTodo`) calling the API through Superagent.
- **API:** an Express REST API under `/api/v1/todos`, with `GET`, `POST`, `PATCH /:id`, `PATCH /:id/toggle` and `DELETE /:id`.
- **Database:** Knex with SQLite, using a single `todos` table (`id`, `task`, `completed`).
- **Deployment:** hosted on Render. When the server starts in production, it runs the migrations and only seeds the database if it's empty, so new todos aren't wiped on a restart.

## What I built

- **Database:** a `todos` table with a migration, seed data and database functions to read and change tasks.
- **API:** routes to list, add, update, toggle and delete todos, tested with Postman.
- **Client:** API functions and React Query hooks that load and refresh the list after every change.
- **UI:** a live todo list with add, tick, edit and delete, plus filters, toggle-all and clear completed.
- **Accessibility:** a labelled input, a submit button, darker text for contrast, and keyboard support to tick, edit and delete todos.
- **Deployment:** deployed to Render, with production database setup so todos survive restarts.

## What I learned

This was my first time building every part of an app on my own. Starting with the database and working up helped me see how a todo gets from SQLite to the screen and back. The tricky part was deploying. On Render my todos disappeared after a refresh, until I changed the server to only add the sample todos when the database is empty.

## What I'd improve next

1. **Add automated tests** for the database functions, the API routes and the main components, using Vitest, Supertest and Testing Library.
2. **Add due dates and priorities,** so todos can be sorted by what matters most.

## Tech stack

- **Frontend:** React, TypeScript, TanStack Query, Sass
- **Backend:** Node.js, Express, Knex.js, SQLite
- **Tools:** Vite, Postman, ESLint, Prettier, Render, Git and GitHub

## Run it locally

You'll need [Node.js](https://nodejs.org/).

```bash
git clone https://github.com/erika-orogo/todo-full-stack.git
cd todo-full-stack
npm install
npm run knex migrate:latest
npm run knex seed:run
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Credits

Built from a Dev Academy Aotearoa challenge. The page design is based on the [TodoMVC](https://todomvc.com/) template by Sindre Sorhus.
