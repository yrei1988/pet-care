#!/usr/bin/env bash
set -euo pipefail

: "${OPENAI_API_KEY:?Set OPENAI_API_KEY first (export OPENAI_API_KEY=...)}"

MODEL=${1:-"gpt-image-2"}
INPUT_IMAGE=${2:?"Provide input image path (png/webp/jpeg)"}
PROMPT=${3:-"Make it a clean flat illustration style"}
OUT=${4:-"output/edited.png"}
SIZE=${5:-"1024x1024"}
FORMAT=${6:-"png"}
BASE_URL=${OPENAI_BASE_URL:-"https://api.openai.com"}

mkdir -p "$(dirname "$OUT")"

resp_json=$(mktemp)
trap 'rm -f "$resp_json"' EXIT

mime="image/png"
case "${INPUT_IMAGE##*.}" in
  png|PNG) mime="image/png" ;;
  webp|WEBP) mime="image/webp" ;;
  jpg|JPG|jpeg|JPEG) mime="image/jpeg" ;;
  *) echo "Unsupported image type: $INPUT_IMAGE" >&2; exit 2 ;;
esac

curl -sS "$BASE_URL/v1/images/edits" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -F "model=$MODEL" \
  -F "prompt=$PROMPT" \
  -F "size=$SIZE" \
  -F "output_format=$FORMAT" \
  -F "image=@${INPUT_IMAGE};type=${mime}" \
  > "$resp_json"

if jq -e '.error' "$resp_json" >/dev/null; then
  jq -r '.error' "$resp_json" >&2
  exit 1
fi

jq -r '.data[0].b64_json' "$resp_json" | base64 -d 2>/dev/null > "$OUT" || \
jq -r '.data[0].b64_json' "$resp_json" | base64 -D > "$OUT"

echo "Wrote: $OUT"
