import * as fs from 'node:fs'
import * as Path from 'node:path'

import connection from './db/connection.ts'
import config from './db/knexfile.js'
import server from './server.ts'

const PORT = process.env.PORT || 3000

// Create the production database, then start listening.
async function start() {
  if (process.env.NODE_ENV === 'production') {
    const filename = config.production.connection.filename

    fs.mkdirSync(Path.dirname(filename), { recursive: true })
    await connection.migrate.latest()

    // Seed only when the table is empty, so a refresh keeps new tasks.
    const existing = await connection('todos').first()

    if (!existing) {
      await connection.seed.run()
    }
  }

  server.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log('API server listening on port', PORT)
  })
}

start()
