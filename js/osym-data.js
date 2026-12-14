/* ==========================================================================
   SYM/BRK — OSYM (Open Signal, Digital Safety, IoT, Telemetry & Curated Reading)
   Edit or append entries here whenever the daily CISA KEV scout flags a real
   story worth a plain-English write-up. Zero paywall, forever.
   ========================================================================== */

window.SYMBRK_OSYM = {
  lastUpdated: "2026-12-13",

  // Active Signal Briefings (filtered by everyday / builders / all)
  briefings: [
    {
      id: "OSYM-2026-014",
      date: "2026-12-12",
      lane: "everyday",
      tags: ["Everyday Safety", "IoT & Routers", "Active Exploitation"],
      severity: "critical",
      statusLabel: "Actively Exploited · Patch Now",
      title: "Home & SOHO Edge Routers Targeted for Silent Botnet Enrollment",
      whoCares: "Anyone running consumer or small-office routers with remote administration enabled, outdated firmware, or UPnP left open to the internet.",
      fiveMinFix: "Log into your router admin page, update firmware, turn off WAN remote management and UPnP, and move smart TVs/cameras onto an isolated Guest/IoT VLAN.",
      tech: {
        cve: "CISA KEV Edge / SOHO Pattern",
        cvss: "9.8 Critical (Network / No Auth)",
        kevAdded: "Active in CISA KEV Catalog",
        affected: "Unpatched consumer/SOHO routers & exposed IoT gateways",
        telemetryNote: "Watch outbound DNS/TLS spikes from IoT subnets on unexpected ports using Suricata or router flow logs.",
        sourceLabel: "CISA Known Exploited Vulnerabilities Catalog",
        sourceUrl: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
      }
    },
    {
      id: "OSYM-2026-013",
      date: "2026-12-10",
      lane: "builders",
      tags: ["Builders & Ops", "Telemetry & Privacy", "Linux / Endpoints"],
      severity: "watch",
      statusLabel: "Watch · Harden Telemetry",
      title: "Silent Telemetry & Unverified Extension Exfiltration in Dev Toolchains",
      whoCares: "Developers, homelabbers, and analysts running third-party IDE extensions, browser plugins, or unpinned container images on boxes with SSH keys and local tokens.",
      fiveMinFix: "Audit installed browser/editor extensions, pin GitHub Actions to commit SHAs, and run outbound checks with mitmproxy or local firewall rules before trusting new tooling.",
      tech: {
        cve: "Supply-Chain / Egress Pattern",
        cvss: "8.1 High (Credential Exposure)",
        kevAdded: "Ongoing Ecosystem Advisory",
        affected: "Dev workstations with broad local env/token access",
        telemetryNote: "Pair eBPF syscall auditing (Tetragon / DirtySOCS) with egress allowlists so unexpected outbound POSTs fail closed.",
        sourceLabel: "CISA Secure by Design Guidance",
        sourceUrl: "https://www.cisa.gov/securebydesign"
      }
    },
    {
      id: "OSYM-2026-012",
      date: "2026-12-08",
      lane: "everyday",
      tags: ["Everyday Safety", "Browsers & OS", "Patched"],
      severity: "resolved",
      statusLabel: "Patch Available · Verify Update",
      title: "Browser Rendering Zero-Day Patched Across Major Desktop & Mobile Engines",
      whoCares: "Everyone browsing the web on Chromium-based browsers, Safari, or Firefox—especially on laptops that stay open for weeks without restarting the browser.",
      fiveMinFix: "Click 'About' in your browser settings right now and hit Relaunch. Patches do not apply while tabs stay open.",
      tech: {
        cve: "Browser Engine Zero-Day Class",
        cvss: "8.8 High (Drive-by RCE)",
        kevAdded: "Vendor Security Release Published",
        affected: "Unrestarted desktop & mobile browsers",
        telemetryNote: "Verify automatic updates are active and check browser tracking surface via EFF Cover Your Tracks.",
        sourceLabel: "CISA Current Cybersecurity Advisories",
        sourceUrl: "https://www.cisa.gov/news-events/cybersecurity-advisories"
      }
    },
    {
      id: "OSYM-2026-011",
      date: "2026-12-05",
      lane: "builders",
      tags: ["Builders & Ops", "IoT / Edge", "Telemetry"],
      severity: "watch",
      statusLabel: "Watch · Audit Exposure",
      title: "Exposed Local AI Endpoints & Unauthenticated Telemetry Dashboards",
      whoCares: "Builders running Ollama, Open WebUI, Grafana, Prometheus, or home-lab IoT brokers on LANs or VPS hosts without binding strictly to localhost or a VPN.",
      fiveMinFix: "Bind local model servers and telemetry UIs strictly to 127.0.0.1 (never 0.0.0.0 on a public NIC), put remote access behind WireGuard/Tailscale, and verify with a quick external port check.",
      tech: {
        cve: "Misconfiguration / CWE-306 (Missing Auth)",
        cvss: "8.6 High (Data & Compute Exposure)",
        kevAdded: "Recurring Field Finding",
        affected: "Self-hosted LLM APIs, Prometheus/Grafana, MQTT IoT brokers",
        telemetryNote: "Verify from an external connection (or your router firewall logs) that zero internal telemetry or AI ports respond on your own public IP.",
        sourceLabel: "NIST SP 800-207 Zero Trust Architecture",
        sourceUrl: "https://csrc.nist.gov/publications/detail/sp/800-207/final"
      }
    }
  ],

  // Free Public Defense, Breach-Check, IoT & Telemetry Tools
  tools: [
    {
      badge: "Breach Check",
      tone: "burgundy",
      name: "Have I Been Pwned",
      desc: "Check if your email addresses, passwords, or domains have appeared in known data breaches—and subscribe to free future breach alerts.",
      url: "https://haveibeenpwned.com/"
    },
    {
      badge: "Active Exploits",
      tone: "hunter",
      name: "CISA KEV Catalog",
      desc: "The authoritative federal list of vulnerabilities confirmed to be actively exploited in the wild—cuts through 99% of CVE hype.",
      url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
    },
    {
      badge: "Telemetry Test",
      tone: "gold",
      name: "EFF Cover Your Tracks",
      desc: "Inspect how your browser leaks tracking telemetry and unique device fingerprints across the open web.",
      url: "https://coveryourtracks.eff.org/"
    },
    {
      badge: "File & Hash Check",
      tone: "slate",
      name: "VirusTotal",
      desc: "Inspect suspicious files, URLs, and SHA-256 hashes across 70+ security engines before running unknown downloads.",
      url: "https://www.virustotal.com/"
    },
    {
      badge: "DNS & Telemetry",
      tone: "burgundy",
      name: "DNSLeakTest",
      desc: "Verify whether your ISP, router, or VPN is leaking unencrypted DNS queries—strictly inspects only your own active connection.",
      url: "https://www.dnsleaktest.com/"
    },
    {
      badge: "Privacy Playbook",
      tone: "hunter",
      name: "Privacy Guides",
      desc: "Independent, community-vetted recommendations for encrypted DNS, browsers, password managers, and reducing device telemetry.",
      url: "https://www.privacyguides.org/"
    }
  ],

  // Embedded Business Infrastructure Tab (Small Business vs Enterprise)
  businessInfra: {
    small: {
      eyebrow: "Small Business (1–50 Seats)",
      title: "High-leverage defenses without a dedicated SOC team.",
      lead: "Small teams get hit by the same automated scans and phishing kits as Fortune 500s, without the budget. Focus on the 20% of controls that stop 90% of real incidents.",
      cards: [
        {
          title: "Identity & Phishing-Resistant MFA",
          body: "Turn on hardware security keys or passkeys for email, banking, domain registrar (DNS), and cloud admin accounts first. Never share one admin login across staff.",
          bullets: ["Enforce MFA on Microsoft 365 / Google Workspace & DNS", "Monitor company domains on Have I Been Pwned", "Remove former employee accounts the same day"]
        },
        {
          title: "IoT & Office Network Segmentation",
          body: "Keep printers, smart TVs, security cameras, thermostats, and guest phones completely separated from accounting and engineering laptops.",
          bullets: ["Dedicated Guest / IoT Wi-Fi VLAN with client isolation", "Disable router UPnP and external admin ports", "Enable automatic router & firewall security updates"]
        },
        {
          title: "Offline 3-2-1 Backups (Ransomware Insurance)",
          body: "A synced cloud drive is not a backup—ransomware encrypts synced folders too. Keep at least one immutable or offline copy tested quarterly.",
          bullets: ["3 copies, 2 media types, 1 immutable/offline copy", "Test an actual restore once a quarter", "Separate backup admin credentials from daily logins"]
        },
        {
          title: "Low-Noise Telemetry & DNS Filtering",
          body: "You don't need an expensive SIEM to get visibility. Encrypted protective DNS (Quad9 / Cloudflare Gateway) blocks known malicious domains before packets leave the office.",
          bullets: ["Route office DNS through protective filtering", "Enable OS disk encryption (BitLocker / FileVault / LUKS)", "Audit installed SaaS OAuth apps every 90 days"]
        }
      ]
    },
    enterprise: {
      eyebrow: "Enterprise & Regulated Environments",
      title: "Governance, supply-chain proof, and verifiable telemetry at scale.",
      lead: "For multi-team, hybrid, or regulated organizations where auditability, least privilege, and blast-radius containment matter as much as prevention.",
      cards: [
        {
          title: "Supply Chain Attestation (SBOM · VEX · SLSA)",
          body: "Require CycloneDX/SPDX SBOMs, cryptographic provenance (Sigstore Cosign), and OpenVEX statements from internal pipelines and external vendors alike.",
          bullets: ["Automate Syft/Grype + OSV-Scanner in CI gates", "Prioritize patching by CISA KEV + EPSS, not raw CVSS alone", "Enforce signed commits and pinned CI/CD action SHAs"]
        },
        {
          title: "Zero-Trust Identity, RBAC & Ephemeral Access",
          body: "Eliminate standing privileged credentials. Enforce short-lived tokens, strict Role-Based Access Control (RBAC), and explicit human approval gates for high-impact actions.",
          bullets: ["Phishing-resistant FIDO2/WebAuthn for all privileged roles", "Just-in-time (JIT) elevation with immutable audit trails", "Verify row-level security (RLS) policies in CI"]
        },
        {
          title: "Defense-in-Depth Telemetry (Wire + Kernel + App)",
          body: "Logs alone aren't proof—correlate network IDS (Suricata), kernel/eBPF syscall visibility (Tetragon/Falco), and application audit logs while scrubbing PII before downstream analytics.",
          bullets: ["Enforce schema validation on telemetry pipelines (preventing silent drift)", "Red-team/purple-team detection coverage quarterly", "Segment OT/IoT & lab environments with strict egress allowlists"]
        },
        {
          title: "Governed AI & Data Lineage",
          body: "Treat AI agents and MCP connectors like privileged service accounts: pin model hashes, separate raw untrusted input from instructions, and mandate human-in-the-loop review.",
          bullets: ["Fail-closed allowlists for agent outbound calls", "Source-cited outputs with auditable metadata lineage", "Keep sensitive corpora local or inside compliant enclave boundaries"]
        }
      ]
    }
  },

  // Mandatory Curated Reading (Zero Clickbait)
  curatedReading: {
    official: [
      { title: "CISA Cybersecurity Advisories & Alerts", desc: "Primary federal advisories, ICS/IoT bulletins, and CISA KEV updates.", url: "https://www.cisa.gov/news-events/cybersecurity-advisories" },
      { title: "CISA Secure by Design Resources", desc: "Engineering-level guidance on memory safety, default security, and eliminating entire vuln classes.", url: "https://www.cisa.gov/securebydesign" },
      { title: "NIST Computer Security Resource Center (CSRC)", desc: "Authoritative SP 800-series publications (SSDF 800-218, Zero Trust 800-207, Testing 800-115).", url: "https://csrc.nist.gov/" },
      { title: "RustSec Advisory Database", desc: "Curated security advisories for the Rust ecosystem (`cargo-audit` upstream source).", url: "https://rustsec.org/" },
      { title: "Apple Security Releases & Ubuntu USN", desc: "Direct OS vendor patch manifests without intermediary spin.", url: "https://ubuntu.com/security/notices" }
    ],
    independent: [
      { title: "Krebs on Security", desc: "Deep, primary-source investigative reporting on cybercrime, breaches, and operational failures.", url: "https://krebsonsecurity.com/" },
      { title: "SANS Internet Storm Center (ISC)", desc: "Daily handler diaries tracking live internet-wide scanning, IoT botnets, and real-world telemetry.", url: "https://isc.sans.edu/" },
      { title: "BleepingComputer", desc: "Fast, practical coverage of active ransomware, zero-days, and patch breakages.", url: "https://www.bleepingcomputer.com/" },
      { title: "Google Project Zero Blog", desc: "Frontier vulnerability research and root-cause engineering postmortems.", url: "https://googleprojectzero.blogspot.com/" },
      { title: "Trail of Bits Blog", desc: "Practical cryptography, smart-system audits, eBPF, and real-world security engineering.", url: "https://blog.trailofbits.com/" }
    ]
  }
};
