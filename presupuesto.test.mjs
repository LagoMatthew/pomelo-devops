import test from 'node:test'
import assert from 'node:assert/strict'
import { validate } from './server/domain.mjs'

test('El presupuesto de un proyecto admite 0.5 horas como minimo', () => {
  // Probamos ambos lados del limite sin necesitar acceso a PostgreSQL.
  const project = { id: 'p1', name: 'Proyecto de prueba', color: '#17658a' }
  const data = budget => ({ projects: [{ ...project, budget }], sessions: [] })
  assert.equal(validate(data(0.5)), undefined)
  assert.match(validate(data(0.49)), /presupuesto/i)
})
