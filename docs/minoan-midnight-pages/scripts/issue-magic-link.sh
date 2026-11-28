#!/usr/bin/env bash
# Create a one-time sign-in link for a member already on the allowlist.
# Prints the URL to stdout for Secret to email by hand. Does not send email.
# Usage: CF_API_TOKEN=... ./issue-magic-link.sh member@example.com
set -euo pipefail
EMAIL="${1:-}"
if [[ -z "$EMAIL" || -z "${CF_API_TOKEN:-}" ]]; then
  echo "Usage: CF_API_TOKEN=... $0 member@example.com" >&2
  exit 1
fi
ACCOUNT="00f0d890c16aa8022f9d02d7e6123c35"
NS="52def913dcdb4162adf5f415b08a36c6"
NORM="$(printf '%s' "$EMAIL" | tr '[:upper:]' '[:lower:]' | tr -d '[:space:]')"
HASH="$(printf '%s' "$NORM" | openssl dgst -sha256 -hex | awk '{print $NF}')"
AUTH="Authorization: Bearer $CF_API_TOKEN"
REC=$(curl -sS -H "$AUTH" "https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/storage/kv/namespaces/${NS}/values/member:${HASH}" || true)
if ! printf '%s' "$REC" | grep -q '"status":"active"'; then
  echo "That email hash is not an active member. Run allowlist-add.sh first." >&2
  exit 2
fi
TOKEN="$(openssl rand -hex 32)"
EXP=$(( $(date +%s) * 1000 + 15 * 60 * 1000 ))
BODY=$(printf '{"h":"%s","exp":%s}' "$HASH" "$EXP")
curl -sS -X PUT "https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/storage/kv/namespaces/${NS}/values/login:${TOKEN}?expiration_ttl=900" \
  -H "$AUTH" -H "Content-Type: text/plain" --data "$BODY" >/dev/null
echo "https://oaudrey.com/minoan-midnight/members/auth?token=${TOKEN}"
echo "(expires in 15 minutes; one-time use; do not paste into a public chat)"
