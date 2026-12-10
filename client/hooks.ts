import {
  useMutation,
  useQuery,
  useQueryClient,
  type MutationFunction,
} from '@tanstack/react-query'

import * as api from './apis/todos.ts'

// React Query stores the list under this name.
const todosKey = ['todos']

// Load every todo.
export function useTodos() {
  return useQuery({
    queryKey: todosKey,
    queryFn: api.getTodos,
  })
}

// Run a change, then ask React Query to load the list again.
function useTodoMutation<TVariables>(
  mutationFn: MutationFunction<unknown, TVariables>,
) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todosKey })
    },
  })
}

// Add a task, then reload the list.
export function useAddTodo() {
  return useTodoMutation((task: string) => api.addTodo(task))
}

// Change a todo, then reload the list.
export function useUpdateTodo() {
  return useTodoMutation(
    ({ id, data }: { id: number; data: api.TodoUpdate }) =>
      api.updateTodo(id, data),
  )
}

// Delete a todo, then reload the list.
export function useDeleteTodo() {
  return useTodoMutation((id: number) => api.deleteTodo(id))
}

// Flip done or not done, then reload the list.
export function useToggleTodo() {
  return useTodoMutation((id: number) => api.toggleTodo(id))
}
