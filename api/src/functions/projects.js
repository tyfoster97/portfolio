const { app } = require('@azure/functions')
const { connectToDatabase } = require('../db/connection')
const Project = require('../models/Project')

app.http('projects', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'projects',
  handler: async (request, context) => {
    try {
      await connectToDatabase()
      const projects = await Project.find({}).sort({ start: -1 }).lean()
      return {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' },
        body: JSON.stringify(projects),
      }
    } catch (error) {
      context.error('Error fetching projects:', error)
      return {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Failed to fetch projects' }),
      }
    }
  },
})
