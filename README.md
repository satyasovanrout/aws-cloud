# aws-cloud

A scalable SvelteKit web application deployed on **Azure App Service** with **Azure SQL Database**, **GitHub Actions CI/CD**, and **Azure Monitor** observability.

**Stack:** SvelteKit · Node.js 20 · Azure App Service (F1) · Azure SQL Database · GitHub Actions

---

## Local Development

### 1. Clone & install

```bash
git clone <your-repo-url>
cd aws-cloud
pnpm install
```

### 2. Configure environment

```bash
cp .env.example .env
# Edit .env with your Azure SQL connection string
```

### 3. Run dev server

```bash
pnpm dev
```

App runs at `http://localhost:5173`.

---

## Database Setup

Run `src/lib/server/schema.sql` against your Azure SQL Database once after provisioning:

1. Azure Portal → SQL databases → `sqldb-aws-cloud` → **Query editor**
2. Paste the contents of `schema.sql` and run

---

## Azure Deployment

### Manual (Azure CLI)

```bash
az login
pnpm build
az webapp up \
  --name app-aws-cloud \
  --resource-group rg-aws-cloud-prod \
  --plan plan-aws-cloud \
  --runtime 'NODE:20-lts'
```

### Automatic (GitHub Actions)

1. Push to `main` → workflow triggers automatically
2. First time: add `AZURE_WEBAPP_PUBLISH_PROFILE` secret to your GitHub repo
   - Download from: Azure Portal → App Service → Overview → **Download publish profile**
   - Add to: GitHub repo → Settings → Secrets → Actions

---

## Azure App Service Configuration

Add these under **App Service → Configuration → Application settings**:

| Key        | Value                                     |
| ---------- | ----------------------------------------- |
| `NODE_ENV` | `production`                              |
| `ORIGIN`   | `https://app-aws-cloud.azurewebsites.net` |

Add under **Configuration → Connection strings**:

| Name           | Value                                    |
| -------------- | ---------------------------------------- |
| `DATABASE_URL` | Your Azure SQL ADO.NET connection string |

---

## Routes

| Route         | Description                               |
| ------------- | ----------------------------------------- |
| `/`           | Home page with deployment progress        |
| `/dashboard`  | Live DB stats, deployment log, app config |
| `/api/health` | JSON health check (used by Azure Monitor) |

---

## Azure Resources

| Resource           | Suggested Name         | Tier         |
| ------------------ | ---------------------- | ------------ |
| Resource Group     | `rg-aws-cloud-prod`    | N/A          |
| Azure SQL Database | `sqldb-aws-cloud`      | Basic (Free) |
| SQL Server         | `sql-aws-cloud-server` | N/A          |
| App Service Plan   | `plan-aws-cloud`       | F1 Free      |
| App Service        | `app-aws-cloud`        | F1 / Node 20 |
| App Insights       | `appi-aws-cloud`       | Free tier    |
