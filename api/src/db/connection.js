const mongoose = require('mongoose')
const { getMongoUri } = require('./keyVaultClient')

let cachedConnection = null

async function connectToDatabase() {
  if (cachedConnection && mongoose.connection.readyState === 1) {
    return cachedConnection
  }
  const uri = await getMongoUri()
  const dbName = process.env.MONGODB_DB_NAME || 'portfolio-dev'
  cachedConnection = await mongoose.connect(uri, {
    dbName,
    serverSelectionTimeoutMS: 5000,
  })
  return cachedConnection
}

module.exports = { connectToDatabase }
