#!/usr/bin/env python3
"""Generate 3 carousel images for a frog-themed pet grooming shop (China style).

This script calls an OpenAI-compatible Images API endpoint.

Required env vars:
- OPENAI_API_KEY
- OPENAI_BASE_URL (e.g. https://api.vectorengine.cn/v1)

Outputs:
- public/imagegen/carousel-1-reception.png
- public/imagegen/carousel-2-wash.png
- public/imagegen/carousel-3-groom.png

Safety:
- Does not log API keys.
"""

from __future__ import annotations

import base64
import os
from pathlib import Path

import httpx

OUT_DIR = Path("public/imagegen")


def require_env(name: str) -> str:
    v = os.getenv(name)
    if not v:
        raise SystemExit(f"Missing env var: {name}")
    return v


def post_image(*, base_url: str, api_key: str, payload: dict) -> bytes:
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }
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

    OUT_DIR.mkdir(parents=True, exist_ok=True)

    prompts = [
        (
            "carousel-1-reception.png",
            "A photorealistic interior wide-angle photo of a modern pet grooming shop in China with a subtle cute frog theme. "
            "Area: front desk + waiting lounge. Details: clean reception counter, warm wooden accents, green-and-cream palette, "
            "frog-shaped wall decor (no brand logos), soft diffused lighting, neat product shelves, small indoor plants, cozy seating, "
            "Chinese-style minimal signage shapes but NO readable text. Hygienic, tidy, premium, friendly. "
            "Composition: 16:9 wide, eye-level, slightly wide lens, clear depth, lots of usable negative space for website carousel overlay. "
            "No people, no animals, no watermark.",
        ),
        (
            "carousel-2-wash.png",
            "A photorealistic interior wide-angle photo of a modern pet grooming shop in China with a subtle cute frog theme. "
            "Area: washing zone. Details: anti-slip floor with light gray speckle texture, stainless pet washing tubs with gentle curves, "
            "hose sprayer, neatly organized disinfectant station, labeled storage cabinets (but labels must be abstract shapes with no readable text), "
            "clean towels, wall-mounted tool storage, frog green accent tiles and small frog icons as decor. "
            "Bright clean lighting, hygienic, professional. Composition: 16:9 wide, eye-level, slightly wide lens. "
            "No people, no animals, no watermark.",
        ),
        (
            "carousel-3-groom.png",
            "A photorealistic interior wide-angle photo of a modern pet grooming shop in China with a subtle cute frog theme. "
            "Area: grooming + drying zone. Details: grooming table center, professional blow dryer equipment, tool wall with scissors and brushes silhouettes, "
            "soft ambient lighting, acoustic panels, clean cable management, frog-themed color accents and small frog lamp or wall decor. "
            "Comfortable, premium, tidy. Composition: 16:9 wide, eye-level, slightly wide lens, clean perspective. "
            "No people, no animals, no watermark, no readable text.",
        ),
    ]

    for filename, prompt in prompts:
        out_path = OUT_DIR / filename
        payload = {
            "model": "gpt-image-2",
            "prompt": prompt,
            "size": "2048x1152",
            "quality": "high",
            "output_format": "png",
            "background": "opaque",
        }
        img_bytes = post_image(base_url=base_url, api_key=api_key, payload=payload)
        out_path.write_bytes(img_bytes)
        print(f"Wrote {out_path} ({out_path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
