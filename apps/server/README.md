# ⚡ NexaForge ERP — Server API (Powered by Bun)

> High-performance RESTful API server for NexaForge ERP running on **Bun**, Express.js, Prisma, and MongoDB.

## 🚀 Why Bun on the Backend?

- **Native TypeScript**: Direct execution of `.ts` files with `bun src/server.ts` or `bun --watch src/server.ts` without Babel/ts-node overhead.
- **Fast Startup & Watch**: Zero-latency hot reloading on changes.
- **Native Test Runner**: Tests run in milliseconds using `bun test` without external test libraries.
- **Unified Package Management**: `bun install` and `bunx` streamline setup and Prisma generation.

---

## 🛠️ Stack

- **Runtime**: [Bun](https://bun.sh) v1.4+
- **Framework**: Express.js
- **ORM**: Prisma 5 + MongoDB Atlas
- **Authentication**: JWT (Access & Refresh tokens with HTTP-only cookies)
- **Validation**: Zod (schemas shared with frontend via `@nexaforge/validators`)
- **Logging**: Winston (structured JSON + colorized console)
- **Documentation**: Swagger / OpenAPI 3.0 (`/api-docs`)
- **Testing**: Native Bun test runner (`bun:test`)
- **Container**: `oven/bun:1-alpine`

---

## 🏁 Quick Start

```bash
# 1. Install dependencies
bun install

# 2. Setup environment
cp .env.example .env

# 3. Generate Prisma client & seed demo data
bunx prisma generate
bun run db:seed

# 4. Start development server with file watching
bun run dev
```

Server endpoints:
- **API Base**: `http://localhost:5000/nexaforge/api/v1`
- **Swagger Documentation**: `http://localhost:5000/api-docs`
- **Health Check**: `http://localhost:5000/health`

---

## 🧪 Testing with Bun

Run unit tests at instant speed:

```bash
bun test
```

Tests use Bun's built-in `bun:test` runner.

---

## 📁 Architecture & Patterns

The server follows an enterprise-grade **Modular MVC** pattern:

- **Class-Based Architecture**: `NexaServer` encapsulates Express initialization, middleware loading, routes, and error handlers.
- **Fluent Query Builder**: `PrismaQueryBuilder` provides chainable methods for filtering, full-text searching, sorting, and pagination.
- **Unified Error Handling**: Comprehensive `AppError` hierarchy (`NotFoundError`, `UnauthorizedError`, `ForbiddenError`, `ValidationError`, `ConflictError`).
- **Strict Role-Based Guard**: Flexible `authGuard('ADMIN', 'PROJECT_MANAGER')` decorator middleware.
