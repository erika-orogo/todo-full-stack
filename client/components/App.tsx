import { useEffect, useState } from 'react'

import AddTodo from './AddTodo.tsx'
import { useDeleteTodo, useTodos, useToggleTodo, useUpdateTodo } from '../hooks.ts'

type Filter = 'all' | 'active' | 'completed'

// All, Active, or Completed, based on the link in the address bar.
function getFilter(): Filter {
  if (window.location.hash === '#/active') {
    return 'active'
  }

  if (window.location.hash === '#/completed') {
    return 'completed'
  }

  return 'all'
}

function App() {
  const todosQuery = useTodos()
  const toggleTodo = useToggleTodo()
  const deleteTodo = useDeleteTodo()
  const updateTodo = useUpdateTodo()
  const [filter, setFilter] = useState<Filter>(getFilter)

  // Keep the filter in step with the address bar.
  useEffect(() => {
    function onHashChange() {
      setFilter(getFilter())
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const todos = todosQuery.data ?? []
  const itemsLeft = todos.filter((todo) => !todo.completed).length
  const itemLabel = itemsLeft === 1 ? 'item' : 'items'

  // Show every todo, only the ones still to do, or only the finished ones.
  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active') {
      return !todo.completed
    }

    if (filter === 'completed') {
      return todo.completed
    }

    return true
  })

  // Delete every todo that is already done.
  function clearCompleted() {
    todos
      .filter((todo) => todo.completed)
      .forEach((todo) => deleteTodo.mutate(todo.id))
  }

  const allCompleted = todos.length > 0 && todos.every((todo) => todo.completed)

  // Mark every todo done, or not done if they already all are.
  function toggleAll() {
    const completed = !allCompleted

    todos
      .filter((todo) => todo.completed !== completed)
      .forEach((todo) => {
        updateTodo.mutate({ id: todo.id, data: { completed } })
      })
  }

  return (
    <>
      <header className="header">
        <h1>todos</h1>
        <AddTodo />
      </header>
      {/* The list stays hidden until there is at least one todo. */}
      {todos.length > 0 && (
        <section className="main">
          <input
            id="toggle-all"
            className="toggle-all"
            type="checkbox"
            checked={allCompleted}
            onChange={toggleAll}
          />
          <label htmlFor="toggle-all">Mark all as complete</label>
          <ul className="todo-list">
            {visibleTodos.map((todo) => (
              <li
                key={todo.id}
                className={todo.completed ? 'completed' : undefined}
              >
                <div className="view">
                  <input
                    id={`todo-${todo.id}`}
                    className="toggle"
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo.mutate(todo.id)}
                  />
                  <label htmlFor={`todo-${todo.id}`}>{todo.task}</label>
                  <button
                    className="destroy"
                    type="button"
                    aria-label="Delete"
                    onClick={() => deleteTodo.mutate(todo.id)}
                  ></button>
                </div>
                {/* Double-click editing comes later. */}
                <input className="edit" defaultValue={todo.task} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {todos.length > 0 && (
        <footer className="footer">
          <span className="todo-count">
            <strong>{itemsLeft}</strong> {itemLabel} left
          </span>
          <ul className="filters">
            <li>
              <a
                className={filter === 'all' ? 'selected' : undefined}
                href="#/"
              >
                All
              </a>
            </li>
            <li>
              <a
                className={filter === 'active' ? 'selected' : undefined}
                href="#/active"
              >
                Active
              </a>
            </li>
            <li>
              <a
                className={filter === 'completed' ? 'selected' : undefined}
                href="#/completed"
              >
                Completed
              </a>
            </li>
          </ul>
          {todos.some((todo) => todo.completed) && (
            <button
              className="clear-completed"
              type="button"
              onClick={clearCompleted}
            >
              Clear completed
            </button>
          )}
        </footer>
      )}
      {todosQuery.isError && <p>Could not load todos.</p>}
    </>
  )
}

export default App
