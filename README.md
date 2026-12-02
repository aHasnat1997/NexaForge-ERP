<div align="center">

# ⚡ NexaForge ERP

**Enterprise Construction, Marine Fleet & Resource Management Platform**

[![Bun](https://img.shields.io/badge/Bun-v1.4+-000000?style=for-the-badge&logo=bun&logoColor=white)](https://bun.sh)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Turborepo](https://img.shields.io/badge/Turborepo-2-EF4444?style=for-the-badge&logo=turborepo)](https://turbo.build)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=for-the-badge&logo=prisma)](https://prisma.io)
[![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![MinIO](https://img.shields.io/badge/MinIO-S3_Storage-C72E49?style=for-the-badge&logo=minio&logoColor=white)](https://min.io)
[![Docker](https://img.shields.io/badge/Docker-One_Command_Up-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com)

_A full-stack, production-grade Enterprise Resource Planning (ERP) monorepo built with **Bun**, **Turborepo**, **Next.js**, **Express**, **Prisma 6 (Multi-File Schema)**, **MongoDB Replica Set**, **MinIO S3 Storage**, and **Mailpit** — launchable in a single `docker compose up --build` command with realistic seeded data._

</div>

---

## 🚀 One-Command Production Launch (Zero Leftovers on Stop)

Run the entire stack in **production mode** — **Compiled Next.js Client, Compiled Bun API Server, MongoDB Replica Set, MinIO S3 Object Storage, Mailpit SMTP, and realistic seed data** — with **automatic full cleanup** (all containers, networks, volumes, and images removed) when you press `Ctrl+C`:

```bash
bun run demo
# or: ./demo.sh
```

Or run Docker Compose directly and wipe everything on teardown:

```bash
# Start full production stack (no persistent host volumes created)
docker compose up --build --force-recreate --remove-orphans

# Stop & remove ALL containers, networks, volumes, and images (leaves nothing behind)
docker compose down --rmi all --volumes --remove-orphans
```

Once running, open:

| Service                             | URL                                    | Credentials / Notes                                                |
| ----------------------------------- | -------------------------------------- | ------------------------------------------------------------------ |
| 🖥️ **NexaForge Web App**            | http://localhost:3000                  | Use any Demo Account below (or click quick-fill chips on `/login`) |
| 🔌 **REST API Server**              | http://localhost:5000/nexaforge/api/v1 | Health check: http://localhost:5000/health                         |
| 📖 **Swagger / OpenAPI Docs**       | http://localhost:5000/api-docs         | Interactive API explorer                                           |
| 🪣 **MinIO Object Storage Console** | http://localhost:9001                  | `nexaforge_admin` / `nexaforge_minio_secret_2026`                  |
| 📧 **Mailpit Local Email Inbox**    | http://localhost:8025                  | Inspect password-reset emails locally                              |

---

## 🔐 Demo Accounts (Auto-Seeded on First Boot)

All demo accounts share the password **`NexaForge@123`** and can also be selected with **one click** directly on the `/login` page:

| Role                | Name                          | Email                      | Password        |
| ------------------- | ----------------------------- | -------------------------- | --------------- |
| **Super Admin**     | Elena Vance (CEO)             | `superadmin@nexaforge.io`  | `NexaForge@123` |
| **Admin**           | Marcus Sterling (Finance Mgr) | `admin@nexaforge.io`       | `NexaForge@123` |
| **Project Manager** | Daniel Brooks (Civil PM)      | `pm@nexaforge.io`          | `NexaForge@123` |
| **Project Manager** | Sarah Chen (Marine PM)        | `sarah.chen@nexaforge.io`  | `NexaForge@123` |
| **Engineer**        | Liam O'Connor (Civil Eng)     | `engineer@nexaforge.io`    | `NexaForge@123` |
| **Engineer**        | Priya Patel (Marine Eng)      | `priya.patel@nexaforge.io` | `NexaForge@123` |

The idempotent database seeder automatically populates **5 active & completed infrastructure projects**, **7 heavy equipment & marine vessels**, **6 assigned operators/crews**, **3 enterprise clients**, **payment requests**, **material requisitions**, **equipment requests**, **HR applications**, **project galleries**, **media posts with comments**, **daily reports**, **executive schedules**, and **self-hosted SVG assets stored directly in MinIO**.

---

## 💻 Local Development Mode (`bun run dev`)

Want to develop locally with instant hot-reload while using Dockerized MongoDB, MinIO, and Mailpit?

```bash
# 1. Start local infrastructure services (MongoDB RS, MinIO, Mailpit)
bun run docker:infra

# 2. Install all workspace dependencies
bun install

# 3. Copy example environment files
cp apps/server/.env.example apps/server/.env
cp apps/client/.env.example apps/client/.env.local

# 4. Generate Prisma client, push schema, and seed realistic data
bun run db:generate
bun run db:push
bun run db:seed

# 5. Start Next.js Client + Bun Express Server concurrently via Turborepo
bun run dev
```

---

## 🏗️ Monorepo Architecture

```
nexaforge-erp/
├── apps/
│   ├── client/                   # Next.js 14 (App Router) — 41 full pages & modals
│   │   ├── public/brand/         # Custom NexaForge SVG logos & placeholders
│   │   ├── src/app/(auth)/       # Login (1-click demo), Forgot & Reset Password
│   │   ├── src/app/(dashboard)/  # Role-isolated Admin, PM & Engineer portals
│   │   ├── src/app/api/          # NextAuth JWT + MinIO S3 upload/delete routes
│   │   ├── src/redux/            # RTK Query (13 endpoint groups) + Redux Persist
│   │   └── Dockerfile
│   │
│   └── server/                   # Express.js REST API on native Bun runtime
│       ├── src/app.ts            # Class-based NexaServer + Swagger UI + Winston
│       ├── src/builder/          # Generic PrismaQueryBuilder (search/filter/sort/paginate)
│       ├── src/controllers/      # MinIO S3 storage & Nodemailer SMTP controllers
│       ├── src/error/            # Structured AppError hierarchy + global error handler
│       ├── src/middlewares/      # RBAC authGuard, Zod validateRequest, requestLogger
│       ├── src/modules/          # 15 complete domain modules (MVC)
│       ├── docker-entrypoint.sh  # Auto db push + idempotent seed + server launch
│       └── Dockerfile
│
├── packages/
│   ├── db/                       # Shared @nexaforge/db package
│   │   ├── prisma/schema/        # Multi-file Prisma 6 domain schemas (7 files)
│   │   ├── prisma.config.ts      # Multi-file schema config
│   │   ├── src/index.ts          # Singleton PrismaClient + model re-exports
│   │   └── src/seed.ts           # Idempotent seeder + MinIO asset publisher
│   ├── api-docs/                 # Modular OpenAPI 3.0.3 Swagger spec & branding (@nexaforge/api-docs)
│   ├── types/                    # Shared TypeScript contracts (@nexaforge/types)
│   ├── validators/               # Shared Zod schemas (@nexaforge/validators)
│   └── config/                   # Shared ESLint configurations
│
├── .github/workflows/ci.yml      # GitHub Actions CI (Bun lint, test, build)
├── docker-compose.yml            # Full-stack 6-service orchestration
├── bunfig.toml                   # Native Bun test & install config
└── turbo.json                    # Turborepo task graph
```

---

## ✨ Core Modules & Capabilities

- **Role-Based Access Control (RBAC):** Distinct dashboards, route guards, and API scopes for `SUPER_ADMIN`, `ADMIN`, `PROJECT_MANAGER`, `ENGINEER`, and `CLIENT`.
- **Project Lifecycle Management:** Create projects, assign project managers, engineers, and heavy equipment, manage multi-image project galleries with comments, and track status transitions.
- **Heavy Equipment Fleet & Crew Operations:** Full machinery registry, status monitoring (`WORKING`, `RUNNING`, `STAND_BY`, `BREAK_DOWN`), operator crew assignment, and PM equipment requisition approvals.
- **Financial & Procurement Workflows:** Payment claim submissions, material requisitions, inline PDF document preview (`react-pdf`), and Admin approve/reject workflows with decline reasons.
- **HR & Workforce Management:** Employee onboarding across roles, profile & document management, leave/advance/reimbursement applications, and executive schedule tracking.
- **Self-Hosted Object Storage (MinIO S3):** All avatars, equipment photos, galleries, and PDF attachments upload and delete directly via S3-compatible MinIO buckets — zero vendor lock-in.

---

## 🔄 Multi-Stage CI Pipeline (GitHub Actions)

Configured in [`.github/workflows/ci.yml`](.github/workflows/ci.yml) using a reusable local composite action ([`.github/actions/setup-monorepo`](.github/actions/setup-monorepo/action.yml)), concurrency cancellation, least-privilege permissions, and Bun/Turborepo/Docker layer caching:

1. **Stage 1 — Preflight & Schema Validation:** Secret hygiene check (blocks committed `.env` files), `docker compose config` validation, and Prisma 6 multi-file schema validation (`prisma validate`).
2. **Stage 2 — Parallel Quality Fan-Out:** Runs **ESLint**, **TypeScript (`tsc --noEmit`)**, and **Native Bun Unit Tests** concurrently across all workspaces.
3. **Stage 3 — Production Monorepo Build:** Compiles the Express API (`dist/`) and Next.js Web Client (`.next/`) via Turborepo and verifies output artifacts.
4. **Stage 4 — Matrix Container Verification:** Builds both `server` and `client` Docker images in parallel with Docker Buildx & GitHub Actions layer caching (`push: false` — CI verification only).
5. **Stage 5 — CI Quality Gate:** Aggregates all stage results into a Markdown GitHub Step Summary and enforces branch-protection pass/fail status.

---

## 🧪 Testing & Verification

```bash
# Run native Bun unit tests
bun run test

# Lint & type-check all workspaces
bun run lint
bun run typecheck

# Build all apps & packages via Turborepo
bun run build
```

---

<div align="center">

**Built with ⚡ Bun, Turborepo, Next.js, Express, Prisma 6, MongoDB & MinIO**

</div>
