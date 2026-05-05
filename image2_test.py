import base64
import os
from pathlib import Path

from openai import OpenAI


def main() -> None:
    api_key = os.environ.get("OPENAI_API_KEY")
    if not api_key:
        raise SystemExit("Set OPENAI_API_KEY first (export OPENAI_API_KEY=...)")

    base_url = os.environ.get("OPENAI_BASE_URL")
    client = OpenAI(api_key=api_key, base_url=base_url) if base_url else OpenAI(api_key=api_key)

    model = os.environ.get("OPENAI_IMAGE_MODEL", "gpt-image-2")
    prompt = os.environ.get(
        "OPENAI_IMAGE_PROMPT",
        "A minimal flat illustration of a red panda reading a book, white background",
    )
    size = os.environ.get("OPENAI_IMAGE_SIZE", "1024x1024")
    quality = os.environ.get("OPENAI_IMAGE_QUALITY")  # optional
    background = os.environ.get("OPENAI_IMAGE_BACKGROUND")  # optional
    out_path = Path(os.environ.get("OPENAI_IMAGE_OUT", "output/gpt-image.png"))
    out_path.parent.mkdir(parents=True, exist_ok=True)

    resp = client.images.generate(
        model=model,
        prompt=prompt,
        size=size,
        quality=quality,
        background=background,
        # `response_format` varies by API/model; b64_json is returned for image models.
    )

    b64 = resp.data[0].b64_json
    if not b64:
        raise SystemExit("No b64_json returned; check model/params")

    out_path.write_bytes(base64.b64decode(b64))
    print(f"Wrote: {out_path}")

    usage = getattr(resp, "usage", None)
    if usage:
        print("usage:", usage)


if __name__ == "__main__":
    main()
