# ─────────────────────────────────────────────────────────────────────────────
# Stage 1: Builder — Install deps, generate Prisma Client & compile TypeScript
# ─────────────────────────────────────────────────────────────────────────────
FROM oven/bun:1-slim AS builder
WORKDIR /app

RUN apt-get update -y && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*

COPY package.json bun.lock* bunfig.toml turbo.json ./
COPY packages/db/package.json packages/db/prisma.config.ts ./packages/db/
COPY packages/db/prisma ./packages/db/prisma
COPY packages/types/package.json ./packages/types/
COPY packages/validators/package.json ./packages/validators/
COPY packages/config/package.json ./packages/config/
COPY packages/api-docs/package.json ./packages/api-docs/
COPY apps/server/package.json ./apps/server/
COPY apps/client/package.json ./apps/client/

RUN bun install --frozen-lockfile || bun install
RUN cd packages/db && bunx prisma generate

COPY packages/ ./packages/
COPY apps/server/ ./apps/server/

# Compile TypeScript to production JavaScript & include EJS templates
RUN cd apps/server && bun run build && cp -r src/views dist/views

# ─────────────────────────────────────────────────────────────────────────────
# Stage 2: Production Runner — Clean runtime with compiled dist/ only
# ─────────────────────────────────────────────────────────────────────────────
FROM oven/bun:1-slim AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN apt-get update -y && apt-get install -y openssl ca-certificates curl && rm -rf /var/lib/apt/lists/*

COPY --from=builder /app/package.json /app/bunfig.toml ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages/db ./packages/db
COPY --from=builder /app/packages/api-docs ./packages/api-docs
COPY --from=builder /app/apps/server/package.json ./apps/server/package.json
COPY --from=builder /app/apps/server/node_modules ./apps/server/node_modules
COPY --from=builder /app/apps/server/dist ./apps/server/dist
COPY --from=builder /app/apps/server/docker-entrypoint.sh ./apps/server/docker-entrypoint.sh

RUN chmod +x /app/apps/server/docker-entrypoint.sh

EXPOSE 5000

CMD ["/app/apps/server/docker-entrypoint.sh"]
