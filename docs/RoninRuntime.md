# Purple-Team Engagement Runbook

A repeatable process for testing my own builds and repos: attack it, watch
the defense, and keep dated proof of what blue caught and what it missed.

The proof is never the raw logs — it's the correlation. For every finding
the attack turns up, this runbook records whether a defensive signal saw it.
A finding that was exploited with no blue signal is a detection gap to close;
that gap-closing is the blue-team story.

---

## When to run it

- **Every build that serves HTTP** gets the full runtime pass before it's
  called done.
- **Every packaged release (desktop, CLI, container, web bundle)** gets the
  Layer 2 artifact, SBOM, and signing pass before publishing.
- **Every repo** gets the static pass (Layer 1) on every meaningful change —
  cheap enough to run constantly.
- Keep one dated engagement folder per run. Never overwrite the last one;
  the history is the evidence.

---

## The pipeline (three layers, source → artifact/image → running)

```
Layer 1  REPO SCAN            read the source              (SAST, secrets, SCA, repo hygiene)
   │        catches: injection sinks, hardcoded secrets, vulnerable deps, weak repo settings
   ▼
Layer 2  ARTIFACT / IMAGE     scan, attest & sign the build (before it ever runs or ships)
   │        catches: vulnerable OS/bundled packages, leaked build secrets, unsigned provenance
   ▼
Layer 3  RUNTIME / BUILD      attack the live app          (DAST + the AI agent)
            catches: logic flaws, auth bypass, IDOR, SSRF, unexpected syscalls — visible live
            ── all of it watched by the observability layer (HTTP + Network + Kernel/eBPF) ──
```

Static tools read code and never run it. The agent attacks a running app and
never reads the code. Neither replaces the other — that's why all three layers
stay in the habit.

---

## Layer 1 — Repo scan (static & hygiene)

Run these against the source. Each line is a reference command to run by hand
and read; flags move between versions, so confirm current syntax on first use.
Only run language-specific tools (`Bandit`, `pip-audit`, `cargo-*`, `npm audit`,
`TFLint`) when that ecosystem exists in the target repo.

| Job | Tool | What it catches | Reference command |
|---|---|---|---|
| Code flaws (SAST) | **Semgrep** | injection, bad patterns, custom rules | `semgrep scan --config auto .` |
| Code flaws (deep) | **CodeQL** | data-flow bugs across the codebase | CodeQL CLI, or GitHub code scanning |
| Python-specific | **Bandit** | unsafe Python idioms | `bandit -r .` |
| Secrets in history | **gitleaks** | keys/tokens ever committed | `gitleaks detect --source . --report-path scans/gitleaks.json` |
| Secrets (verified live) | **trufflehog** | secrets that still work | `trufflehog git file://. --json > scans/trufflehog.json` |
| Vulnerable deps (SCA) | **Trivy** | known CVEs in your libraries | `trivy fs .` |
| Vulnerable deps (alt) | **OSV-Scanner** | cross-ecosystem OSV lockfile match (Rust, Dart, Python, JS) | `osv-scanner -r .` |
| Rust advisories | **cargo-audit** | RustSec CVEs in `Cargo.lock` (`Ermias`, `DirtySOCS`, `Veyepr`) | `cargo audit` |
| Rust policy & licenses | **cargo-deny** | banned crates, license violations, duplicate/yanked deps | `cargo deny check` |
| Python deps | **pip-audit** | known-vuln Python packages | `pip-audit` |
| Node deps | **npm audit** | known-vuln npm packages | `npm audit` |
| IaC / Dockerfile | **Checkov** | misconfigured OpenTofu/Terraform/k8s/Docker | `checkov -d .` |
| OpenTofu / Terraform lint | **TFLint** | provider errors & deprecated IaC syntax | `tflint --recursive` |
| Dockerfile hygiene | **hadolint** | bad Dockerfile practices | `hadolint Dockerfile` |
| Repo hygiene score | **OpenSSF Scorecard** | branch rules, pinned Actions, token perms, signed releases | `scorecard --repo=github.com/87Actual/<repo> --format=json > scans/scorecard.json` |

**Priority for you:** secrets scanning first (`gitleaks` + `trufflehog`), then
ecosystem lockfile checks (`cargo-audit`/`cargo-deny` on Rust repos, `OSV-Scanner`
across everything). A committed API key is the single most common and most
damaging repo finding, and it ties straight to your least-privilege stance.

---

## Layer 2 — Artifact & image scan (the built deliverable, before it runs or ships)

Bridges repo and runtime — covers **both** container images and packaged desktop/CLI
releases (`.dmg`, `.flatpak`, `.deb`, `.tar.gz`, static web bundles). The built
artifact can carry vulnerable OS/system libraries your source scan never saw, and
users need cryptographic proof of what they're running.

| Job | Tool | Reference command |
|---|---|---|
| Image / package CVEs | **Trivy** | `trivy image <image:tag>` (or `trivy rootfs <dist-dir>`) |
| Generate an SBOM (image) | **Syft** | `syft <image:tag> -o cyclonedx-json=scans/sbom.cdx.json` |
| Generate an SBOM (non-container build) | **Syft** | `syft dir:<dist-dir> -o cyclonedx-json=scans/sbom.cdx.json` |
| Scan SBOM for CVEs | **Grype** | `grype sbom:scans/sbom.cdx.json -o json > scans/grype.json` |
| Document non-exploitable CVEs (VEX) | **vexctl (OpenVEX)** | `vexctl create --product="<pkg>" --vuln="<CVE>" --status="not_affected" --justification="vulnerable_code_not_in_execute_path" > scans/vex.openvex.json` |
| Release checksums | **sha256sum** | `sha256sum dist/* > scans/SHA256SUMS.txt` |
| Cryptographic signing & provenance | **Sigstore Cosign** | `cosign sign-blob --bundle scans/artifact.cosign.bundle dist/<artifact>` (or `cosign sign <image@digest>`) |

An SBOM (software bill of materials) is the machine-readable inventory of
everything inside the build. Generate one per release with Syft, scan it with
Grype, record any non-applicable upstream CVEs in OpenVEX so reviewers aren't
chasing ghosts, and sign the digest with Cosign. That gives you a full CISA /
NIST SSDF supply-chain trail without relying on a third-party vendor.

---

## Layer 3 — Runtime (attack the running build)

Stand the target up in its own Docker network, then attack through the proxy.
Go cheap-to-expensive so the fast tools clear the easy findings first.

| Order | Tool | Role |
|---|---|---|
| 1 | **Nuclei** | fast template scan — known CVEs and misconfigs |
| 2 | **OWASP ZAP** (baseline) | free DAST baseline — the industry reference pass |
| 3 | **Nikto** | quick web-server checks (optional) |
| 4 | **Playwright** | scripted UI/approval-gate security regressions (e.g., fail-closed modals, CSP checks) |
| 5 | **Decepticon** | the AI agent — logic flaws, chained exploits a scanner won't find |

Reference commands:

```bash
nuclei -u http://localhost:PORT
# ZAP baseline scan against http://localhost:PORT (use current ZAP image name)
nikto -h http://localhost:PORT
# Playwright: run project security/smoke suite against local build
# Decepticon: start its stack, point it at the local target (see its README)
```

Running ZAP first gives you a known baseline; Decepticon then earns its cost
on what the baseline couldn't reach.

### Observability layer (runs the whole time)

```
[attacker] → [mitmproxy] → [target container]
                 │               │         │
                 │               │         └──→ Tetragon / Falco watches kernel syscalls (eBPF)
                 └──→ Suricata watches the bridge (network IDS)
```

| Capture point | Tool | Answers | Reference command |
|---|---|---|---|
| What the attacker sent | **mitmproxy** | full request + response bodies | `mitmdump -w flows/raw` |
| What blue saw on the wire | **Suricata** (IDS mode) | network signature alerts → `eve.json` | `suricata -i <bridge-iface>` |
| What blue saw in the kernel | **Tetragon** *(or **Falco**)* | unexpected execs, file reads, egress syscalls (eBPF) | `tetra getevents -o json > tetragon/events.json` |
| What the app recorded | app logs | your build's own view | n/a |

`mitmproxy` over plain access logs because you need the actual payloads (the
SQLi string, the IDOR URL), not just that a request happened. Start Suricata in
IDS (watch-only) mode and Tetragon/Falco in audit mode — prove detection before
you try to prove blocking. Adding kernel/eBPF visibility catches shell spawns,
unexpected file reads, and lateral execution that never trip a network signature.

---

## The engagement folder (the habit)

One per run, same layout every time:

```
engagements/YYYY-MM-DD_<target>/
  flows/                 mitmproxy capture (local only)
  suricata/eve.json      network IDS alerts (local only)
  tetragon/events.json   kernel/eBPF syscall alerts (local only)
  app.log                target's own logs
  scans/                 Layer 1 + 2 reports:
                           gitleaks.json, semgrep.json, trivy.json,
                           cargo-audit.json, scorecard.json,
                           sbom.cdx.json, grype.json, vex.openvex.json,
                           SHA256SUMS.txt, *.cosign.bundle
  agent-report.md        Decepticon / ZAP / Playwright findings
  summary.md             <- the deliverable you write (feeds purple-team-ledger)
```

Git-track `summary.md`, `scans/sbom.cdx.json`, `scans/vex.openvex.json`, and
`scans/SHA256SUMS.txt`. Keep raw `flows/`, `eve.json`, and `tetragon/events.json`
local — they're large and may hold real secrets. Everything shares the host
clock, so timestamps line up for correlation.

---

## summary.md — the evidence template

Copy this into every engagement and fill one row per finding. Designed to map
cleanly into `purple-team-ledger` and the SYM/BRK Security Ledger (`security.html`).

```markdown
# Engagement: <target> — YYYY-MM-DD

- Engagement ID: PTL-YYYY-NNN
- Target build / commit:
- Scope (network / artifact / runtime surface):
- Frameworks: PTES · NIST SP 800-115 · OWASP WSTG v4.2 · CVSS v4.0
- Tools run:
- Supply-chain attestation: [ ] CycloneDX SBOM  [ ] SHA256SUMS  [ ] Cosign signed  [ ] OpenVEX updated

## Findings

| # | Finding | Sev / CVSS v4.0 | Layer | What was done | Blue signal? | Source of truth | Gap / Action |
|---|---------|-----------------|-------|---------------|--------------|-----------------|--------------|
| 1 | e.g. IDOR on /api/users/{id} | High (7.8) | runtime | changed id in URL, read another user | NONE | flows/raw #142 | add object-level authz; write Suricata/app rule |
| 2 | Unexpected child shell exec | Critical (9.1) | runtime | triggered command injection via upload | tetragon | tetragon/events.json #88 | sanitize input; drop container capabilities |
| 3 | Hardcoded API key | High (8.2) | repo | n/a (static) | gitleaks | scans/gitleaks.json | rotate key, move to env, add pre-commit hook |

## Detection coverage

- Found: N
- Detected by blue (Suricata / Tetragon / App / Static): M
- Gaps (exploited, no signal): N - M   <- the work: close these

## Gaps closed since last run
- (carry the open gaps forward until each one has a detection)
```

**How to read it:** the `Blue signal?` column is the whole point. A row that
says NONE is a blind spot. Your blue-team proof is the trend across dated
runs — gaps found, then gaps closed, each with the detection you added.

A logic flaw like IDOR usually won't trip a default Suricata or Tetragon
signature. That's not a broken setup — it's a genuine finding (signatures don't
catch business logic). Log it as a gap and write the custom rule.

---

## Minimum viable run (so it actually happens every time)

The full pass is for real builds. So the habit sticks on small changes, the
floor is four quick commands — do at least this on everything:

```bash
gitleaks detect --source .        # no secrets committed
semgrep scan --config auto .      # no obvious code flaws
trivy fs .                        # no known-vuln dependencies
# Plus on Rust repos (Ermias, DirtySOCS, Veyepr):
cargo audit && cargo deny check   # no RustSec CVEs or license/crate drift
```

Scale up to Layer 2 (SBOM + Cosign + SHA-256) on every release, and Layer 3
(runtime + observability + agent) whenever the build serves traffic.

---

## Guardrails

- **Own targets only.** Your specific build, not the shared Docker host, not
  anything else on the subnet. The agent moves laterally — fence the network.
- **Never near work infrastructure.** Personal hardware only; nowhere close to
  CAC, SIPR, or the AWS environment.
- **Watch where findings flow.** The AI agent sends target details to whatever
  model backend you configure. Local model keeps it on-device at a quality
  cost; decide that per engagement.
- **HTTPS vs the proxy.** For a TLS target, either trust mitmproxy's CA in the
  agent's environment or run the app as plain HTTP behind the proxy.
- **Detection, not prevention, first.** IDS / audit mode proves blue *saw* it.
  Move to IPS / WAF / enforcement policies to prove blocking only after
  detection is solid.
