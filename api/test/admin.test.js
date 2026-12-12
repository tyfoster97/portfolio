const { test } = require('node:test')
const assert = require('node:assert/strict')
const db = require('../src/db/connection')
let connections = 0
db.connectToDatabase = async () => { connections++ }
const About = require('../src/models/About')
const { save } = require('../src/functions/admin')
const id = '123456789012345678901234'
const payload = { name: 'Skills', items: ['React'], updatedAt: null }
function request(kind, body, roles, edit = true) {
  const headers = new Headers({ 'Content-Type': 'application/json' })
  if (roles) headers.set('x-ms-client-principal',
    Buffer.from(JSON.stringify({ userId: 'owner', userRoles: roles })).toString('base64'))
  return { method: edit ? 'PUT' : 'POST', params: { kind, id: edit ? id : undefined },
    headers, json: async () => body }
}
test('anonymous and ordinary members cannot write', async () => {
  for (const roles of [null, ['authenticated']]) {
    assert.equal((await save(request('about', payload, roles))).status, 403)
  }
  assert.equal(connections, 0)
})
test('rejects nested objects and unsafe links before accessing the database', async () => {
  const bad = { ...payload, items: [{}] }
  assert.equal((await save(request('about', bad, ['admin']))).status, 400)
  const project = { ...payload, start: '2024-01-01', skills: [], description: [], demoUrl: 'javascript:void(0)' }
  assert.equal((await save(request('projects', project, ['admin']))).status, 400)
  assert.equal(connections, 0)
})
test('updates one version and rejects stale changes', async t => {
  let record = { _id: id, ...payload }
  t.mock.method(About, 'findOneAndUpdate', (query, changes) => ({
    lean: async () => {
      assert.deepEqual(query, { _id: id, updatedAt: null })
      if (record.updatedAt !== null) return null
      record = { ...record, ...changes.$set, updatedAt: new Date().toISOString() }
      return record
    },
  }))
  const edit = request('about', { ...payload, name: 'Tools' }, ['admin'])
  assert.equal((await save(edit)).jsonBody.name, 'Tools')
  assert.equal((await save(edit)).status, 409)
})
test('creates an About category with a server-assigned key', async t => {
  t.mock.method(About, 'create', async values => ({ toObject: () => values }))
  const result = await save(request('about', payload, ['admin'], false))
  assert.equal(result.status, 201)
  assert.ok(result.jsonBody.category)
})
