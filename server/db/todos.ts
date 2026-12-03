import connection from './connection.ts'

// what a todo looks like when we read it
export interface Todo {
  id: number
  task: string
  completed: boolean
}

// the parts of a todo we can change
export interface TodoData {
  task: string
  completed: boolean
}

// get every todo
// db = connection means use the normal database
export async function getTodos(db = connection): Promise<Todo[]> {
  const todos = await db('todos').select()

  // sqlite saves true/false as 1 and 0, so turn them into booleans
  return todos.map((todo) => ({
    id: todo.id,
    task: todo.task,
    completed: Boolean(todo.completed),
  }))
}

// add a new task. completed starts as false in the table
export async function addTodo(task: string, db = connection): Promise<Todo> {
  const [id] = await db('todos').insert({ task })
  return { id, task, completed: false }
}

// change the task text, completed, or both
// returns how many rows changed
export async function updateTodo(
  id: number,
  data: Partial<TodoData>,
  db = connection,
): Promise<number> {
  return db('todos').where({ id }).update(data)
}

// delete one todo by its id
export async function deleteTodo(id: number, db = connection): Promise<number> {
  return db('todos').where({ id }).delete()
}

// flip a todo between done and not done
export async function toggleTodo(id: number, db = connection): Promise<number> {
  const todo = await db('todos').where({ id }).first()

  // nothing to flip if that id is not in the table
  if (!todo) {
    return 0
  }

  return db('todos')
    .where({ id })
    .update({ completed: !todo.completed })
}
