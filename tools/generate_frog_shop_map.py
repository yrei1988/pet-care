#!/usr/bin/env python3
"""Generate a cute-clean map illustration for the shop location.

Uses OpenAI-compatible Images API.

Env vars:
- OPENAI_API_KEY
- OPENAI_BASE_URL (e.g. https://api.vectorengine.cn/v1)

Outputs:
- public/map/map-frogshop.png

Notes:
- This is an ORIGINAL illustration (not a navigation map).
- Avoids real map-provider styling and avoids reproducing exact copyrighted tiles.
"""

from __future__ import annotations

import base64
import os
from pathlib import Path

import httpx

OUT_PATH = Path("public/map/map-frogshop.png")


def require_env(name: str) -> str:
    value = os.getenv(name)
    if not value:
        raise SystemExit(f"Missing env var: {name}")
    return value


def post_image(*, base_url: str, api_key: str, payload: dict) -> bytes:
    headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
    url = base_url.rstrip("/") + "/images/generations"
    with httpx.Client(timeout=180) as client:
        r = client.post(url, headers=headers, json=payload)

    if r.status_code != 200:
        msg = r.text
        if len(msg) > 1500:
            msg = msg[:1500] + "..."
        raise SystemExit(f"Image generation failed: HTTP {r.status_code}\n{msg}")

    data = r.json()
    try:
        b64 = data["data"][0]["b64_json"]
    except Exception:
        raise SystemExit(f"Unexpected response shape: {data}")

    return base64.b64decode(b64)


def main() -> None:
    api_key = require_env("OPENAI_API_KEY")
    base_url = require_env("OPENAI_BASE_URL")

    prompt = (
        "Create an original cute-clean map illustration (NOT a real navigation map, not based on any map provider tiles). "
        "Style: modern minimal MQSTR-like, crisp, calm, high readability, rounded shapes, soft shadows, pastel palette with frog-green accents. "
        "Scene layout (approximate, original): a wide diagonal elevated road across the upper half; a second wide curved road across the lower half; "
        "a cluster of residential blocks in the middle; green park blocks on the left-bottom; a river/canal strip on the right. "
        "Place ONE prominent location pin near the center-left of the residential cluster. Pin style: cute frog theme (green pin with simple frog face). "
        "Add a neat label card next to the pin with EXACT Chinese text: '泡泡爪爪' and '南京市秦淮区星海路8-1号一层'. "
        "Do not include any other readable text. No logos. No watermark. No real place names. "
        "Composition: 16:9 wide, plenty of negative space, looks good inside a website card."
    )

    payload = {
        "model": "gpt-image-2",
        "prompt": prompt,
        "size": "1792x1024",
        "quality": "high",
        "output_format": "png",
        "background": "opaque",
    }

    img_bytes = post_image(base_url=base_url, api_key=api_key, payload=payload)
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_bytes(img_bytes)
    print(f"Wrote {OUT_PATH} ({OUT_PATH.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
