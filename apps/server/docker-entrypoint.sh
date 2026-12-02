#!/usr/bin/env sh
set -e

echo "⏳ Waiting for MinIO S3 storage to be ready..."
for i in $(seq 1 30); do
  if curl -sf "${MINIO_ENDPOINT:-http://minio:9000}/minio/health/live" >/dev/null 2>&1; then
    echo "✅ MinIO S3 storage is ready!"
    break
  fi
  sleep 1
done

echo "🔄 Syncing Prisma MongoDB schema..."
cd /app/packages/db
bunx prisma db push --skip-generate || true

echo "🌱 Running idempotent NexaForge database seeder..."
bun run seed

echo "🚀 Starting NexaForge ERP Production API Server..."
cd /app/apps/server
exec bun dist/server.js
