const CASE_STUDIES = [
  {
    id: "moniepoint",
    tracks: ["mobile", "fullstack"],
    title: "Moniepoint — Card Issuance Mobile Platform & AI Migration",
    summary:
      "Owned the card sales mobile platform on a 10M+ user fintech platform—shipping virtual cards, geolocation pickup, Tap to Pay (NFC), Java backend work, and an AI-harness platform migration.",
    tags: ["Flutter", "Java Backend", "Tap to Pay (NFC)", "Virtual Cards", "AI Migration", "10M+ Users"],
    diagram: `[Moniepoint / Moniepoint Business Mobile (10M+ Users)]
   ├── Card Request -> Activation Flow (Rebuilt end-to-end)
   ├── Virtual Cards & Card Scheme Selection
   ├── Location-Based Physical Card Pickup
   ├── Sales Agent Business Management
   └── Merchant Tap to Pay (Contactless NFC)
                         │
                         ▼
      [Card Issuance Backend Services (Java)]
      + Structured AI Coding Harness (Platform App Migration)`,
    problem:
      "Card issuance on a 10M+ user platform combines multi-step customer activation drop-off, physical card pickup logistics, merchant NFC acceptance, and legacy app fragmentation.",
    decisions: [
      "Unified card request, pickup/delivery, and activation into one recoverable journey to reduce drop-off.",
      "Applied geospatial/maps architecture to ship location-based physical card pickup and sales agent workflows.",
      "Used structured AI harness workflows to migrate an existing app onto Moniepoint's core platform instead of a slow manual rewrite, while pitching in on Java backend changes."
    ],
    challenges:
      "Preserving financial state safety across real card issuance lifecycles and shared platform boundaries without breaking production releases.",
    outcome:
      "Owned and shipped virtual cards, location-based pickup, Tap to Pay, card scheme selection, sales agent management, and platform migration across Moniepoint & Moniepoint Business.",
    links: [
      { label: "Moniepoint on Google Play / App Store", url: "https://moniepoint.com" }
    ]
  },
  {
    id: "yassuh",
    tracks: ["mobile"],
    title: "Yassuh — Custom Flutter Map Engine & Last-Mile Geolocation",
    summary:
      "Built a custom Flutter map engine on Canvas and CustomPainter replacing Google Maps, with offline tile caching, dynamic zoom, geofencing, and co-designed geospatial APIs.",
    tags: ["Flutter", "Canvas / CustomPainter", "Offline Tiles", "Geohash", "Geofencing", "Remote Jamaica"],
    diagram: `[Gesture & Viewport Controller: Pan · Pinch · Dynamic Zoom]
                         │
                         ▼
[Custom Flutter Map Engine (Canvas + CustomPainter)]
   ├── Local Offline Tile Cache <──> Proprietary Tile Server
   ├── Proprietary Digital-Address & Delivery Overlays
   └── Background Location · Geofencing · Internal Debug UI`,
    problem:
      "Last-mile delivery across the Caribbean and Africa lacks reliable street addresses, while third-party map SDKs escalate costs and break down in low-connectivity delivery zones.",
    decisions: [
      "Built the tile engine directly in Dart/Flutter on Canvas and CustomPainter for full control over proprietary address overlays and uniform Android/iOS rendering.",
      "Co-defined geocoding, reverse geocoding, geohash, and tile API contracts directly with backend engineers.",
      "Shipped internal on-device debugging tools to inspect tile fetches, cache hits, and live GPS updates."
    ],
    challenges:
      "Holding 60fps during pinch-zoom and panning without blocking on tile disk/network I/O, plus surviving OS background location throttling.",
    outcome:
      "Delivered a production custom map engine powering logistics and digital-address workflows across the Caribbean and Africa while mentoring the Flutter team.",
    links: []
  },
  {
    id: "ares",
    tracks: ["fullstack", "mobile", "ai"],
    title: "Ares & Bachs SDK — WhatsApp Financial Ledger (Rust, React 19, Kotlin)",
    summary:
      "Solo-built WhatsApp-native bill-splitting & settlement utility: 18-crate Rust double-entry ledger, 56 Postgres 16 migrations, 3 Vite + React 19 apps, Paystack, OCR, and a zero-secret Kotlin Android SDK.",
    tags: ["Rust / Axum / SQLx", "PostgreSQL 16", "Redis", "React 19 / Vite", "Kotlin Android SDK", "Paystack"],
    diagram: `[WhatsApp Chat]   [Customer / Admin / Landing (Vite + React 19)]   [bachs-android Kotlin SDK]
       │                                │                                     │
       └────────────────────────────────┼─────────────────────────────────────┘
                                        ▼
         [ares-backend: Rust Workspace (4 Services · 18 Domain Crates · 4-Shard CI)]
           gateway · workers · admin · ocr │ ledger (double-entry) · wallet · kyc
           splits · tabs · intent (NL AI) · compliance · payments (Paystack)
                                        │
                                        ▼
                   [PostgreSQL 16 (56 Migrations) + Redis on Railway]`,
    problem:
      "Splitting group bills in Nigeria happens inside WhatsApp chats, then stalls behind app installs, account sign-ups, and manual transfer tracking—while mobile checkout SDKs frequently leak keys or break across Android process death.",
    decisions: [
      "Modeled all money in integer kobo inside an append-only double-entry ledger crate (`crates/ledger`) with SQLx compile-time query checking and a dedicated `money` CI shard.",
      "Separated conversational NL parsing (`crates/intent`) from financial commits via an explicit user confirmation tap before recording debt.",
      "Built `bachs-android` (Kotlin, API 24–37) with zero client secrets, zero declared permissions, Chrome Custom Tabs, verified App Links, process-death-safe Activity Result API, Jetpack Compose, `explicitApi()`, and `.api` binary-compatibility CI checks."
    ],
    challenges:
      "Guaranteeing ledger correctness across asynchronous Paystack webhooks, retries, ambiguous WhatsApp phrasing, and Android process death during browser handoffs.",
    outcome:
      "Complete solo engineering system across 659 commits (432 Rust backend, 212 React 19 web monorepo, 15 Kotlin SDK). Pre-revenue / early-beta independent system.",
    links: [
      { label: "aresfinance.co", url: "https://aresfinance.co" }
    ]
  },
  {
    id: "ritual",
    tracks: ["ai", "mobile"],
    title: "Ritual (ritual_cli v1.4.0) — Deterministic Agent Verification Harness & MCP",
    summary:
      "Open-source Dart CLI & MCP server injecting Flutter conventions before line one and blocking 360×640@2.0x text-scale overflows, layer leaks, and weakened tests automatically.",
    tags: ["Dart 3.8", "MCP Server", "AST Static Analysis", "Agent Harness", "Open Source"],
    diagram: `[Claude Code / Antigravity / Cursor / Codex]
          │  (1) Upfront symbol index & layer rules via MCP/CLI
          ▼
[Ritual Deterministic Gate Pipeline (123 Dart files, v1.4.0)]
   G0 guard   -> Blocks layer leaks, controller leaks & weakened tests
   G4 analyze -> Delegates to dart analyze
   G6 tests   -> Delegates to dart test / flutter test
   G8 sweep   -> Re-runs widget tests at 360x640 @ 2.0x real-font scale
          │  (2) Exact failure (e.g. 302px overflow) returned to agent`,
    problem:
      "Prose rules in AGENTS.md decay across long coding-agent turns: dart analyze and unit tests report green while screens overflow at 200% font scale or agents bypass architecture boundaries.",
    decisions: [
      "Enforced the core principle: if code can verify it deterministically, code decides it—never rely on another prompt to judge correctness.",
      "Wrapped official SDK primitives (`dart analyze`, `flutter test`, `dart mcp-server`) instead of reimplementing Dart tooling.",
      "Zero `contract.yaml` required: discovers project layers, symbols, and design-system rules automatically."
    ],
    challenges:
      "Catching real-world accessibility/viewport overflows masked by Flutter's default 800×600 Ahem test font, and stopping agents from weakening assertions to turn CI green.",
    outcome:
      "Shipped public v1.4.0 release (136 commits, 123 Dart files) with documentation at ritual.steach.dev, anchoring the Agentic Flutter Engineering series and FieldOps course.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/steach-dev/ritual" },
      { label: "Documentation (ritual.steach.dev)", url: "https://ritual.steach.dev" }
    ]
  },
  {
    id: "steach",
    tracks: ["mobile", "fullstack", "ai"],
    title: "Steach Platform — Scrib, Rig, Blueprint Compilers & Rust SSO",
    summary:
      "837-commit multi-product monorepo unifying Scrib (scrib.steach.dev — .tsp UI compiler + Flutter sandbox), Rig (rig.steach.dev — .rig Serverpod/Fastify compiler + RBAC simulator), Blueprint (Hosted Remote MCP), Aegil, and Rust Argon2id OIDC/SSO.",
    tags: ["Rust / Axum", "React / Vite", "Dart Compilers", "Serverpod", "Node / Fastify", "OIDC / SSO"],
    diagram: `                  [steach-auth: Rust/Axum + Postgres 16 + Argon2id + OIDC/SSO]
                                               │
            ┌──────────────────────────────────┼──────────────────────────────────┐
            ▼                                  ▼                                  ▼
 [Blueprint: Product IR v1/v2]     [Rig: .rig Backend Spec]         [Scrib: .tsp UI Sketch]
  Linter BP001-BP014 · Remote MCP   Static Auditor · RBAC Sim        SVG Engine · Flutter Codegen
  Linear/GitHub Webhooks            Serverpod 3.4 / Fastify Packs    Paystack · flutter-runner Sandbox`,
    problem:
      "One-shot AI code generation breaks down because UI, backend schemas, RBAC rules, and product specs drift apart without typed intermediate representations and deterministic compilers.",
    decisions: [
      "Isolated AI synthesis to declarative specifications (`.tsp`, `.rig`, Blueprint IR) while emitting code through independently versioned MiniJinja/OCI template packs.",
      "Built one shared Rust/Axum + PostgreSQL 16 SSO service (`steach-auth`) and a standalone Node/TS/Fastify cloud Flutter Web preview runner (`flutter-runner`).",
      "Built Aegil (`docs.steachide.com`, 157 commits) with SHA-checksum-locked generated files (`ERR_TAMPERED_GENERATED_FILE`) and a zero-dep MCP stdio JSON-RPC server."
    ],
    challenges:
      "Keeping codegen template packs independently versioned and conformance-tested while orchestrating multi-language builds across Dart, Rust, and TypeScript.",
    outcome:
      "Consolidated 4 products and 6 shared modules across 837 commits with live public studios at scrib.steach.dev, rig.steach.dev, blueprint.steach.dev, and steach.dev, plus Aegil docs at docs.steachide.com.",
    links: [
      { label: "Scrib (scrib.steach.dev)", url: "https://scrib.steach.dev" },
      { label: "Rig (rig.steach.dev)", url: "https://rig.steach.dev" },
      { label: "Blueprint (blueprint.steach.dev)", url: "https://blueprint.steach.dev" },
      { label: "steach.dev", url: "https://steach.dev" },
      { label: "Aegil Docs", url: "https://docs.steachide.com" }
    ]
  },
  {
    id: "stroma",
    tracks: ["mobile", "ai"],
    title: "Stroma — Browser-Measured Web Design System to Flutter Compiler",
    summary:
      "Open-source compiler rendering web design systems (shadcn/ui, MUI) in a real browser, capturing DOM/computed CSS into a Design System IR, emitting native Flutter widgets, and proving render parity.",
    tags: ["JavaScript / Node", "Flutter Codegen", "Browser DOM / CSS", "Compiler IR", "Open Source"],
    diagram: `[Web Design System: shadcn/ui · MUI · Custom]
                      │
                      ▼
 [1. Render in Real Browser] -> Measure DOM Geometry + Computed CSS
                      │
                      ▼
 [2. Committed DSIR (IR)]    -> [3. Native Flutter Emitter] -> [4. Parity Verification]`,
    problem:
      "Teams maintaining mature web design systems either port Flutter components manually (months of work + immediate drift) or write brittle JSX/CSS parsers that break whenever styling libraries change.",
    decisions: [
      "Started from computed browser output rather than source syntax so Tailwind, CSS-in-JS, and SCSS all lower through one library-agnostic path.",
      "Locked a hard invariant: never hand-edit emitted Flutter code—fix the DSIR or emitter and regenerate cleanly."
    ],
    challenges:
      "Mapping web box models, typography metrics, and interactive states cleanly into idiomatic Flutter widgets with automated parity checks.",
    outcome:
      "Public pre-alpha open-source compiler (117 commits) validated on an initial 3-component shadcn/ui conversion spike.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/steach-dev/stroma" }
    ]
  }
];

const caseListEl = document.getElementById("case-list");
const filterBtns = document.querySelectorAll(".filter-btn");
let activeFilter = "all";
let openIds = new Set(["moniepoint", "ritual"]);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatCode(str) {
  return escapeHtml(str).replace(/`([^`]+)`/g, "<code>$1</code>");
}

function renderCases() {
  const filtered =
    activeFilter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.tracks.includes(activeFilter));

  caseListEl.innerHTML = filtered
    .map((c) => {
      const isOpen = openIds.has(c.id);
      return `
        <article id="case-${c.id}" class="case-row ${isOpen ? "is-open" : ""}">
          <button type="button" class="case-trigger" aria-expanded="${isOpen}" aria-controls="panel-${c.id}" data-id="${c.id}">
            <div>
              <h3 class="case-title">${escapeHtml(c.title)}</h3>
              <p class="case-summary">${escapeHtml(c.summary)}</p>
              <div class="case-tags">
                ${c.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
            <span class="case-chevron">
              <span>${isOpen ? "Hide" : "Inspect"}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </span>
          </button>
          <div id="panel-${c.id}" class="case-detail" ${isOpen ? "" : "hidden"}>
            <div class="diagram-box"><pre>${escapeHtml(c.diagram)}</pre></div>
            <div class="detail-grid">
              <div class="detail-block">
                <h4>Problem</h4>
                <p>${formatCode(c.problem)}</p>
              </div>
              <div class="detail-block">
                <h4>Technical Challenge</h4>
                <p>${formatCode(c.challenges)}</p>
              </div>
              <div class="detail-block">
                <h4>Key Decisions</h4>
                <ul>${c.decisions.map((d) => `<li>${formatCode(d)}</li>`).join("")}</ul>
              </div>
              <div class="detail-block">
                <h4>Verified Scope &amp; Outcome</h4>
                <p>${formatCode(c.outcome)}</p>
              </div>
            </div>
            ${
              c.links.length
                ? `<div class="detail-links">${c.links
                    .map(
                      (l) =>
                        `<a href="${escapeHtml(l.url)}" target="_blank" rel="noreferrer">${escapeHtml(l.label)} ↗</a>`
                    )
                    .join("")}</div>`
                : ""
            }
          </div>
        </article>`;
    })
    .join("");

  caseListEl.querySelectorAll(".case-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (openIds.has(id)) openIds.delete(id);
      else openIds.add(id);
      renderCases();
    });
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderCases();
  });
});

// Theme toggle
const root = document.documentElement;
const toggleBtn = document.getElementById("theme-toggle");
const darkIcon = document.getElementById("theme-icon-dark");
const lightIcon = document.getElementById("theme-icon-light");

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
  const isDark = theme === "dark";
  darkIcon.hidden = isDark;
  lightIcon.hidden = !isDark;
}

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  setTheme(savedTheme);
}

toggleBtn.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  setTheme(current === "dark" ? "light" : "dark");
});

// Active nav tracking on scroll
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".rail-nav .nav-link");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: "-20% 0px -65% 0px" }
);
sections.forEach((s) => observer.observe(s));

// Open deep-linked case study via #case-<id>
if (location.hash.startsWith("#case-")) {
  const targetId = location.hash.replace("#case-", "");
  openIds.add(targetId);
}

renderCases();
