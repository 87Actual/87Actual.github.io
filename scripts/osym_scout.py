#!/usr/bin/env python3
"""
SYM/BRK OSYM Daily Scout — Zero-dependency CISA KEV monitor.
Polls CISA's official Known Exploited Vulnerabilities JSON catalog, diffs against
data/osym-seen.json, writes a human-ready draft briefing to stdout / file, and
optionally sends a push notification via ntfy.sh (OSYM_NTFY_URL).

Never auto-publishes AI slop to the live site: notifies the builder so a human
reads the primary advisory and publishes only real signal to js/osym-data.js.
"""

from __future__ import annotations

import json
import os
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

KEV_URL = "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json"
ROOT = Path(__file__).resolve().parent.parent
SEEN_PATH = ROOT / "data" / "osym-seen.json"
DRAFT_PATH = ROOT / "data" / "osym-latest-draft.md"


def fetch_kev() -> list[dict]:
    req = urllib.request.Request(KEV_URL, headers={"User-Agent": "SYMBRK-OSYM-Scout/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    return payload.get("vulnerabilities", [])


def load_seen() -> set[str]:
    if not SEEN_PATH.exists():
        return set()
    data = json.loads(SEEN_PATH.read_text(encoding="utf-8"))
    return set(data.get("seen_cves", []))


def save_seen(cves: set[str]) -> None:
    SEEN_PATH.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "updated_utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "seen_cves": sorted(cves),
    }
    SEEN_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")


def send_ntfy(ntfy_url: str, title: str, body: str) -> None:
    req = urllib.request.Request(
        ntfy_url,
        data=body.encode("utf-8"),
        method="POST",
        headers={
            "Title": title,
            "Priority": "default",
            "Tags": "shield,rotating_light",
        },
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        resp.read()


def format_draft(items: list[dict]) -> str:
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    lines = [
        f"# OSYM CISA KEV Draft — {today}",
        "",
        f"New actively exploited vulnerabilities detected: **{len(items)}**",
        "",
        "Review the primary links below. If relevant to Everyday/IoT, Builders/Telemetry, or Business Infra, write a plain-English entry in `js/osym-data.js` and push.",
        "",
    ]
    for v in items:
        cve = v.get("cveID", "UNKNOWN")
        vendor = v.get("vendorProject", "Unknown Vendor")
        product = v.get("product", "Unknown Product")
        name = v.get("vulnerabilityName", "")
        added = v.get("dateAdded", "")
        due = v.get("dueDate", "")
        action = v.get("requiredAction", "")
        notes = v.get("notes", "")
        ransom = v.get("knownRansomwareCampaignUse", "Unknown")

        lines.extend([
            f"## {cve} — {vendor} {product}",
            f"- **Vulnerability:** {name}",
            f"- **CISA KEV Added:** {added} · **Due Date:** {due} · **Ransomware Use:** {ransom}",
            f"- **Required Action:** {action}",
            f"- **Primary References:** {notes or 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog'}",
            "- **Plain-English SYM/BRK Take (fill in if publishing):**",
            "  - *Who actually needs to care:* ",
            "  - *5-minute action:* ",
            "",
        ])
    return "\n".join(lines)


def main() -> int:
    vulns = fetch_kev()
    seen = load_seen()
    all_ids = {v["cveID"] for v in vulns if "cveID" in v}

    if not seen:
        # First-run bootstrap: seed history and surface only the 3 most recent additions
        vulns_sorted = sorted(vulns, key=lambda v: v.get("dateAdded", ""), reverse=True)
        new_items = vulns_sorted[:3]
    else:
        new_items = [v for v in vulns if v.get("cveID") not in seen]

    save_seen(seen | all_ids)

    if not new_items:
        print("OSYM Scout: 0 new CISA KEV entries today.")
        if DRAFT_PATH.exists():
            DRAFT_PATH.unlink()
        return 0

    draft = format_draft(new_items)
    DRAFT_PATH.write_text(draft, encoding="utf-8")
    print(f"OSYM Scout: {len(new_items)} new CISA KEV entries written to {DRAFT_PATH}")

    ntfy_url = os.environ.get("OSYM_NTFY_URL", "").strip()
    if ntfy_url:
        summary_lines = [
            f"- {v.get('cveID')}: {v.get('vendorProject')} {v.get('product')}"
            for v in new_items[:6]
        ]
        if len(new_items) > 6:
            summary_lines.append(f"...and {len(new_items) - 6} more.")
        send_ntfy(
            ntfy_url,
            title=f"OSYM Scout: {len(new_items)} new CISA KEV alert(s)",
            body="\n".join(summary_lines),
        )
        print("OSYM Scout: Sent push notification via OSYM_NTFY_URL.")

    return 0


if __name__ == "__main__":
    sys.exit(main())
