#!/usr/bin/env bash
set -euo pipefail

: "${OPENAI_API_KEY:?Set OPENAI_API_KEY}"
BASE_URL=${OPENAI_BASE_URL:-"https://api.openai.com"}

MODEL=${1:-"gpt-image-2"}
PROMPT=${2:-"test"}
SIZE=${3:-"1024x1024"}
QUALITY=${4:-"high"}
FORMAT=${5:-"png"}
BACKGROUND=${6:-"opaque"}

payload=$(jq -n \
  --arg model "$MODEL" \
  --arg prompt "$PROMPT" \
  --arg size "$SIZE" \
  --arg quality "$QUALITY" \
  --arg format "$FORMAT" \
  --arg background "$BACKGROUND" \
  '{
    model:$model,
    prompt:$prompt,
    n:1,
    size:$size,
    quality:($quality | if . == "auto" then empty else . end),
    output_format:$format,
    background:($background | if . == "auto" then empty else . end)
  }')

printf 'BASE_URL=%s\n' "$BASE_URL"
printf 'payload bytes=%s\n' "${#payload}"
printf '%s\n' "$payload" | head -c 600
printf '\n--- response ---\n'

curl -sS "$BASE_URL/v1/images/generations" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -d "$payload" | head -c 600
printf '\n'
