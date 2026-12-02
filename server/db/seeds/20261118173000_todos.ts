import type { Knex } from 'knex'

export async function seed(knex: Knex): Promise<void> {
  await knex('todos').del()
  await knex('todos').insert([
    { id: 1, task: 'Taste JavaScript', completed: true },
    { id: 2, task: 'Buy a unicorn', completed: false },
  ])
}
