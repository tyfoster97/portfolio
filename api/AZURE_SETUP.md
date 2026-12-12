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

## Environment separation (nonprod vs prod)

The API reads `MONGODB_DB_NAME` to select the database within your Atlas cluster.
Both databases share the same cluster and its storage limit.

| Environment | Setting value |
|---|---|
| Production (Azure) | `portfolio` |
| Local dev | `portfolio-dev` (default when unset) |

### Add to Azure app settings

In Azure Portal -> Static Web Apps -> Configuration -> Application settings, set
`MONGODB_DB_NAME` to `portfolio` for production.

### Seed each environment separately

Run these commands from the repository root with `MONGODB_URI` exported in your shell.
Each run replaces all project and about records in the selected database.

Local dev:

```bash
MONGODB_DB_NAME=portfolio-dev node api/scripts/seed.js
```

Production:

```bash
MONGODB_DB_NAME=portfolio node api/scripts/seed.js
```
