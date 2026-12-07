import request from 'superagent'

// One todo from the API.
export interface Todo {
  id: number
  task: string
  completed: boolean
}

// The parts of a todo we can change.
export interface TodoUpdate {
  task?: string
  completed?: boolean
}

// Vite forwards /api to the server.
const rootUrl = new URL('/api/v1/todos', document.baseURI)

// Ask the server for every todo.
export async function getTodos(): Promise<Todo[]> {
  const response = await request.get(rootUrl.toString())
  return response.body as Todo[]
}

// Send a new task to the server.
export async function addTodo(task: string): Promise<Todo> {
  const response = await request.post(rootUrl.toString()).send({ task })
  return response.body as Todo
}

// Change a todo's text, completed, or both.
export async function updateTodo(id: number, data: TodoUpdate): Promise<void> {
  await request.patch(`${rootUrl}/${id}`).send(data)
}

// Flip a todo between done and not done.
export async function toggleTodo(id: number): Promise<void> {
  await request.patch(`${rootUrl}/${id}/toggle`)
}

// Delete one todo.
export async function deleteTodo(id: number): Promise<void> {
  await request.delete(`${rootUrl}/${id}`)
}
