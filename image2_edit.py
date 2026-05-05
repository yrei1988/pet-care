import base64
import mimetypes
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
    input_image = os.environ.get("OPENAI_IMAGE_IN")
    if not input_image:
        raise SystemExit("Set OPENAI_IMAGE_IN to an existing image path")

    prompt = os.environ.get("OPENAI_IMAGE_PROMPT", "Make it a clean flat illustration style")
    size = os.environ.get("OPENAI_IMAGE_SIZE", "1024x1024")
    out_path = Path(os.environ.get("OPENAI_IMAGE_OUT", "output/edited.png"))
    out_path.parent.mkdir(parents=True, exist_ok=True)

    mime, _ = mimetypes.guess_type(input_image)
    if not mime or not mime.startswith("image/"):
        raise SystemExit(f"Unsupported image type: {input_image}")

    with open(input_image, "rb") as f:
        resp = client.images.edits(
            model=model,
            image=f,
            prompt=prompt,
            size=size,
        )

    b64 = resp.data[0].b64_json
    if not b64:
        raise SystemExit("No b64_json returned; check model/params")

    out_path.write_bytes(base64.b64decode(b64))
    print(f"Wrote: {out_path}")


if __name__ == "__main__":
    main()
