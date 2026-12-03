import express from 'express'
import * as Path from 'node:path'

import todosRouter from './routes/todos.ts'

const server = express()

server.use(express.json())

// All todo routes live under /api/v1/todos.
server.use('/api/v1/todos', todosRouter)

if (process.env.NODE_ENV === 'production') {
  server.use(express.static(Path.resolve('public')))
  server.use('/assets', express.static(Path.resolve('./dist/assets')))
  server.get('*', (req, res) => {
    res.sendFile(Path.resolve('./dist/index.html'))
  })
}

export default server
