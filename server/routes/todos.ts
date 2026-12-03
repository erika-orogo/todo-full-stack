import { Router } from 'express'

import * as db from '../db/todos.ts'

const router = Router()

// GET /api/v1/todos.
router.get('/', async (req, res) => {
  try {
    const todos = await db.getTodos()
    res.json(todos)
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    res.sendStatus(500)
  }
})

// POST /api/v1/todos { task: "buy milk" }.
router.post('/', async (req, res) => {
  const task = req.body?.task

  // Don't save an empty task.
  if (typeof task !== 'string' || task.trim() === '') {
    res.status(400).json({ message: 'task is required' })
    return
  }

  try {
    const todo = await db.addTodo(task.trim())
    res.status(201).json(todo)
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    res.sendStatus(500)
  }
})

// PATCH /api/v1/todos/:id/toggle.
// This has to come before /:id so "toggle" is not treated as an id.
router.patch('/:id/toggle', async (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id)) {
    res.status(400).json({ message: 'id must be a number' })
    return
  }

  try {
    const updated = await db.toggleTodo(id)

    // 0 means that todo was not in the table.
    if (updated === 0) {
      res.sendStatus(404)
      return
    }

    res.sendStatus(204)
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    res.sendStatus(500)
  }
})

// PATCH /api/v1/todos/:id { task?, completed? }.
router.patch('/:id', async (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id)) {
    res.status(400).json({ message: 'id must be a number' })
    return
  }

  const data: { task?: string; completed?: boolean } = {}

  if (typeof req.body?.task === 'string') {
    data.task = req.body.task
  }

  if (typeof req.body?.completed === 'boolean') {
    data.completed = req.body.completed
  }

  // Nothing useful was sent.
  if (data.task === undefined && data.completed === undefined) {
    res.status(400).json({ message: 'nothing to update' })
    return
  }

  try {
    const updated = await db.updateTodo(id, data)

    if (updated === 0) {
      res.sendStatus(404)
      return
    }

    res.sendStatus(204)
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    res.sendStatus(500)
  }
})

// DELETE /api/v1/todos/:id.
router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id)) {
    res.status(400).json({ message: 'id must be a number' })
    return
  }

  try {
    const deleted = await db.deleteTodo(id)

    if (deleted === 0) {
      res.sendStatus(404)
      return
    }

    res.sendStatus(204)
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    res.sendStatus(500)
  }
})

export default router
