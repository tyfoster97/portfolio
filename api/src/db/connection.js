const mongoose = require('mongoose')
const { getMongoUri } = require('./keyVaultClient')

let cachedConnection = null

async function connectToDatabase() {
  if (cachedConnection && mongoose.connection.readyState === 1) {
    return cachedConnection
  }
  const uri = await getMongoUri()
  cachedConnection = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
  })
  return cachedConnection
}

module.exports = { connectToDatabase }
