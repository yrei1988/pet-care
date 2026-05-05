#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

PORT="${PORT:-5173}"

if [[ -f ".env" ]]; then
  set -a
  # shellcheck disable=SC1091
  source ".env"
  set +a
fi

echo "Serving: $ROOT_DIR"
echo "URL: http://127.0.0.1:${PORT}/index.html"
echo "Tip: open http://127.0.0.1:${PORT}/index.html#gallery"

python3 -m http.server "$PORT"

