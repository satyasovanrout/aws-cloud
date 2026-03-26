# AWS Free-Tier Deployment Guide (App Runner + RDS)

This guide walks through deploying the `aws-cloud` SvelteKit app on AWS with minimal cost, using AWS App Runner and optionally RDS (free tier eligible).

## Prerequisites

- AWS account (ensure free tier eligibility)
- AWS CLI configured (`aws configure`)
- pnpm installed
- Git repo cloned: `c:\projects\aws-cloud`

## 1) Build and test locally

1. Install packages:
   - `pnpm install`
2. Start local dev:
   - `pnpm dev`
   - verify `http://localhost:5173`
3. Build production:
   - `pnpm build`
   - `pnpm preview`

## 2) Prepare App Runner Docker image

### Option A: GitHub source (recommended)

1. Push code to GitHub repo.
2. In AWS App Runner console, create service.
3. Choose source type: `GitHub` and connect.
4. Select repository and branch.
5. Set build commands:
   - `pnpm install`
   - `pnpm build`
   - (if App Runner supports custom commands; else use Dockerfile)

### Option B: Custom container from local build

1. Create `Dockerfile` at project root:

```Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm
RUN pnpm install
COPY . .
RUN pnpm build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/build ./build
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
EXPOSE 5173
CMD ["pnpm", "preview", "--host", "0.0.0.0", "--port", "8080"]
```

2. Build and push to ECR or Docker Hub.
3. In App Runner, source from ECR or public registry.

## 3) Configure App Runner environment variables

During App Runner service creation, set these env vars:

- `ORIGIN=https://your-app-domain` (or App Runner URL)
- `NODE_ENV=production`
- `DATABASE_URL` (if using DB host)
- or `DB_SERVER`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`

You can later update them in App Runner service settings.

## 4) Setup DB on AWS (RDS free-tier)

### Option A: RDS PostgreSQL (recommended free tier)

1. AWS console -> RDS -> Create database.
2. Engine: PostgreSQL, template: Free tier.
3. DB instance class: db.t4g.micro.
4. Storage: 20 GiB (free tier includes 20 GiB).
5. Set username/password, DB name.
6. VPC security group: allow App Runner outbound access (or `0.0.0.0/0` for test).
7. Store connection values in App Runner env vars.

### Option B: RDS SQL Server

- Free tier for SQL Server may not be available; use SQL Server Express on EC2 or MS Azure instead.
- Your code expects this format:
  `Server=tcp:<host>,1433;Initial Catalog=<db>;Persist Security Info=False;User ID=<user>;Password=<pass>;MultipleActiveResultSets=False;Encrypt=True;TrustServerCertificate=False;Connection Timeout=30;`

### Option C: skip DB / local dev

- Leave DB vars blank and handle no-DB code paths using `api/health` only.

## 5) Manage secrets safely

### AWS Systems Manager Parameter Store

1. Console -> Systems Manager -> Parameter Store -> Create parameter.
2. Name: `/aws-cloud/db-password`.
3. Type: `SecureString`.
4. Value: your DB password.

### Retrieve at runtime

- Option 1: copy into App Runner env var `DB_PASSWORD`.
- Option 2: Add a startup script in container to read from AWS CLI and set env variable:

```bash
export DB_PASSWORD=$(aws ssm get-parameter --name "/aws-cloud/db-password" --with-decryption --query Parameter.Value --output text)
```

## 6) Validate deployment

- App Runner service URL should return app.
- Check `/api/health` for JSON response.
- `pnpm log` / CloudWatch logs for errors.

## 7) Troubleshooting

- `pnpm dev` fails: check `.env`, ports, missing deps.
- App Runner 404: check build artifact path and `CMD` host/port.
- DB error: security group and DNS access must allow App Runner IP.

## 8) Clean up to avoid charges

- Delete App Runner service when done.
- Delete RDS instance and snapshots.
- Delete ECR repos if used.

## Links

- [Project Setup](./setup.md)
- [Project Architecture](./architecture.md)
- [API Endpoints](./api.md)
