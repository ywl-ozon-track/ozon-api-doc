"""Validate both upstream snapshots before touching either local copy."""
import json
import urllib.request
from datetime import date, datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
UPSTREAM = "https://raw.githubusercontent.com/MissiaL/ozon-api/main/references/"
MAX_AGE_DAYS = 30


def fetch(api):
    name = f"ozon-{api}-openapi.json"
    print(f"Fetching {name}...")
    with urllib.request.urlopen(UPSTREAM + name, timeout=60) as response:
        spec = json.load(response)
    paths = spec.get("paths")
    if not (str(spec.get("openapi", "")).startswith("3.") and
            isinstance(paths, dict) and paths and
            all(path.startswith("/") and isinstance(ops, dict) for path, ops in paths.items())):
        raise ValueError(f"{name}: invalid or empty OpenAPI 3 document")
    try:
        checked = date.fromisoformat(spec["x-source"]["checked_at"][:10])
    except (KeyError, TypeError, ValueError):
        print(f"::warning::{name}: missing or invalid x-source.checked_at")
    else:
        age = (datetime.now(timezone.utc).date() - checked).days
        print(f"{name}: {len(paths)} paths, upstream checked {checked}")
        if age > MAX_AGE_DAYS or age < 0:
            print(f"::warning::{name}: upstream check date {checked} ({age} days ago). Verify freshness.")
    return name, json.dumps(spec, ensure_ascii=False, indent=2)


def sync():
    snapshots = [fetch(api) for api in ("seller", "performance")]
    for directory in (ROOT / "specs", ROOT / "docs" / "public"):
        directory.mkdir(parents=True, exist_ok=True)
        for name, data in snapshots:
            (directory / name).write_text(data, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    sync()
