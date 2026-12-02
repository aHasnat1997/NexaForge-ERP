# NexaForge ERP Client - Dockerfile with Bun
FROM oven/bun:1-alpine AS base
WORKDIR /app

# Copy monorepo manifests
COPY package.json turbo.json bunfig.toml ./
COPY packages/ ./packages/
COPY apps/client/package.json ./apps/client/

# Install dependencies
RUN bun install

# Copy client source
COPY apps/client/ ./apps/client/

EXPOSE 3000
CMD ["bun", "--filter", "@nexaforge/client", "dev"]
