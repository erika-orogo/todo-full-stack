import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'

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

// The tick circle sits in the left padding. Clicks further right are on the words.
function clickedTheText(event: MouseEvent<HTMLLabelElement>) {
  return event.nativeEvent.offsetX > 60
}

// Put the cursor in the edit box when it opens.
function focusEdit(element: HTMLInputElement | null) {
  element?.focus()
}

function App() {
  const todosQuery = useTodos()
  const toggleTodo = useToggleTodo()
  const deleteTodo = useDeleteTodo()
  const updateTodo = useUpdateTodo()
  const [filter, setFilter] = useState<Filter>(getFilter)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [draft, setDraft] = useState('')
  // Escape closes the box, and the blur that follows should not save.
  const skipSave = useRef(false)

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

  // Open the text box for this todo.
  function startEditing(id: number, task: string) {
    setEditingId(id)
    setDraft(task)
  }

  function stopEditing() {
    setEditingId(null)
    setDraft('')
  }

  // Save the new text. An empty text deletes the todo.
  function saveEditing(id: number) {
    const trimmed = draft.trim()
    const current = todos.find((todo) => todo.id === id)

    if (trimmed === '') {
      deleteTodo.mutate(id)
    } else if (current && current.task !== trimmed) {
      updateTodo.mutate({ id, data: { task: trimmed } })
    }

    stopEditing()
  }

  function handleEditKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.currentTarget.blur()
    }

    if (event.key === 'Escape') {
      skipSave.current = true
      stopEditing()
      event.currentTarget.blur()
    }
  }

  function handleEditBlur(id: number) {
    if (skipSave.current) {
      skipSave.current = false
      return
    }

    // Blur can happen after editing has already closed.
    if (editingId !== id) {
      return
    }

    saveEditing(id)
  }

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
          <label htmlFor="toggle-all">
            <span className="visually-hidden">Mark all as complete</span>
          </label>
          <ul className="todo-list">
            {visibleTodos.map((todo) => (
              <li
                key={todo.id}
                className={
                  [
                    todo.completed ? 'completed' : '',
                    editingId === todo.id ? 'editing' : '',
                  ]
                    .filter(Boolean)
                    .join(' ') || undefined
                }
              >
                <div className="view">
                  <input
                    id={`todo-${todo.id}`}
                    className="toggle"
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo.mutate(todo.id)}
                    onKeyDown={(event) => {
                      // Enter opens the text box. Space still ticks the box.
                      if (event.key === 'Enter') {
                        event.preventDefault()
                        startEditing(todo.id, todo.task)
                      }
                    }}
                  />
                  <label
                    htmlFor={`todo-${todo.id}`}
                    onClick={(event) => {
                      // A click on the words should not tick the box.
                      if (clickedTheText(event)) {
                        event.preventDefault()
                      }
                    }}
                    onDoubleClick={(event) => {
                      if (clickedTheText(event)) {
                        startEditing(todo.id, todo.task)
                      }
                    }}
                  >
                    {todo.task}
                  </label>
                  <button
                    className="destroy"
                    type="button"
                    aria-label="Delete"
                    onClick={() => deleteTodo.mutate(todo.id)}
                  ></button>
                </div>
                <input
                  className="edit"
                  value={editingId === todo.id ? draft : todo.task}
                  onChange={(event) => setDraft(event.target.value)}
                  onBlur={() => handleEditBlur(todo.id)}
                  onKeyDown={(event) => handleEditKeyDown(event)}
                  ref={editingId === todo.id ? focusEdit : undefined}
                />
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
