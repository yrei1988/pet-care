#!/usr/bin/env bash
set -euo pipefail

: "${OPENAI_API_KEY:?Set OPENAI_API_KEY first (export OPENAI_API_KEY=...)}"

MODEL=${1:-"gpt-image-2"}
PROMPT=${2:-"A minimal flat illustration of a red panda reading a book, white background"}
OUT=${3:-"output/gpt-image.png"}
SIZE=${4:-"1024x1024"}
QUALITY=${5:-"auto"}        # auto|low|medium|high (GPT image models)
FORMAT=${6:-"png"}          # png|webp|jpeg
BACKGROUND=${7:-"auto"}     # auto|transparent|opaque (GPT image models)
BASE_URL=${OPENAI_BASE_URL:-"https://api.openai.com"}

mkdir -p "$(dirname "$OUT")"

resp_json=$(mktemp)
trap 'rm -f "$resp_json"' EXIT

curl -sS "$BASE_URL/v1/images/generations" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -d "$(jq -n \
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
      }'
    )" \
  > "$resp_json"

# Fail fast on API errors
if jq -e '.error' "$resp_json" >/dev/null; then
  jq -r '.error' "$resp_json" >&2
  exit 1
fi

jq -r '.data[0].b64_json' "$resp_json" | base64 -d 2>/dev/null > "$OUT" || \
jq -r '.data[0].b64_json' "$resp_json" | base64 -D > "$OUT"

echo "Wrote: $OUT"
# Print some usage stats when present
jq -r '.usage? // empty' "$resp_json" || true
