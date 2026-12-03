import connection from './connection.ts'

// What a todo looks like when we read it.
export interface Todo {
  id: number
  task: string
  completed: boolean
}

// The parts of a todo we can change.
export interface TodoData {
  task: string
  completed: boolean
}

// Get every todo.
// Use the normal database unless a test passes another one.
export async function getTodos(db = connection): Promise<Todo[]> {
  const todos = await db('todos').select()

  // Sqlite saves true/false as 1 and 0, so turn them into booleans.
  return todos.map((todo) => ({
    id: todo.id,
    task: todo.task,
    completed: Boolean(todo.completed),
  }))
}

// Add a new task. Completed starts as false in the table.
export async function addTodo(task: string, db = connection): Promise<Todo> {
  const [id] = await db('todos').insert({ task })
  return { id, task, completed: false }
}

// Change the task text, completed, or both.
// Returns how many rows changed.
export async function updateTodo(
  id: number,
  data: Partial<TodoData>,
  db = connection,
): Promise<number> {
  return db('todos').where({ id }).update(data)
}

// Delete one todo by its id.
export async function deleteTodo(id: number, db = connection): Promise<number> {
  return db('todos').where({ id }).delete()
}

// Flip a todo between done and not done.
export async function toggleTodo(id: number, db = connection): Promise<number> {
  const todo = await db('todos').where({ id }).first()

  // Nothing to flip if that id is not in the table.
  if (!todo) {
    return 0
  }

  return db('todos')
    .where({ id })
    .update({ completed: !todo.completed })
}
