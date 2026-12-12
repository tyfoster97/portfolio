# Azure Secure MongoDB Setup

## Prerequisites
- Azure Static Web Apps resource deployed
- Azure Key Vault resource created

## Steps

### 1. Store the secret in Key Vault
In Azure Portal -> Key Vault -> Secrets -> Generate/Import:
- Name: `mongodb-uri`
- Value: your full MongoDB Atlas connection string

### 2. Enable Managed Identity on the Static Web App
In Azure Portal -> Static Web Apps -> your app -> Identity -> System assigned -> Status: On -> Save

### 3. Grant Key Vault access to the Managed Identity
In Azure Portal -> Key Vault -> Access policies -> Add Access Policy:
- Secret permissions: Get
- Select principal: your Static Web App's managed identity name

### 4. Set KEY_VAULT_URL in app settings
In Azure Portal -> Static Web Apps -> Configuration -> Application settings:
- Name: `KEY_VAULT_URL`
- Value: `https://<your-keyvault-name>.vault.azure.net/`

### 5. Remove MONGODB_URI from app settings
Once Key Vault is wired, delete the `MONGODB_URI` app setting -- the connection string should live only in Key Vault.

## Local development
Set `MONGODB_URI` in `api/local.settings.json` (gitignored). Leave `KEY_VAULT_URL` empty.
