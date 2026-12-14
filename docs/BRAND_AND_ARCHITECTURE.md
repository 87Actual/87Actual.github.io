# SYM/BRK (Symbrook) — Master Brand, Architecture & Storefront Baseline (`v1.0-baseline`)

This document is the permanent source of truth ("point of no return") for **SYM/BRK**'s visual identity, site architecture, pricing philosophy, security posture, and `OSYM` signal pipeline.

---

## 1. Brand Identity & Color System
- **Studio Name:** Symbrook
- **Wordmark:** `SYM/BRK` (and variants; pursue USPTO Trademark for software Class 9/42 and merch Class 25)
- **Typography:** **Public Sans** (USWDS editorial/UI sans) + **JetBrains Mono** (wordmark, specs, checksums, badges, CVEs)
- **Official Palette (Zero pure `#FFFFFF` or `#000000`):**
  - **Vanilla (Primary Light Canvas):** `#F6F2E9` (`--vanilla`), elevated `#FBF8F2` (`--vanilla-elevated`)
  - **Light Slate (Technical Surfaces & Tables):** `#E6ECF1` (`--slate-light`), subtle `#EFF3F6`, borders `#CCD6E0`
  - **Navy Blue (Primary Dark Authority & Light-Mode Ink):** `#091322` (`--navy-950`), `#101F35` (`--navy-900`), `#1D3557` (`--navy-800`)
  - **Burgundy (Primary CTAs, Proof Bar, `/` Slash, Critical Alerts):** `#7C1D2E` (`--burgundy-700`), hover `#5F1321`
  - **Hunter Green (Trust, Verification, Free Tiers, Checkmarks):** `#1B4332` (`--hunter-800`), hover `#245943`
  - **Brushed Gold (Precision Highlights, Pro Framing, Hairlines):** `#C59B38` (`--gold-500`), dark-surface accent `#DDB85C`

---

## 2. Domain & Subdomain Architecture (CNAME Plan)
Keep the experimental museum (`lab.symbrook.io`) intact while giving Symbrook an executive storefront at the apex domain:
- **`symbrook.io` (+ `www.symbrook.io`)** → Cloudflare Pages (this repository; zero build step; Cloudflare root CNAME flattening)
- **`lab.symbrook.io`** → GitHub Pages (`87Actual.github.io` — kept untouched as the R&D / Museum wing)
- **`codemas.symbrook.io`** → Cloudflare Pages (live compiled Flutter web build of CodeMas Free)
- **`downloads.symbrook.io`** → Cloudflare R2 public bucket (zero egress fees for signed installers, `.sha256`, `.cdx.json` SBOMs, and `.cosign.bundle` files)

---

## 3. Page Architecture & Reference Archetypes
| Route | Archetype / Inspiration | Core Purpose |
|---|---|---|
| `index.html` | Akido Labs + USWDS | Calm editorial Company Home, USWDS Official Verification Banner, engineering doctrine, flagship cards with real screenshots |
| `product.html?p=<slug>` | Talos Linux + Red Hat + Zorin OS | Sticky sub-nav, dark hero with studio screenshot + zoom lightbox, Burgundy 5-metric proof bar, alternating real-UI features, tabbed use cases, native FAQ |
| `get.html?p=<slug>` | Zorin `/os/download/` + Talos | Transparent **One-Time Purchase (Own v1.x Forever)** Pro card with honest anti-subscription rationale + frictionless **$0 Free Community** card + comparison grid + SHA-256 modal |
| `free.html` | Spotify Web Player (Dark Navy) | Browseable dark app shell with live `<search>`, left toolkit filters, real screenshot thumbnails, quick-launch modal, sticky store bar |
| `osym.html` | USWDS + Signal Intelligence | Never-paywalled **OSYM** hub: 3-lane depth switcher (`All Signal`, `Everyday & IoT`, `Builders & Telemetry`), public defense tools (`Have I Been Pwned`, `CISA KEV`, `Shodan`, `VirusTotal`, `EFF Cover Your Tracks`, `Privacy Guides`), embedded tabbed **Business Infra (`Small Business` vs `Enterprise`)**, IoT/telemetry playbooks, and mandatory Curated Reading |
| `security.html` | CISA Secure by Design + NIST SSDF | Structured Purple-Team Engagement Log, 3-step USWDS binary verification Process List, active + Phase-2 toolchain, signing fingerprint, and RFC 9116 `/.well-known/security.txt` |

---

## 4. Commercial & Pricing Philosophy (The Zorin Marriage)
1. **Free works effortlessly:** No login wall, no email gate, no dark patterns—great free tools earn trust and repeat visits.
2. **One-time ownership first:** Lead with one-time v1.x licenses (`js/catalog.js`) instead of forcing annual subscriptions for software running on the user's own hardware. If monthly is ever offered, price it transparently higher for short trials and explicitly advise buyers to choose one-time ownership if staying past ~3–4 months.
3. **Merchant of Record:** Wire **Polar.sh** or **Lemon Squeezy** hosted checkout links into `proCheckoutUrl` in `js/catalog.js` so global VAT/sales tax, invoicing, license keys, and buyer update portals work with zero custom backend.
4. **Security is never paywalled:** Core privacy, offline execution, SHA-256 verification, and fail-closed gates ship identically in Free and Pro editions.

---

## 5. Operational Assets Included in This Repo
- `docs/PURPLE_TEAM_RUNBOOK.md` — Upgraded 3-layer purple-team engagement runbook (adding `cargo-audit`, `cargo-deny`, `TFLint`, `OpenSSF Scorecard`, non-container `Syft`/`Grype`, `vexctl` OpenVEX, `Sigstore Cosign`, `Tetragon`/`Falco`, and `Playwright`).
- `.well-known/security.txt` — Machine-readable RFC 9116 vulnerability disclosure policy.
- `scripts/osym_scout.py` + `.github/workflows/osym-scout.yml` — Automated daily CISA KEV watcher that pushes alerts via `OSYM_NTFY_URL` and opens pre-filled GitHub Issue drafts so a human writes the plain-English OSYM briefing.
- `assets/screenshots/` — 12 live build captures pulled directly from `Ermias`, `CodeMas`, `DirtySOCS`, and `Veyepr`.
