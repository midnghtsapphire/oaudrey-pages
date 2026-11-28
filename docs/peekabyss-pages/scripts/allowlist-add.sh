#!/usr/bin/env bash
# Add a grown-up's email hash to the Peekabyss members allowlist.
# Run only by Audrey or Secret. Never commit emails or tokens.
# Usage: CF_API_TOKEN=... ./allowlist-add.sh parent@example.com [manual|paypal] [plan_id]
set -euo pipefail
EMAIL="${1:-}"
SOURCE="${2:-manual}"
PLAN="${3:-}"
if [[ -z "$EMAIL" || -z "${CF_API_TOKEN:-}" ]]; then
  echo "Usage: CF_API_TOKEN=... $0 parent@example.com [manual|paypal] [plan_id]" >&2
  exit 1
fi
ACCOUNT="00f0d890c16aa8022f9d02d7e6123c35"
NS="f922f5954db0405ebcef72a6943dd8fa"
NORM="$(printf '%s' "$EMAIL" | tr '[:upper:]' '[:lower:]' | tr -d '[:space:]')"
HASH="$(printf '%s' "$NORM" | openssl dgst -sha256 -hex | awk '{print $NF}')"
NOW="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
BODY=$(printf '{"status":"active","source":"%s","plan":"%s","updated":"%s"}' "$SOURCE" "$PLAN" "$NOW")
curl -sS -X PUT "https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/storage/kv/namespaces/${NS}/values/member:${HASH}" \
  -H "Authorization: Bearer $CF_API_TOKEN" \
  -H "Content-Type: text/plain" \
  --data "$BODY"
echo
echo "Wrote member:${HASH} (email not stored). Secret may now run issue-magic-link.sh for this address."
