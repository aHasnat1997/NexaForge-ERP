# ─────────────────────────────────────────────────────────────────────────────
# Stage 1: Builder — Install deps & build optimized Next.js production bundle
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

COPY packages/ ./packages/
COPY apps/client/ ./apps/client/

ARG NEXT_PUBLIC_API_URL=http://localhost:5000/nexaforge/api/v1
ARG NEXT_PUBLIC_MINIO_URL=http://localhost:9000
ARG NEXT_PUBLIC_MINIO_BUCKET=nexaforge-uploads
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_PUBLIC_MINIO_URL=${NEXT_PUBLIC_MINIO_URL}
ENV NEXT_PUBLIC_MINIO_BUCKET=${NEXT_PUBLIC_MINIO_BUCKET}
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

RUN cd apps/client && bun run build

# ─────────────────────────────────────────────────────────────────────────────
# Stage 2: Production Runner — Serves prebuilt Next.js production artifacts
# ─────────────────────────────────────────────────────────────────────────────
FROM oven/bun:1-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN apt-get update -y && apt-get install -y ca-certificates curl && rm -rf /var/lib/apt/lists/*

COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/client/package.json ./apps/client/package.json
COPY --from=builder /app/apps/client/next.config.mjs ./apps/client/next.config.mjs
COPY --from=builder /app/apps/client/public ./apps/client/public
COPY --from=builder /app/apps/client/.next ./apps/client/.next
COPY --from=builder /app/apps/client/node_modules ./apps/client/node_modules

EXPOSE 3000

WORKDIR /app/apps/client
CMD ["bun", "run", "start"]
