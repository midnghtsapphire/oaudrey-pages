#!/usr/bin/env bash
# Put the members video catalog (JSON) into KV. Run only by Audrey or Secret.
# Usage: CF_API_TOKEN=... ./catalog-put.sh catalog.json
# catalog.json: { "videos": [ { "title": "...", "url": "https://youtu.be/UNLISTED", "minutes": 5, "description": "..." } ] }
set -euo pipefail
FILE="${1:-}"
if [[ -z "$FILE" || -z "${CF_API_TOKEN:-}" ]]; then
  echo "Usage: CF_API_TOKEN=... $0 catalog.json" >&2
  exit 1
fi
ACCOUNT="00f0d890c16aa8022f9d02d7e6123c35"
NS="f922f5954db0405ebcef72a6943dd8fa"
curl -sS -X PUT "https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/storage/kv/namespaces/${NS}/values/catalog" \
  -H "Authorization: Bearer $CF_API_TOKEN" -H "Content-Type: text/plain" --data-binary @"$FILE"
echo
