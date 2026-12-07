import AddTodo from './AddTodo.tsx'

function App() {
  return (
    <>
      <header className="header">
        <h1>todos</h1>
        <AddTodo />
      </header>
      {/* The list. Hidden later when there are no todos. */}
      <section className="main">
        <input id="toggle-all" className="toggle-all" type="checkbox" />
        <label htmlFor="toggle-all">Mark all as complete</label>
        <ul className="todo-list">
          {/* A finished todo gets the class "completed". */}
          <li className="completed">
            <div className="view">
              <input
                id="todo-1"
                className="toggle"
                type="checkbox"
                defaultChecked={true}
              />
              <label htmlFor="todo-1">Taste JavaScript</label>
              <button className="destroy" type="button"></button>
            </div>
            <input className="edit" defaultValue="Taste JavaScript" />
          </li>
          <li>
            <div className="view">
              <input id="todo-2" className="toggle" type="checkbox" />
              <label htmlFor="todo-2">Buy a unicorn</label>
              <button className="destroy" type="button"></button>
            </div>
            <input className="edit" defaultValue="Buy a unicorn" />
          </li>
        </ul>
      </section>
      {/* The count and filters. One sample task is still to do. */}
      <footer className="footer">
        <span className="todo-count">
          <strong>1</strong> item left
        </span>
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
        <button className="clear-completed" type="button">
          Clear completed
        </button>
      </footer>
    </>
  )
}

export default App
