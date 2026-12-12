const { app } = require('@azure/functions')
const { connectToDatabase } = require('../db/connection')
const About = require('../models/About')

app.http('about', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'about',
  handler: async (request, context) => {
    try {
      await connectToDatabase()
      const categories = await About.find({}).lean()
      return {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' },
        body: JSON.stringify(categories),
      }
    } catch (error) {
      context.error('Error fetching about data:', error)
      return {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Failed to fetch about data' }),
      }
    }
  },
})
