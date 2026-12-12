# React basic

[Azure Static Web Apps](https://docs.microsoft.com/azure/static-web-apps/overview) allows you to easily build [React](https://reactjs.org/) apps in minutes. Use this repo with the [React quickstart](https://docs.microsoft.com/azure/static-web-apps/getting-started?tabs=react) to build and customize a new static site.

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Editing portfolio content

Deploy the frontend and its managed Azure Functions together once. In the
Static Web App's Role Management, invite your GitHub account with the
custom role `admin`, choose the site's domain, and accept the invitation.

Open `/admin` on that domain and sign in with GitHub. Select Projects or
About, choose an existing entry or add one, then select **Save to site**.
Refresh the public page to see the change. Both pages read the database
configured for that deployment. Keep the seed script for initial setup only:
running it again clears both collections.
