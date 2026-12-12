const mongoose = require('mongoose')

let cachedConnection = null

async function connectToDatabase() {
  if (cachedConnection && mongoose.connection.readyState === 1) {
    return cachedConnection
  }
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not set')
  }
  cachedConnection = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
  })
  return cachedConnection
}

module.exports = { connectToDatabase }
