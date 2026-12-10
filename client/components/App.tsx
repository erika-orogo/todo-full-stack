import AddTodo from './AddTodo.tsx'
import { useDeleteTodo, useTodos, useToggleTodo } from '../hooks.ts'

function App() {
  const todosQuery = useTodos()
  const toggleTodo = useToggleTodo()
  const deleteTodo = useDeleteTodo()

  const todos = todosQuery.data ?? []
  const itemsLeft = todos.filter((todo) => !todo.completed).length
  const itemLabel = itemsLeft === 1 ? 'item' : 'items'

  return (
    <>
      <header className="header">
        <h1>todos</h1>
        <AddTodo />
      </header>
      {/* The list stays hidden until there is at least one todo. */}
      {todos.length > 0 && (
        <section className="main">
          <input id="toggle-all" className="toggle-all" type="checkbox" />
          <label htmlFor="toggle-all">Mark all as complete</label>
          <ul className="todo-list">
            {todos.map((todo) => (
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
          {/* Filters do not change the list yet. */}
          <ul className="filters">
            <li>
              <a className="selected" href="#/">
                All
              </a>
            </li>
            <li>
              <a href="#/active">Active</a>
            </li>
            <li>
              <a href="#/completed">Completed</a>
            </li>
          </ul>
          {todos.some((todo) => todo.completed) && (
            <button className="clear-completed" type="button">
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
