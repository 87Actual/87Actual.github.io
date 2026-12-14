# SYM/BRK (`symbrook.io`) — Storefront, Free Gallery, OSYM & Security Ledger

Static-first, zero-tracker storefront and open-signal hub built around the official **SYM/BRK** palette (**Burgundy**, **Gold**, **Hunter Green**, **Navy Blue**, **Vanilla**, and **Light Slate**).

See [`docs/BRAND_AND_ARCHITECTURE.md`](docs/BRAND_AND_ARCHITECTURE.md) for the complete `v1.0-baseline` brand, domain, pricing, and architecture specification, and [`docs/PURPLE_TEAM_RUNBOOK.md`](docs/PURPLE_TEAM_RUNBOOK.md) for the upgraded 3-layer security runbook.

## Pages Included
- `index.html` — **Company Home** (Akido Labs editorial bands + USWDS verification banner + real flagship screenshots)
- `product.html?p=ermias|codemas|dirtysocs` — **Product Landing Page** (Talos dark hero + proof bar, Zorin alternating real-UI features + lightbox + FAQ, Red Hat sticky sub-nav + tabbed use cases)
- `get.html?p=ermias|codemas|dirtysocs` — **Editions, Download & One-Time Purchase Page** (Zorin `/os/download/` hierarchy + transparent one-time ownership vs optional monthly callout + native `<dialog>` SHA-256 & checkout modals)
- `free.html` — **Free Gallery** (Spotify Web Player-inspired Deep Navy workspace with live `<search>`, left toolkit filters, real screenshot thumbnails, quick-launch modal, and sticky store bar)
- `osym.html` — **OSYM (Open Signal & Digital Safety)** (Always free: 3-lane switcher, IoT & telemetry focus, `Have I Been Pwned` / `CISA KEV` / `Shodan` / `VirusTotal` / `EFF` tools, tabbed **Business Infra: Small Business vs Enterprise**, playbooks, and Curated Reading)
- `security.html` + `.well-known/security.txt` — **CISA / NIST SSDF Security Ledger** (Filterable purple-team log, USWDS 3-step verification Process List, active + Phase-2 toolchain, signing fingerprint, RFC 9116 policy)

## Automated OSYM Daily Scout
- `scripts/osym_scout.py` + `.github/workflows/osym-scout.yml` runs daily at 14:00 UTC against CISA's official KEV JSON feed.
- Optional push notifications: set `OSYM_NTFY_URL` in GitHub Repository Secrets (e.g. `https://ntfy.sh/your-private-topic`).
- When new actively exploited CVEs drop, the workflow opens a pre-filled GitHub Issue draft so you can read the primary source and publish a plain-English card into `js/osym-data.js`.

## Deploy to Cloudflare Pages (`symbrook.io`)
1. Push this repo to GitHub (e.g. `87Actual/symbrook-site`).
2. In **Cloudflare Pages → Create project → Connect to Git**:
   - Build command: *(leave empty — pure static HTML/CSS/JS)*
   - Output directory: `/`
3. Attach `symbrook.io` (apex) + `www.symbrook.io`, serve free binaries + `.sha256` + `.cdx.json` SBOMs from Cloudflare R2 (`downloads.symbrook.io`), deploy `CodeMas` to `codemas.symbrook.io`, and leave `lab.symbrook.io` pointing to GitHub Pages.

## Local Preview
```bash
python3 -m http.server 8787
```
Open `http://127.0.0.1:8787/index.html`.
