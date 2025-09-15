# n8n on Railway

This project deploys n8n (workflow automation) on Railway platform.

## Features
- Automated workflow creation and execution
- Web-based interface
- REST API endpoints
- Webhook support
- Database integration

## Environment Variables
The following environment variables are automatically configured:
- `N8N_HOST`: Set to 0.0.0.0 for Railway
- `N8N_PORT`: Automatically set by Railway
- `N8N_PROTOCOL`: Set to https
- `N8N_ENCRYPTION_KEY`: Auto-generated secure key
- `WEBHOOK_URL`: Automatically configured

## Deployment
1. Install Railway CLI: `npm install -g @railway/cli`
2. Login to Railway: `railway login`
3. Initialize project: `railway init`
4. Deploy: `railway up`

## Access
Once deployed, n8n will be available at your Railway app URL.
Default credentials will need to be set up on first access.

## Local Development
```bash
npm install
npm start
```

Access locally at: http://localhost:5678