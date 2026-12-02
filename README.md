<div align="center">

# ⚡ NexaForge ERP

**High-Performance Construction & Engineering Resource Management Platform**

[![Bun](https://img.shields.io/badge/Bun-v1.4+-000000?style=for-the-badge&logo=bun&logoColor=white)](https://bun.sh)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Turborepo](https://img.shields.io/badge/Turborepo-2-EF4444?style=for-the-badge&logo=turborepo)](https://turbo.build)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=for-the-badge&logo=prisma)](https://prisma.io)
[![MUI](https://img.shields.io/badge/MUI-v6-007FFF?style=for-the-badge&logo=mui)](https://mui.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

_A modern full-stack Enterprise Resource Planning (ERP) platform built natively with **Bun**, featuring a Turborepo monorepo architecture, type-safe APIs, RBAC authentication, real-time analytics, and high-performance developer workflows._
</div>

---

## ⚡ Why Bun?

NexaForge ERP is engineered from the ground up to leverage **Bun** as its unified JavaScript/TypeScript runtime, package manager, and test runner:

- 🚀 **Zero-Transpile TypeScript Execution**: Server runs `.ts` files directly via `bun src/server.ts` without transpilation bottlenecks (`ts-node-dev` eliminated).
- 📦 **Blazing-Fast Dependency Management**: `bun install` installs workspace dependencies up to 20x faster than traditional package managers.
- 🧪 **Sub-Millisecond Unit Testing**: Tests run natively via `bun test` in <30ms with zero extra testing dependencies needed.
- 🐳 **Lightweight Containerization**: Production Docker containers based on `oven/bun:1-alpine` provide minimal footprint and instant container startup times.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Testing](#testing)
- [Environment Variables](#environment-variables)
- [Monorepo Structure](#monorepo-structure)

---

## Overview

NexaForge ERP enables construction and engineering corporations to orchestrate operations seamlessly across projects, personnel, equipment fleets, and financial requisitions.

**Key Architecture Highlights:**

- 🛡️ **Role-Based Access Control (RBAC)** — Super Admin, Admin, Project Manager, Engineer, Client
- 📊 **Real-Time Dashboards** — Project progress, equipment health, personnel schedule, and budget metrics
- 🚜 **Heavy Equipment Fleet Tracker** — Lifecycle tracking, crew assignment, and status monitoring
- 💸 **Approval Workflows** — Payment claims, item requisitions, and HR applications with audit logs
- 📑 **Self-Documenting API** — OpenAPI 3.0 / Swagger integration with interactive testing sandbox

---

## Architecture

```
nexaforge-erp/                    # Turborepo + Bun monorepo root
├── apps/
│   ├── client/                   # Next.js 14 frontend (App Router) powered by Bun
│   │   ├── src/app/              # Role-protected dashboards & auth routes
│   │   ├── src/components/ui/    # Accessible design system components
│   │   ├── src/redux/            # RTK Query cache & state slices
│   │   └── Dockerfile            # Containerized with oven/bun:1-alpine
│   │
│   └── server/                   # Express REST API running on native Bun
│       ├── src/server.ts         # Fast entry point with graceful shutdown
│       ├── src/app.ts            # NexaServer class (modular middleware)
│       ├── src/modules/          # 14 feature modules (MVC pattern)
│       ├── src/builder/          # PrismaQueryBuilder (search, filter, sort, paginate)
│       ├── prisma/               # Schema, MongoDB migrations, Bun seeder
│       └── Dockerfile            # Containerized with oven/bun:1-alpine
│
├── packages/
│   ├── db/                       # Shared Database Layer (@nexaforge/db)
│   │   ├── prisma/schema/        # 📁 Multi-File Domain Schemas (previewFeatures = ["prismaSchemaFolder"])
│   │   │   ├── base.prisma       # Generator & core enums
│   │   │   ├── user.prisma       # Users, Admins, PMs, Engineers, Clients
│   │   │   ├── project.prisma    # Projects, relations, daily reports
│   │   │   ├── product.prisma    # Fleet, equipment, crews, requests
│   │   │   ├── finance.prisma    # Payments & requisitions
│   │   │   ├── application.prisma# HR applications & leaves
│   │   │   └── media.prisma      # Gallery, media & comments
│   │   ├── prisma.config.ts      # Prisma 7 multi-file schema config
│   │   ├── src/index.ts          # Singleton Prisma client & model exports
│   │   └── src/seed.ts           # Demo database seeder
│   ├── types/                    # Shared TypeScript interfaces (@nexaforge/types)
│   ├── validators/               # Shared Zod schemas (@nexaforge/validators)
│   └── config/                   # Shared ESLint & TS configurations
│
├── .github/workflows/ci.yml      # CI/CD pipeline using oven-sh/setup-bun
├── docker-compose.yml            # Multi-service Bun development environment
├── bunfig.toml                   # Native Bun runtime & testing configuration
└── turbo.json                    # Turborepo monorepo pipeline
```

---

## Tech Stack

### Runtime & Tooling

| Component             | Technology               | Benefit                                             |
| --------------------- | ------------------------ | --------------------------------------------------- |
| **Runtime & Bundler** | **Bun v1.4+**            | Native TypeScript, instant server reloads           |
| **Monorepo Engine**   | **Turborepo v2**         | Cached builds & concurrent task execution           |
| **Package Manager**   | **Bun Package Manager**  | Global symlink deduplication, 20x faster installs   |
| **Test Runner**       | **`bun test`**           | Built-in C++ test runner, sub-millisecond execution |
| **CI/CD**             | **GitHub Actions + Bun** | Ultra-fast automated verification                   |

### Frontend (`apps/client`)

| Technology                  | Purpose                                                 |
| --------------------------- | ------------------------------------------------------- |
| **Next.js 14 (App Router)** | Server & Client Components, SEO, code-splitting         |
| **Material UI v6**          | Component system with custom design theme               |
| **Tailwind CSS**            | Atomic responsive styling                               |
| **RTK Query**               | Automated caching, optimistic updates, request deduping |
| **NextAuth.js**             | JWT session authentication                              |
| **React Hook Form + Zod**   | Form validation with shared schemas                     |

### Backend (`apps/server`)

| Technology              | Purpose                                 |
| ----------------------- | --------------------------------------- |
| **Express.js**          | HTTP REST server                        |
| **Prisma ORM**          | Type-safe MongoDB data layer            |
| **JWT (Stateless)**     | Access + Refresh token rotation         |
| **Winston**             | Structured file and console logging     |
| **Swagger / OpenAPI 3** | Automated interactive API documentation |
| **Zod**                 | Runtime request validation              |
| **Cloudinary**          | Media asset delivery & storage          |

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) v1.4+ (`curl -fsSL https://bun.sh/install | bash`)
- MongoDB (Local or Atlas URI)

### Quick Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/nexaforge-erp.git
cd nexaforge-erp

# 1. Install all monorepo workspace dependencies via Bun (takes ~3s)
bun install

# 2. Configure environment variables
cp apps/server/.env.example apps/server/.env
cp apps/client/.env.example apps/client/.env.local

# 3. Generate Prisma client & seed database using Bun
cd apps/server
bunx prisma generate
bun run db:seed
cd ../..

# 4. Start all applications concurrently
bun run dev
```

### Run with Docker Compose

```bash
cp apps/server/.env.example apps/server/.env
cp apps/client/.env.example apps/client/.env.local

docker-compose up --build
```

| Service                         | Address                          |
| ------------------------------- | -------------------------------- |
| 🖥️ **Web Application**          | `http://localhost:3000`          |
| 🔌 **API Server**               | `http://localhost:5000`          |
| 📖 **Interactive Swagger Docs** | `http://localhost:5000/api-docs` |
| 🩺 **Health Check**             | `http://localhost:5000/health`   |

### Demo Credentials

| Role            | Email                      | Password      |
| --------------- | -------------------------- | ------------- |
| **Super Admin** | `superadmin@nexaforge.com` | `password123` |

---

## Testing

Execute the test suite at lightning speed using Bun's native runner:

```bash
# Run all monorepo tests
bun test

# Run server unit tests with coverage
cd apps/server
bun test --coverage
```

---

## API Endpoints

Base URL: `http://localhost:5000/nexaforge/api/v1`  
_Explore the interactive Swagger UI at `/api-docs`._

| Method  | Endpoint               | Description                       | Role Required                 |
| ------- | ---------------------- | --------------------------------- | ----------------------------- |
| `POST`  | `/user/login`          | Authenticate user & issue JWT     | Public                        |
| `POST`  | `/user/refresh-token`  | Rotate refresh token              | Public                        |
| `GET`   | `/user/me`             | Fetch active user profile         | Authenticated                 |
| `GET`   | `/project`             | List all projects with pagination | `ADMIN`                       |
| `POST`  | `/project`             | Create new construction project   | `ADMIN`                       |
| `GET`   | `/product`             | List equipment & machinery fleet  | `ADMIN`, `PROJECT_MANAGER`    |
| `POST`  | `/payment`             | Submit financial payment claim    | `PROJECT_MANAGER`, `ENGINEER` |
| `PATCH` | `/payment/:id/approve` | Approve payment request           | `ADMIN`                       |
| `GET`   | `/dashboard/stats`     | Aggregated KPI stats & reports    | `ADMIN`                       |

---

## Monorepo CLI Commands

| Command          | Action                                                        |
| ---------------- | ------------------------------------------------------------- |
| `bun run dev`    | Launch Next.js and Express servers concurrently via Turborepo |
| `bun run build`  | Compile all workspaces for production                         |
| `bun run lint`   | Run ESLint across all projects                                |
| `bun test`       | Execute native Bun unit tests                                 |
| `bun run format` | Format repository with Prettier                               |
| `bun run clean`  | Clean build artifacts and dependencies                        |

---

<div align="center">

**Crafted with ⚡ using Bun by [A.Hasnat](https://github.com/yourusername)**

_Modern Full-Stack Engineering · Monorepo Architecture · Scalable Enterprise Solutions_

</div>
