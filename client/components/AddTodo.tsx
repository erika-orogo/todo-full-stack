import { FormEvent, useState } from 'react'

import { useAddTodo } from '../hooks.ts'

// Save a new task when the form is submitted.
function AddTodo() {
  const [task, setTask] = useState('')
  const addTodo = useAddTodo()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmed = task.trim()

    // Don't save an empty task.
    if (trimmed === '') {
      return
    }

    addTodo.mutate(trimmed, {
      onSuccess: () => {
        setTask('')
      },
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="new-todo"
        placeholder="What needs to be done?"
        autoFocus={true}
        value={task}
        onChange={(event) => setTask(event.target.value)}
      />
    </form>
  )
}

export default AddTodo
