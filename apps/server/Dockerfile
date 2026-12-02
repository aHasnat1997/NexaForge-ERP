# NexaForge ERP Server - Production Dockerfile with Bun
FROM oven/bun:1-alpine AS base
WORKDIR /app

# Copy monorepo manifests
COPY package.json turbo.json bunfig.toml ./
COPY packages/ ./packages/
COPY apps/server/package.json ./apps/server/

# Install dependencies and generate Prisma client from @nexaforge/db
RUN bun install
RUN cd packages/db && bunx prisma generate

# Copy server source
COPY apps/server/ ./apps/server/

EXPOSE 5000
CMD ["bun", "--filter", "@nexaforge/server", "dev"]
