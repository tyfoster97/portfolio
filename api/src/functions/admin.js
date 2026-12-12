const { app } = require('@azure/functions')
const { connectToDatabase } = require('../db/connection')
const Project = require('../models/Project')
const About = require('../models/About')
const { randomUUID } = require('node:crypto')

function hasAdminRole(request) {
  try {
    const encoded = request.headers.get('x-ms-client-principal')
    const user = JSON.parse(Buffer.from(encoded, 'base64').toString('utf8'))
    return Boolean(user.userId && Array.isArray(user.userRoles) && user.userRoles.includes('admin'))
  } catch {
    return false
  }
}

function plainText(value, field) {
  if (typeof value !== 'string' || !value.trim() || value.length > 4000) {
    throw new Error('Enter valid text for ' + field + '.')
  }
  return value.trim()
}

function lines(value, field) {
  if (!Array.isArray(value) || value.length > 100) throw new Error('Invalid ' + field + ' list.')
  return value.map(item => plainText(item, field))
}

function date(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      new Date(value).toJSON()?.slice(0, 10) !== value) throw new Error('Enter a valid date.')
  return value
}

function url(value) {
  if (!value) return ''
  const link = new URL(plainText(value, 'link'))
  if (!['https:', 'http:'].includes(link.protocol)) throw new Error('Use an HTTP or HTTPS link.')
  return link.href
}

function fields(kind, data) {
  const name = plainText(data.name, 'name')
  if (kind === 'about') return { name, items: lines(data.items, 'items') }
  const start = date(data.start)
  const end = data.end ? date(data.end) : null
  if (end && end < start) throw new Error('End date must follow start date.')
  return { name, start, end, description: lines(data.description, 'description'),
    skills: lines(data.skills, 'skills'), sourceUrl: url(data.sourceUrl),
    demoUrl: url(data.demoUrl), imageUrl: url(data.imageUrl) }
}

const failure = (status, error) => ({ status, jsonBody: { error } })

async function save(request, context) {
  if (!hasAdminRole(request)) return failure(403, 'Admin access required.')
  const { kind, id } = request.params
  const model = kind === 'projects' ? Project : kind === 'about' ? About : null
  if (!model || (id && !/^[a-f0-9]{24}$/i.test(id))) return failure(404, 'Unknown record.')
  if ((request.method === 'PUT') !== Boolean(id)) return failure(405, 'Invalid save method.')
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return failure(415, 'Send JSON.')
  }
  let values, updatedAt
  try {
    const data = await request.json()
    if (!data || typeof data !== 'object') return failure(400, 'Invalid record.')
    values = fields(kind, data)
    updatedAt = data.updatedAt
    if (id && updatedAt !== null && (typeof updatedAt !== 'string' ||
        new Date(updatedAt).toJSON() !== updatedAt)) return failure(400, 'Invalid record version.')
  } catch (error) {
    return failure(400, error.message)
  }
  try {
    await connectToDatabase()
    if (!id) {
      if (kind === 'about') values.category = randomUUID()
      const record = await model.create(values)
      return { status: 201, jsonBody: record.toObject() }
    }
    const record = await model.findOneAndUpdate({ _id: id, updatedAt }, { $set: values },
      { new: true, runValidators: true }).lean()
    if (!record) return failure(409, 'This record changed. Reload before saving.')
    return { status: 200, jsonBody: record }
  } catch (error) {
    context.error('Admin save failed', error.name)
    return failure(500, 'Could not save the record.')
  }
}

app.http('adminSave', { methods: ['POST', 'PUT'], route: 'admin/{kind}/{id?}', authLevel: 'anonymous', handler: save })
module.exports = { save }
