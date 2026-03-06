# Odymni — Local Setup Guide

## Prerequisites
- Node.js 20+
- pnpm (`npm install -g pnpm`)

> No Docker required — uses SQLite for local development.

## 1. Install Dependencies
```bash
pnpm install
```

## 2. Run Database Migrations
```bash
cd apps/api
pnpm db:migrate
# When prompted for migration name, enter anything (e.g. init)
```

## 3. Seed the Database
```bash
pnpm db:seed
```
This creates:
- **SUPER_ADMIN:** `admin@odymni.com` / `Admin@1234`
- **TENANT_ADMIN:** `tenant.admin@zps-demo.com` / `Tenant@1234`
- **60 compliance documents** from ZPS data

## 4. Start Both Apps
From the root `odymni/` directory:
```bash
pnpm dev
```
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- Health check: http://localhost:4000/health

## Login
- Go to http://localhost:3000 — redirects to `/login`
- Use either test account above

SUPER_ADMIN:         admin@odymni.com / Admin@1234
TENANT_ADMIN:        tenant.admin@zps-demo.com / Tenant@1234
COMPLIANCE_MANAGER:  compliance.manager@zps-demo.com / Manager@1234


## Project Structure
```
odymni/
  apps/
    web/    → Next.js 16 frontend (port 3000)
    api/    → Fastify backend (port 4000)
  packages/
    shared/ → Shared types & constants
```

## App Routes

### Internal Admin (login as SUPER_ADMIN)
| Route | Description |
|---|---|
| `/admin/tenants` | List and create customer organizations |
| `/admin/tenants/[id]` | Manage tenant status and users |

### Tenant Employee Portal (login as TENANT_ADMIN)
| Route | Description |
|---|---|
| `/dashboard` | Home — welcome, summary stats, needs attention, upcoming reviews |
| `/documents` | Full document library with search and filters |
| `/analyze` | Compliance analysis workspace — review by workstream, set coverage and notes |
| `/reports` | Compliance report — coverage matrix, gap list, document status issues |
| `/team` | Team members (TENANT_ADMIN only) |

## Database
- Provider: SQLite (file-based, no server needed)
- File: `apps/api/prisma/dev.db`
- Schema: `apps/api/prisma/schema.prisma`
- Generated client: `apps/api/src/generated/prisma/`

To reset the database:
```bash
cd apps/api
rm prisma/dev.db
pnpm db:migrate
pnpm db:seed
```

## Key Config Files
- `apps/api/.env` — API environment (JWT secret, DB URL, port)
- `apps/web/.env.local` — Frontend API base URL
