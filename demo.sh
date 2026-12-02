#!/usr/bin/env bash
set -euo pipefail

# ─────────────────────────────────────────────────────────────────────────────
# NexaForge ERP — Zero-Footprint Production Demo Runner
#
# Starts the full production Docker Compose stack (MongoDB, MinIO, Mailpit,
# compiled API server + seed data, and production Next.js client).
#
# When you stop it (Ctrl+C or SIGTERM), it automatically removes ALL
# containers, networks, anonymous volumes, and images — leaving nothing behind.
# ─────────────────────────────────────────────────────────────────────────────

CLEANED_UP=0

cleanup() {
  if [ "$CLEANED_UP" -eq 1 ]; then
    return
  fi
  CLEANED_UP=1
  echo ""
  echo "🧹 Stopping NexaForge ERP and removing all containers, networks, volumes, and images..."
  docker compose down --rmi all --volumes --remove-orphans || true
  echo "✅ Complete cleanup done — nothing left behind on your system."
}

trap cleanup INT TERM EXIT

echo "🚀 Launching NexaForge ERP (Production Mode)..."
echo "   • Web App      : http://localhost:3000"
echo "   • Swagger Docs : http://localhost:5000/api-docs"
echo "   • MinIO Console: http://localhost:9001"
echo "   • Mailpit Inbox: http://localhost:8025"
echo "   (Press Ctrl+C to stop and auto-clean all containers, volumes & images)"
echo ""

docker compose up --build --force-recreate --remove-orphans
