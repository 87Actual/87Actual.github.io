/* ==========================================================================
   SYM/BRK — Central Product, Real Screenshots & Security Ledger Catalog
   Edit pricing, one-time vs monthly copy, Polar/Lemon Squeezy URLs, and
   downloads in ONE place.
   ========================================================================== */

window.SYMBRK_CONFIG = {
  brand: "SYM/BRK",
  company: "Symbrook",
  signingKey: "SHA256:WDfb3rTA5YwFyS9ZngX2NayVgp1HQYl30IgPzN67am4",
  labUrl: "https://lab.symbrook.io/",
  githubUrl: "https://github.com/87Actual",
  contactEmail: "lab@symbrook.io",
  securityEmail: "security@symbrook.io"
};

window.SYMBRK_PRODUCTS = {
  ermias: {
    slug: "ermias",
    name: "Ermias",
    category: "Desktop Research Workbench",
    version: "v0.2.0",
    releaseDate: "Dec 2026",
    headline: "Ermias.",
    subheadline: "A local workbot, not a chatbot.",
    lead: "Source-cited research and synthesis on your own hardware—with human approval gates, deterministic allowlists, and fail-closed SHA-256 model verification.",
    repoUrl: "https://github.com/87Actual/Ermias",
    platforms: ["macOS (Sandboxed)", "Linux (Flatpak)", "Local / Air-Gapped"],
    windowTitle: "ermias-workbench — local-first session [SHA-256 VERIFIED]",
    heroImage: "assets/screenshots/ermias-hero.png",
    heroAlt: "Ermias desktop research workbench showing source-cited synthesis and local panels",
    metrics: [
      { value: "0", label: "Background telemetry calls" },
      { value: "100%", label: "Local-first execution" },
      { value: "SHA-256", label: "Fail-closed model hashing" },
      { value: "Rust + Dart", label: "Native core & desktop UI" },
      { value: "150+", label: "Automated unit & Rust tests" }
    ],
    features: [
      {
        eyebrow: "Human-in-the-loop by default",
        title: "Every external call asks permission first.",
        body: "Ermias never silently phones home or leaks context. A deterministic allowlist gate pauses outbound requests so you inspect exact payloads before anything leaves your box.",
        bullets: [
          "Explicit connection exposure window & approval modal",
          "Fail-closed SHA-256 model integrity check before launch",
          "Runs completely offline with local weights"
        ],
        image: "assets/screenshots/ermias-approval.png",
        imageAlt: "Ermias external-call approval modal requiring explicit human sign-off",
        caption: "ACTUAL UI // APPROVAL GATE BEFORE EXTERNAL CALL"
      },
      {
        eyebrow: "Evidence-first synthesis",
        title: "Every claim stays tethered to its audit trail.",
        body: "Instead of unverified chatbot prose, Ermias anchors outputs to ranked source collections, inline source chips, and an append-only local audit log.",
        bullets: [
          "Inline source chips linked straight to original passages",
          "Automatic drift detection flags unsupported claims",
          "Four high-contrast themes built for long reading sessions"
        ],
        image: "assets/screenshots/ermias-audit.png",
        imageAlt: "Ermias local audit log and task verification panels",
        caption: "ACTUAL UI // AUDIT LOG & SOURCE PROVENANCE"
      }
    ],
    useCases: [
      {
        id: "research",
        label: "Deep Technical Research",
        title: "Synthesize large corpora without losing provenance",
        body: "Ingest PDFs, RFCs, technical orders, and engineering specs into immutable local collections. Every summary cites exact pages and flags speculation immediately.",
        specs: [
          "ENGINE: Rust native core (flutter_rust_bridge)",
          "STORAGE: Local immutable document store",
          "EXPORT: Auditable Markdown with source map"
        ]
      },
      {
        id: "airgap",
        label: "Air-Gapped & Regulated",
        title: "Zero cloud dependency when data cannot leave the room",
        body: "Built with macOS App Sandbox (zero network entitlement) and Linux Flatpak isolation so sensitive analysis stays strictly on hardware you control.",
        specs: [
          "SANDBOX: macOS no-network entitlement / Flatpak",
          "MODELS: Local GGUF / Ollama with hash pinning",
          "AUDIT: Full local action & connection ledger"
        ]
      },
      {
        id: "governance",
        label: "AI Evaluation & Governance",
        title: "Inspect model drift and verify outputs before leadership review",
        body: "Compare runs across local models, trace every cited assertion back to raw source files, and ship briefings backed by verifiable evidence.",
        specs: [
          "DRIFT: Automated claim-to-source verification",
          "REPRODUCIBILITY: Pinned model hashes + prompts",
          "TESTING: 145 Flutter + 8 Rust + macOS smoke tests"
        ]
      }
    ],
    editions: {
      proName: "Ermias Pro",
      proTag: "One-Time Purchase · Own v1.x Forever",
      proPrice: "$49",
      proPriceNote: "One-time payment (example — editable in js/catalog.js)",
      proMonthlyAlt: "$14/mo optional monthly",
      proAntiSubCopy: "We don't force annual subscriptions for software running on your own machine. Monthly is intentionally priced higher ($14/mo) only if you want a short trial—past 4 months, one-time ownership saves you money forever.",
      proCheckoutUrl: "",
      proSummary: "Signed desktop installers, automatic update channel, priority support, and multi-workspace presets—backing independent local-first engineering with a single one-time payment.",
      proBullets: [
        "Signed & notarized macOS (.dmg) and Linux (.flatpak) installers",
        "All v1.x updates included—zero recurring lock-in",
        "Multi-workspace collection presets & team export templates",
        "Permanent customer portal to re-download releases anytime"
      ],
      freeName: "Ermias Community",
      freeTag: "Free Forever · MIT Open Source",
      freeSummary: "The full local-first research workbench, external-call approval gate, and source-cited workflow—effortless to grab, zero account wall, free forever.",
      sourceName: "Build from Source",
      sourceTag: "GitHub · Reproducible",
      sourceSummary: "Clone the Flutter + Rust repository, audit every line of the gate logic, and compile your own signed binaries.",
      downloads: [
        { label: "macOS Apple Silicon (.dmg)", size: "Signed build · CycloneDX SBOM included", sha: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855" },
        { label: "Linux Universal (.flatpak)", size: "Sandboxed bundle · CycloneDX SBOM included", sha: "8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4" },
        { label: "Source Tarball (.tar.gz)", size: "GitHub Release · MIT License", sha: "2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae" }
      ],
      compareRows: [
        ["Local-first research workbench & source citations", true, true, true],
        ["Fail-closed SHA-256 model verification & approval gate", true, true, true],
        ["Offline & air-gapped operation", true, true, true],
        ["One-time license (no forced subscription)", true, true, true],
        ["Signed installers & automated update channel", true, false, false],
        ["Multi-workspace presets & priority support", true, false, false]
      ]
    },
    faqs: [
      { q: "Why one-time pricing instead of an annual subscription?", a: "Ermias runs on your own CPU and RAM—you shouldn't have to rent access to your own hardware every year. Pay once for v1.x ownership, or use the Community edition free forever." },
      { q: "Does Ermias send any telemetry or prompt data to Symbrook?", a: "No. Zero analytics, zero trackers, and zero cloud dependencies. All indexing, hashing, and drafting happen locally on your device." },
      { q: "Is core security gated behind the paid tier?", a: "Never. Fail-closed model hashing, local execution, and external-call approval gates ship identically in every edition." },
      { q: "How do I verify the installer before running it?", a: "Every release publishes a SHA-256 checksum, a CycloneDX SBOM, and a signature matching the official SYM/BRK key on the Security Ledger." }
    ]
  },

  codemas: {
    slug: "codemas",
    name: "CodeMas",
    category: "Hands-On Code Reading Studio",
    version: "v1.0-beta",
    releaseDate: "Dec 2026",
    headline: "CodeMas.",
    subheadline: "Learn to read real code—before you ship it.",
    lead: "An offline-first interactive study studio across 8+ languages. Predict outputs, catch subtle bugs, tour real open-source repos, and unlock guided AI mentorship when you're ready.",
    repoUrl: "https://github.com/87Actual/CodeMas",
    platforms: ["Web App (Instant)", "Offline-First PWA", "BYO Local LLM"],
    windowTitle: "codemas.symbrook.io — Reading Good Code [SAGE STUDIO THEME]",
    heroImage: "assets/screenshots/codemas-home.png",
    heroAlt: "CodeMas Sage Studio home screen showing multi-language reading tracks",
    metrics: [
      { value: "8+", label: "Languages & syntax tracks" },
      { value: "212", label: "Verified curriculum commits" },
      { value: "4", label: "WCAG AA study themes" },
      { value: "CI", label: "Automated snippet verification" },
      { value: "Offline", label: "Works with zero internet" }
    ],
    features: [
      {
        eyebrow: "Active reading, not passive videos",
        title: "Spot real defects across 8+ languages.",
        body: "Train the skill engineers rely on most in the AI era: reading unfamiliar Python, Rust, TypeScript, Dart, SQL, Swift, Java, and C# and catching subtle bugs before production.",
        bullets: [
          "Predict outputs and run 'Find the Mistake' drills",
          "Real open-source repo tours (Norvig's lis.py, mitt, SQL)",
          "Every snippet CI-verified so examples never break"
        ],
        image: "assets/screenshots/codemas-mistake.png",
        imageAlt: "CodeMas Find the Mistake interactive code defect reveal screen",
        caption: "ACTUAL UI // FIND-THE-MISTAKE DEFECT REVEAL"
      },
      {
        eyebrow: "Earn it or buy it once",
        title: "Start free in the browser. Own the full studio when it clicks.",
        body: "CodeMas Free runs directly in your browser with zero login wall. Plug in your own Ollama/LM Studio key for free, or grab a one-time CodeMas AI license for full guided tracks.",
        bullets: [
          "Instant zero-signup browser launch",
          "Offline 'Ask the teacher' explanations + BYO-key support",
          "First flagship app in the upcoming NEXT learning suite"
        ],
        image: "assets/screenshots/codemas-teacher.png",
        imageAlt: "CodeMas Ask the Teacher guided code explanation interface",
        caption: "ACTUAL UI // OFFLINE & GUIDED TEACHER VIEW"
      }
    ],
    useCases: [
      {
        id: "builders",
        label: "AI-Era Builders",
        title: "Audit AI-generated code instead of blindly trusting it",
        body: "When LLMs generate code fast, your real edge is reading and verifying it accurately. CodeMas sharpens pattern recognition and bug-spotting across languages.",
        specs: [
          "FOCUS: Code comprehension & defect detection",
          "MODE: Output prediction + bad-vs-good diffs",
          "PLATFORM: Browser-first offline Flutter web app"
        ]
      },
      {
        id: "learners",
        label: "Self-Taught & Career Switchers",
        title: "Bridge the gap from tutorials to real open-source repos",
        body: "Move beyond toy syntax drills with guided tours of clean production codebases, retrieval practice, and four WCAG AA accessible themes.",
        specs: [
          "THEMES: Classroom · Sage Studio · Deep Focus · Cyberpunk",
          "OFFLINE: Built-in offline hints + local progress",
          "COST: Generous free tier forever"
        ]
      }
    ],
    editions: {
      proName: "CodeMas AI",
      proTag: "One-Time Purchase · Own v1.x Forever",
      proPrice: "$29",
      proPriceNote: "One-time payment (example — editable in js/catalog.js)",
      proMonthlyAlt: "$9/mo optional monthly",
      proAntiSubCopy: "Learn at your own pace without a monthly meter ticking. Optional monthly ($9/mo) is available if you only want a quick study sprint—otherwise one-time ownership pays for itself in 3 months.",
      proCheckoutUrl: "",
      proSummary: "Unlock the full CodeMas AI guided study pack, expanded real-repo walkthroughs, and early access to the upcoming NEXT Security & DevOps modules.",
      proBullets: [
        "Full CodeMas AI guided mentor & extended defect-spotting tracks",
        "Complete real-world repository walkthrough packs",
        "Offline downloadable bundle + early access to NEXT suite",
        "One-time purchase—zero recurring subscription pressure"
      ],
      freeName: "CodeMas Free (Web)",
      freeTag: "Free Forever · Instant Browser Launch",
      freeSummary: "Start reading code in 5 seconds—offline-capable, 4 WCAG AA themes, BYO local Ollama teacher, and zero account required.",
      sourceName: "Inspect Repository",
      sourceTag: "GitHub · Flutter Web",
      sourceSummary: "Review the Flutter architecture, CI snippet verifier, and W3C checks directly on GitHub.",
      downloads: [
        { label: "Launch Web App (codemas.symbrook.io)", size: "Instant browser run · Offline-capable", sha: "Served over HTTPS with strict Content-Security-Policy" },
        { label: "Offline Study Bundle (.zip)", size: "Static web build · CycloneDX SBOM included", sha: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08" }
      ],
      compareRows: [
        ["Core multi-language reading & output-prediction drills", true, true, true],
        ["4 WCAG AA themes & offline study mode", true, true, true],
        ["Optional BYO-key / local Ollama teacher", true, true, true],
        ["One-time ownership (no forced subscription)", true, true, true],
        ["Full CodeMas AI guided tracks & NEXT early access", true, false, false]
      ]
    },
    faqs: [
      { q: "Do I need an account to use CodeMas Free?", a: "No. Launch it straight in the browser with progress saved locally on your device." },
      { q: "Can I use my own local LLM with CodeMas?", a: "Yes—CodeMas supports Ollama, LM Studio, and BYO-key providers out of the box." }
    ]
  },

  dirtysocs: {
    slug: "dirtysocs",
    name: "DirtySOCS",
    category: "Linux eBPF Telemetry & Air-Gapped SOC",
    version: "v0.1.0",
    releaseDate: "Dec 2026",
    headline: "DirtySOCS.",
    subheadline: "Read-only Linux kernel visibility with air-gapped AI forensics.",
    lead: "Pure Rust eBPF kernel probes paired with salted PII redaction, CIS/NIST alignment, and a local desktop SOC dashboard—built for defenders who own their endpoints.",
    repoUrl: "https://github.com/87Actual/DirtySOCS",
    platforms: ["Linux (.deb / apt)", "Pure Rust eBPF (Aya)", "Air-Gapped Ready"],
    windowTitle: "dirtysocs-daemon — eBPF read-only telemetry [PII REDACTED]",
    heroImage: "assets/screenshots/dirtysocs-hero.png",
    heroAlt: "DirtySOCS dark Linux SOC dashboard displaying live kernel telemetry",
    metrics: [
      { value: "eBPF", label: "Pure Rust kernel probes (Aya)" },
      { value: "Read-Only", label: "Zero kernel mutation surface" },
      { value: "CIS/NIST", label: "RHEL 9 & SP 800-53 aligned" },
      { value: "Redacted", label: "Salted PII & IP scrubbing" },
      { value: "MIT", label: "Inspectable open-source core" }
    ],
    features: [
      {
        eyebrow: "Kernel-level truth, zero cloud agent",
        title: "Trace process trees and syscalls without shipping logs off-box.",
        body: "DirtySOCS attaches lightweight read-only Rust eBPF probes (`execve`, `connect`, `openat`) alongside systemd-journald and AppArmor D-Bus telemetry, deduplicating noise locally.",
        bullets: [
          "Pure Rust userspace + kernel eBPF via Aya & Tokio",
          "Interactive local process tree & Unix-socket JSON-RPC",
          "Unprivileged simulation mode for safe lab evaluation"
        ],
        image: "assets/screenshots/dirtysocs-process.png",
        imageAlt: "DirtySOCS live Linux process tree visualization",
        caption: "ACTUAL UI // KERNEL PROCESS TREE INSPECTION"
      },
      {
        eyebrow: "Hardened from the inside out",
        title: "Argon2id local hardening & salted PII redaction.",
        body: "Sensitive host identifiers and IP addresses are scrubbed locally before any air-gapped AI forensic dossier is generated, mapped cleanly to CIS RHEL 9 and NIST SP 800-53.",
        bullets: [
          "In-app Argon2id local credential & vault hardening",
          "Salted PII/IP scrubber before LLM analysis",
          "Single `.deb` package deployment—no Elasticsearch stack"
        ],
        image: "assets/screenshots/dirtysocs-hardening.png",
        imageAlt: "DirtySOCS in-app Argon2id hardening configuration screen",
        caption: "ACTUAL UI // IN-APP ARGON2ID HARDENING"
      }
    ],
    useCases: [
      {
        id: "homelab",
        label: "Sovereign Labs & Defenders",
        title: "Real SOC visibility on Linux workstations and home servers",
        body: "Deploy a single `.deb` package with a clean Flutter desktop dashboard over a local Unix socket—no cloud SIEM required.",
        specs: [
          "PACKAGING: Debian/Ubuntu .deb via make deb",
          "IPC: Local Unix-socket JSON-RPC",
          "SIMULATION: --simulate-kernel-if-unprivileged"
        ]
      },
      {
        id: "compliance",
        label: "Compliance & Hardening",
        title: "Map kernel events directly to CIS & NIST controls",
        body: "Generate local forensic dossiers cross-referenced against CIS RHEL 9 and NIST SP 800-53 without leaking host metadata to third-party SaaS.",
        specs: [
          "FRAMEWORKS: CIS RHEL 9 / NIST SP 800-53",
          "LICENSE: MIT Open Source",
          "PRIVACY: 100% air-gap compatible"
        ]
      }
    ],
    editions: {
      proName: "DirtySOCS Pro & Compliance Packs",
      proTag: "One-Time Purchase · Signed Packages",
      proPrice: "$39",
      proPriceNote: "One-time payment (example — editable in js/catalog.js)",
      proMonthlyAlt: "$12/mo optional monthly",
      proAntiSubCopy: "Endpoint security tools shouldn't bleed you with per-seat monthly fees. Pay once for signed `.deb`/AppImage releases and CIS/NIST packs, or build the MIT core free forever.",
      proCheckoutUrl: "",
      proSummary: "Pre-built signed Linux packages, curated CIS/NIST forensic rule packs, and direct backing for ongoing independent Linux eBPF development.",
      proBullets: [
        "Signed `.deb` & AppImage releases with CycloneDX SBOMs",
        "Curated CIS RHEL 9 & NIST SP 800-53 dossier rule packs",
        "One-time purchase covering all v1.x releases",
        "Direct customer portal for verified updates"
      ],
      freeName: "DirtySOCS Core",
      freeTag: "Free Forever · MIT Open Source",
      freeSummary: "Full Rust eBPF daemon, PII redaction pipeline, and local Flutter SOC dashboard—free forever under MIT.",
      sourceName: "Build from Source",
      sourceTag: "GitHub · Rust + Flutter",
      sourceSummary: "Audit every eBPF probe and build your own `.deb` directly from source.",
      downloads: [
        { label: "Debian / Ubuntu Package (.deb)", size: "Signed build · CycloneDX SBOM included", sha: "4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce" },
        { label: "Source Tarball (.tar.gz)", size: "MIT License · GitHub", sha: "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b" }
      ],
      compareRows: [
        ["Pure Rust eBPF kernel probes & PII redaction", true, true, true],
        ["Local Flutter SOC dashboard (Unix socket IPC)", true, true, true],
        ["Air-gapped AI forensic dossier generation", true, true, true],
        ["Signed pre-built packages & curated rule packs", true, false, false]
      ]
    },
    faqs: [
      { q: "Does DirtySOCS modify kernel state?", a: "No. All eBPF probes are strictly read-only telemetry collectors." },
      { q: "Can I test it without root privileges?", a: "Yes—run with --simulate-kernel-if-unprivileged to explore the full pipeline safely." }
    ]
  }
};

window.SYMBRK_FREE_GALLERY = [
  {
    id: "codemas-web",
    title: "CodeMas",
    shelf: "browser",
    category: "Launch in Browser",
    actionLabel: "Launch",
    summary: "Offline-first code reading studio across 8+ languages with 4 WCAG AA themes and CI-verified snippets.",
    tags: ["Web App", "Free Forever", "Flutter"],
    badgeTone: "hunter",
    accent: "burgundy",
    monogram: "CM",
    thumb: "assets/screenshots/codemas-home.png",
    primaryHref: "product.html?p=codemas",
    secondaryHref: "get.html?p=codemas",
    secondaryLabel: "Editions & One-Time Pro",
    note: "Ready to point directly to https://codemas.symbrook.io on Cloudflare Pages."
  },
  {
    id: "veyepr-drill",
    title: "Veyepr Console & Drills",
    shelf: "browser",
    category: "Launch in Browser",
    actionLabel: "Inspect",
    summary: "Evidence-first AI usage assurance console and zero-dependency failure-drill explorer for telemetry schemas.",
    tags: ["HTML/JS Demo", "AI Assurance", "Rust + Python"],
    badgeTone: "gold",
    accent: "navy",
    monogram: "VY",
    thumb: "assets/screenshots/veyepr-console.png",
    primaryHref: "https://github.com/87Actual/Veyepr",
    secondaryHref: "security.html",
    secondaryLabel: "Security Ledger",
    note: "Veyepr's dependency-free HTML/CSS/JS explorer can be hosted directly under symbrook.io/demos/veyepr."
  },
  {
    id: "ermias-core",
    title: "Ermias Community",
    shelf: "desktop",
    category: "Desktop & CLI",
    actionLabel: "Get Free",
    summary: "Local desktop research workbench with source chips, drift detection, and a fail-closed external-call gate.",
    tags: ["macOS", "Linux", "MIT"],
    badgeTone: "hunter",
    accent: "hunter",
    monogram: "ER",
    thumb: "assets/screenshots/ermias-hero.png",
    primaryHref: "get.html?p=ermias",
    secondaryHref: "product.html?p=ermias",
    secondaryLabel: "Product Overview",
    note: "Ships with macOS App Sandbox (no network entitlement) and Linux Flatpak isolation."
  },
  {
    id: "dirtysocs-core",
    title: "DirtySOCS",
    shelf: "desktop",
    category: "Desktop & CLI",
    actionLabel: "Get Free",
    summary: "Read-only Linux eBPF kernel telemetry with PII redaction, CIS/NIST alignment, and Flutter SOC UI.",
    tags: ["Linux .deb", "Rust eBPF", "MIT"],
    badgeTone: "hunter",
    accent: "burgundy",
    monogram: "DS",
    thumb: "assets/screenshots/dirtysocs-hero.png",
    primaryHref: "get.html?p=dirtysocs",
    secondaryHref: "product.html?p=dirtysocs",
    secondaryLabel: "Product Overview",
    note: "Supports unprivileged simulation mode for safe local evaluation."
  },
  {
    id: "lynk-cli",
    title: "Lynk CLI",
    shelf: "desktop",
    category: "Desktop & CLI",
    actionLabel: "Repo",
    summary: "Local, evidence-governed Python document ingestion engine with SHA-256 hashing and strict [S#] citations.",
    tags: ["Python CLI", "SQLite / pgvector", "Local LLM"],
    badgeTone: "navy",
    accent: "gold",
    monogram: "LY",
    primaryHref: "https://github.com/87Actual/Lynk",
    secondaryHref: "product.html?p=ermias",
    secondaryLabel: "Pairs with Ermias",
    note: "Immutable local document ingestion backend for evidence-first drafting."
  },
  {
    id: "purple-ledger",
    title: "Purple Team Ledger",
    shelf: "security",
    category: "Security & Audits",
    actionLabel: "Read Ledger",
    summary: "CISA/NIST-aligned public red/blue security engagements against our own builds—OWASP WSTG v4.2 & CVSS v4.0.",
    tags: ["OWASP WSTG", "CVSS 4.0", "CI-Validated"],
    badgeTone: "hunter",
    accent: "hunter",
    monogram: "PT",
    primaryHref: "security.html",
    secondaryHref: "https://github.com/87Actual/purple-team-ledger",
    secondaryLabel: "Raw Repo",
    note: "Full engagement methodology aligned with PTES, NIST SP 800-115, and CISA Secure by Design."
  },
  {
    id: "be-water",
    title: "BW-01: Be Water",
    shelf: "lab",
    category: "From the Lab",
    actionLabel: "Enter Lab",
    summary: "Speculative three-tier continual-learning AI architecture (ice / sludge / tide) with explicit checkpoints.",
    tags: ["R&D Dossier", "lab.symbrook.io"],
    badgeTone: "burgundy",
    accent: "navy",
    monogram: "BW",
    primaryHref: "https://lab.symbrook.io/#rnd",
    secondaryHref: "https://github.com/87Actual/be-water",
    secondaryLabel: "Track Repo",
    note: "Lives in the experimental R&D radar room at lab.symbrook.io."
  },
  {
    id: "sofrito-os",
    title: "SF-02: Sofrito",
    shelf: "lab",
    category: "From the Lab",
    actionLabel: "Enter Lab",
    summary: "Signed, read-only Fedora Atomic workstation concept with a Rust D-Bus harness and one-step reversible snapshots.",
    tags: ["R&D Dossier", "Immutable Linux"],
    badgeTone: "gold",
    accent: "burgundy",
    monogram: "SF",
    primaryHref: "https://lab.symbrook.io/#rnd",
    secondaryHref: "https://lab.symbrook.io/",
    secondaryLabel: "Explore Museum",
    note: "Experimental OS track documented inside the SYM/BRK R&D wing."
  }
];

window.SYMBRK_SECURITY_LEDGER = [
  {
    id: "PTL-2026-002",
    date: "2026-12-12",
    target: "ForgeHQ (Re-test & Verification)",
    scope: "Web App · Database RLS · AuthZ",
    standards: "PTES · OWASP WSTG v4.2 · CVSS v4.0",
    findings: "12 verified closed (incl. RLS policy logic flaw)",
    maxCvss: "7.8 High → 0.0 Remediated",
    status: "VERIFIED CLOSED",
    statusTone: "hunter",
    repoHref: "https://github.com/87Actual/purple-team-ledger"
  },
  {
    id: "PTL-2026-001",
    date: "2026-12-12",
    target: "ForgeHQ (Baseline Purple-Team)",
    scope: "Static · Dynamic · Secrets · Traffic",
    standards: "NIST SP 800-115 · OWASP WSTG (98 rows)",
    findings: "12 total findings logged with PoC & diff",
    maxCvss: "7.8 High",
    status: "REMEDIATED",
    statusTone: "hunter",
    repoHref: "https://github.com/87Actual/purple-team-ledger"
  },
  {
    id: "DS-AUD-002",
    date: "2026-10-17",
    target: "DirtySOCS (Audit 2 Stress Test)",
    scope: "Rust eBPF Probes · PII Scrubber · IPC",
    standards: "CIS RHEL 9 · NIST SP 800-53",
    findings: "Read-only probe isolation & Argon2id verified",
    maxCvss: "0.0 (Pass)",
    status: "PASSED",
    statusTone: "hunter",
    repoHref: "https://github.com/87Actual/DirtySOCS/blob/main/docs/AUDIT_2_STRESS_TEST_REPORT.md"
  },
  {
    id: "ERM-GATE-001",
    date: "2026-12-14",
    target: "Ermias v0.2.0 (Gate & Sandbox)",
    scope: "macOS No-Network Sandbox · SHA-256 Gate",
    standards: "Fail-Closed Integrity · 153 Automated Tests",
    findings: "Model hash mismatch fail-closed verified",
    maxCvss: "0.0 (Pass)",
    status: "ACTIVE / VERIFIED",
    statusTone: "gold",
    repoHref: "https://github.com/87Actual/Ermias"
  }
];
