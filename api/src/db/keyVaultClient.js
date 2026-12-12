const { DefaultAzureCredential } = require('@azure/identity')
const { SecretClient } = require('@azure/keyvault-secrets')

let cachedSecret = null

/**
 * Fetches MONGODB_URI from Azure Key Vault using Managed Identity.
 * Falls back to process.env.MONGODB_URI for local development.
 */
async function getMongoUri() {
  // Local dev fallback: if no Key Vault URL is set, use env var directly
  const keyVaultUrl = process.env.KEY_VAULT_URL
  if (!keyVaultUrl) {
    const uri = process.env.MONGODB_URI
    if (!uri) throw new Error('Neither KEY_VAULT_URL nor MONGODB_URI is set')
    return uri
  }

  // Cache the secret for the lifetime of this warm instance
  if (cachedSecret) return cachedSecret

  const credential = new DefaultAzureCredential()
  const client = new SecretClient(keyVaultUrl, credential)
  const secret = await client.getSecret('mongodb-uri')
  cachedSecret = secret.value
  return cachedSecret
}

module.exports = { getMongoUri }
