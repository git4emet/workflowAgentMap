import { DRIVE_POINTERS, ROOM_POINTERS, SHARE_POINTERS, type Pointer } from "./share-registry";

export type { Pointer };

export type LayerId =
  | "carrier"
  | "concept"
  | "contract"
  | "implementation"
  | "evidence"
  | "surface"
  | "control"
  | "orchestration";

export type Maturity = "verified" | "stub" | "scaffold" | "concept" | "archive" | "lab";

export type Attribute = {
  name: string;
  then: string;
  now: string;
};

export type Instantiation = {
  id: string;
  name: string;
  era: string;
  source: string;
  layer: LayerId;
  secondary: LayerId[];
  maturity: Maturity;
  confusedAs: string;
  retaskedTo: string;
  targetSet: string[];
  attributes: Attribute[];
  keep: string[];
  drop: string[];
  composeWith: string[];
  pointers?: Pointer[];
};

export const LAYERS: {
  id: LayerId;
  numeral: string;
  name: string;
  job: string;
  reads: string;
  writes: string;
  confusion: string;
}[] = [
  {
    id: "carrier",
    numeral: "01",
    name: "Carrier",
    job: "Hold bytes. Do not interpret them as the running system.",
    reads: "zips, eml, screenshots, dumps",
    writes: "hashes, inventories, SourceCards",
    confusion: "Every archive felt like a competing OS.",
  },
  {
    id: "concept",
    numeral: "02",
    name: "Concept",
    job: "Name meaning without claiming physics.",
    reads: "vocab seeds, parables, letter cards",
    writes: "concept cards, aliases, local terms",
    confusion: "Hebrew letters and twin primes were treated as measured fields.",
  },
  {
    id: "contract",
    numeral: "03",
    name: "Contract",
    job: "Declare schemas, gates, and what may side-effect.",
    reads: "policy, scoring, Guardian, Seven Gates",
    writes: "unsigned candidates, allow/deny, trust floor",
    confusion: "Prompts buried math; UI labels stood in for signed contracts.",
  },
  {
    id: "implementation",
    numeral: "04",
    name: "Implementation",
    job: "Adapters that speak native dialects. Do not flatten them.",
    reads: "contracts + carriers",
    writes: "side effects only after approval",
    confusion: "Each stack rewrite tried to replace the last instead of routing it.",
  },
  {
    id: "evidence",
    numeral: "05",
    name: "Evidence",
    job: "Prove what happened. Receipts, hashes, tests.",
    reads: "implementations, inventories",
    writes: "TOFAR/receipts, maturity labels",
    confusion: "A HUD saying “live” was treated as a passing test.",
  },
  {
    id: "surface",
    numeral: "06",
    name: "Surface",
    job: "Human projection. Capture, never prove runtime.",
    reads: "projections, skin tokens",
    writes: "capture events, edit intents",
    confusion: "Dashboards, whiteboards, and WordPress shells were mistaken for cores.",
  },
  {
    id: "control",
    numeral: "07",
    name: "Control",
    job: "Domains, rooms, DNS, deploy — stub first, mutate never by accident.",
    reads: "button graphs, room maps",
    writes: "stub receipts, then approved diffs",
    confusion: "Button presses were imagined as live registrar mutations.",
  },
  {
    id: "orchestration",
    numeral: "08",
    name: "Orchestration",
    job: "Loops, agents, workflows. Unsigned plans stay unsigned.",
    reads: "candidates, registries, cadence",
    writes: "workflow specs, handoffs, receipts",
    confusion: "Manager agents, n8n, and UZFL were stacked as one runtime.",
  },
];

export const INSTANTIATIONS: Instantiation[] = [
  {
    id: "protocols",
    name: "Möbii³us Protocols v4.2",
    era: "2025-09",
    source: "Unified Framework PDF",
    layer: "contract",
    secondary: ["concept"],
    maturity: "concept",
    confusedAs: "A complete running OS that already synchronized with reality.",
    retaskedTo: "Canon narrative + architectural constraints. Not executable proof.",
    targetSet: [
      "Firebearer Path stations",
      "Everybody DoinBetter Together as a UX constraint",
      "Fractal recursive resonance as modeling language",
      "TinyBox as portable instance story",
      "CredPath as community governance story",
    ],
    attributes: [
      {
        name: "Narrative stations",
        then: "Spark/Kindling/Flame/Ember treated as runtime states",
        now: "Onboarding stages for human work, not kernel modes",
      },
      {
        name: "Resonance math",
        then: "Dirac recurrence claimed as live sensor fusion",
        now: "Modeling vocabulary; needs a signed measurement contract before physics duty",
      },
      {
        name: "Stack list",
        then: "Flask, React, Flutter, ESP32 listed as if already deployed together",
        now: "Dialect catalog — each is an adapter candidate, not a required monolith",
      },
    ],
    keep: ["Ethos as product constraint", "Four-station onboarding", "Self-healing as receipt+retry, not magic"],
    drop: ["Treat whitepaper diagrams as compiled binaries", "Claim NASA challenge wins without the evidence pack"],
    composeWith: ["graphs", "skills", "intake-report", "caputo-klein", "one42-init"],
  },
  {
    id: "ring-intake",
    name: "Ring Archive Intake v0.2",
    era: "2026-09",
    source: "mobiius_ring_archive_intake_v0_2",
    layer: "carrier",
    secondary: ["orchestration", "evidence"],
    maturity: "verified",
    confusedAs: "The Stargate / Party Vacuum that “runs” the corpus.",
    retaskedTo: "Ingest stomach: inventory, sort, pointer registry. No execution of archive code.",
    targetSet: [
      "INIT_ZERO orientation",
      "SOURCE_INVENTORY",
      "PARTY_VACUUM_SORT",
      "USEFUL_CORE extraction",
      "NAMECHEAP_PUBLISH as a later control hop",
    ],
    attributes: [
      {
        name: "CENTER / SUN",
        then: "A mystical core that must stay empty",
        now: "Reserved orientation slot — do not dump files into it",
      },
      {
        name: "RING / STARGATE",
        then: "A quantum tunnel between devices",
        now: "Sort/governance/routing of already-hashed members",
      },
      {
        name: "FIELD",
        then: "Everything everywhere all at once",
        now: "Measurable files, people, sites, hardware, messages, tasks, code",
      },
      {
        name: "RECEIPT",
        then: "Spiritual proof of resonance",
        now: "What actually happened this pass (intake_receipt.json)",
      },
    ],
    keep: ["No source deleted or rewritten", "Pointer registry + merged hypergraph as derived", "Recover missing deployer bytes before rebuilding it"],
    drop: ["Execute members during intake", "Treat shelter HTML as already live on the domain"],
    composeWith: ["graphs", "namecheap", "shelter", "partychain", "share-stomach", "sorting-bench"],
  },
  {
    id: "graphs",
    name: "Project Graphs v1.1",
    era: "2026-07",
    source: "mobiius_project_graphs_v1_1",
    layer: "evidence",
    secondary: ["orchestration"],
    maturity: "verified",
    confusedAs: "The true system architecture (791 nodes = the product).",
    retaskedTo: "Source-grounded relation maps. Inferred edges stay labeled inferred.",
    targetSet: [
      "00 full project graph",
      "01 source lineage",
      "02 system architecture",
      "03 domain/skill projection",
      "04 evidence maturity",
      "05 closed proof",
      "06 concurrent builds",
      "07 Stage A duality",
    ],
    attributes: [
      {
        name: "v1 packaging gap",
        then: "Prose advertised files that were not in the pack",
        now: "v1.1 materializes graphs and records the discrepancy as a repair receipt",
      },
      {
        name: "Closed proof (12/12)",
        then: "Tiny graph treated as “the system is proven”",
        now: "The only closed loop: visitor → skill → artifact → Guardian → receipt",
      },
      {
        name: "Validation order",
        then: "Shape conformance first (looks like a system)",
        now: "Source grounding → retrieval → schema → retry correction",
      },
    ],
    keep: ["JSON + GraphML twins", "Quarantine report", "Do not claim math/deployments verified by appearance"],
    drop: ["Use node count as performance metric", "Collapse inferred relations into facts"],
    composeWith: ["ring-intake", "protocols", "uzfl"],
  },
  {
    id: "trace-atlas",
    name: "Graphic Trace Atlas v0.1",
    era: "2026-06",
    source: "graphic_trace_atlas_v0_1",
    layer: "concept",
    secondary: ["surface", "evidence"],
    maturity: "scaffold",
    confusedAs: "A live digitizer / bio-entrainment mesh already running in the camera.",
    retaskedTo: "Visual grammar for traces: SRC, FNG, AXS, GDN, etc. Graphics do not prove implementation.",
    targetSet: [
      "SRC source waveform",
      "SCR on-screen projection",
      "FNG finger span",
      "AXS axis plane",
      "CTX/COX context",
      "INT/DST/FOC correction windows",
      "SPN spine",
      "LCK local kernel",
      "BTR/FWR replay",
      "CNF confidence",
      "GDN Guardian harness",
    ],
    attributes: [
      {
        name: "Facet alphabet",
        then: "15 codes treated as hardware channels",
        now: "Schema facets for labeling screenshots and PDFs",
      },
      {
        name: "Authorship",
        then: "Any dashboard image implied a working HUD",
        now: "Member capture vs generated illustration vs research graphic, tagged separately",
      },
      {
        name: "Strongest compression set",
        then: "Pretty pictures = architecture complete",
        now: "Eight reference frames for sectional grammar only",
      },
    ],
    keep: ["Contact sheets + inventory CSV/JSON", "Privacy quarantine for unexpected adult material"],
    drop: ["Treat generated wiring diagrams as circuit authority", "Assign physics to color without signature"],
    composeWith: ["whiteboard", "dashboard", "uzfl", "boom-mall"],
  },
  {
    id: "uzfl",
    name: "UZFL Workflow Agent SDK",
    era: "2026-08",
    source: "map-uzfl-workflows",
    layer: "orchestration",
    secondary: ["contract", "implementation"],
    maturity: "scaffold",
    confusedAs: "A signed Laplacian / twin-prime physics engine plus GPU mesh plus ESP32.",
    retaskedTo: "Deterministic candidate compiler: normalize → validate → plan → receipt. Math stays unsigned until signed.",
    targetSet: [
      "normalizeRequest",
      "validateRegistry",
      "buildRequirementHypergraph",
      "unsignedNormalizedLaplacian",
      "activeStreamsAtTick",
      "compileWorkflowSpec",
      "evaluateBoundary",
      "emitReceipt",
      "visual recipe bank 16×24",
      "tensorMemoryRegister A–G (labels only)",
    ],
    attributes: [
      {
        name: "Laplacian",
        then: "Called signed / physical / quantum",
        now: "Unsigned normalized hypergraph operator unless the user signs another form",
      },
      {
        name: "59↔61 and 8009↔8011",
        then: "Resonance frequencies of consciousness",
        now: "Source labels. No scheduler duty without a named measurement contract",
      },
      {
        name: "A–G slots",
        then: "Seven streams with semantic duties baked in",
        now: "Ordered memory slots. Shift only with explicit direction. Duties stay candidate",
      },
      {
        name: "ESP32 / CUDA / Intel",
        then: "One mesh that already runs everywhere",
        now: "Separate lanes: native, translated, emulated, simulated. Intel orchestrates; CUDA is a backend, not a soul",
      },
    ],
    keep: ["Manager owns the answer; specialists are tools", "Block unsigned candidates from execution", "KIN-FIRST placement"],
    drop: ["Bury these functions inside prompts", "Negative weights without a signed-graph contract", "Mains/relay plans without ratings"],
    composeWith: ["graphs", "skills", "prompt-maps", "caputo-klein", "boom-mall"],
  },
  {
    id: "prompt-maps",
    name: "Evolving Prompt Workflow Maps",
    era: "2026-07",
    source: "evolving-prompt-workflow-agent-maps",
    layer: "orchestration",
    secondary: ["concept"],
    maturity: "scaffold",
    confusedAs: "A new OS every time a prompt was rewritten.",
    retaskedTo: "Meta-skill: evolve prompts while preserving source identity, receipts, and loop maps.",
    targetSet: [
      "Inventory sources + maturity tags",
      "Extract invariant cores",
      "Map SENSE→…→RETURN loops",
      "Gaussian spray across nearby loops",
      "Agent map with CRED / roles",
      "Coherence index estimate",
    ],
    attributes: [
      {
        name: "Prompt evolution",
        then: "Each rewrite replaced the previous system",
        now: "New prompt must cite source event IDs and emit receipts",
      },
      {
        name: "Metaphor",
        then: "Fizzy / fullerene / Klein labeled as measured physics",
        now: "Project vocabulary, never claimed as lab result",
      },
    ],
    keep: ["Preserve source identity", "Offline-first, network-gated", "Do not claim production numbers without benchmarks"],
    drop: ["Silent network identity inference", "Vocabulary collapse between agencies"],
    composeWith: ["uzfl", "skills", "protocols", "share-stomach", "room-index"],
  },
  {
    id: "namecheap",
    name: "Namecheap Stub Button Graphs",
    era: "2026-07",
    source: "namecheap_stub_button_graphs_20260729",
    layer: "control",
    secondary: ["evidence", "surface"],
    maturity: "stub",
    confusedAs: "A live registrar that already pointed DNS, mail, WordPress, and CDN.",
    retaskedTo: "Room-based control plane. Every press writes a receipt. No live mutation.",
    targetSet: [
      "Registrar custody",
      "DNS authority (one per domain)",
      "cPanel vs EasyWP lanes",
      "Private Email XOR cPanel Email",
      "Podcast = WP/RSS + external audio host",
      "Studio / makerspace / leaderboard rooms",
      "Flood harvest + share-value buttons as public-safe CRED",
    ],
    attributes: [
      {
        name: "Button press",
        then: "Implied the domain actually changed",
        now: "allow_mirror / ask / deny + JSONL receipt",
      },
      {
        name: "Mail",
        then: "Both Private Email and cPanel Email “just work”",
        now: "Mutually exclusive primary MX until an explicit split",
      },
      {
        name: "Podcast media",
        then: "Namecheap hosts the mp3s",
        now: "Namecheap hosts site/RSS; audio stays on a specialist host",
      },
      {
        name: "Eight domains",
        then: "All faces already live",
        now: "Role map only: .com front door, .org library, heymico voice, ahig lab, winxm gallery…",
      },
    ],
    keep: ["Canonical flow ROOM→BUTTON→DNS_MAP→GATE→GUARDIAN→STUB→RECEIPT", "Public-safe leaderboard summaries"],
    drop: ["Silent DNS writes", "Credentials in the graph JSON"],
    composeWith: ["shelter", "ring-intake", "frontedit", "domain-roster"],
  },
  {
    id: "alefbet",
    name: "Vocab Alef-Bet Seed v1.1",
    era: "2025-09",
    source: "mobiius_vocab_alefbet_seed_v1_1",
    layer: "concept",
    secondary: [],
    maturity: "verified",
    confusedAs: "Sefer Yetzirah as the scheduler that keeps buddies from colliding.",
    retaskedTo: "Non-destructive letter cards for the vocab runtime. Gematria is alias data, not physics.",
    targetSet: [
      "22 letter cards",
      "Meaning / gematria / domains / aliases",
      "Concept buckets (container, connection, transition…)",
      "local term → concept seeds",
    ],
    attributes: [
      {
        name: "Seeding",
        then: "Overwrite the whole vocab",
        now: "Fill missing hebrew[letter] entries only",
      },
      {
        name: "Letters as operators",
        then: "Each letter was a runtime opcode",
        now: "Cards the Buddy can explain: bet, door, ayin, shin",
      },
    ],
    keep: ["No deletions", "Restart server to load cards"],
    drop: ["Phase-shift collision avoidance via letter math"],
    composeWith: ["skills", "protocols"],
  },
  {
    id: "shelter",
    name: "Shelter / Project Atlas",
    era: "2026-09",
    source: "files.zip · PROJECT.md + doinbetter_shelter_index.html",
    layer: "surface",
    secondary: ["control"],
    maturity: "verified",
    confusedAs: "The whole DoinBetter platform already on the public internet.",
    retaskedTo: "Public front door with four needs-doors. Tiered honesty about what is actually tested.",
    targetSet: [
      "I need something",
      "I want to make something",
      "I made something",
      "Where does the money go",
      "Clipboard request form, no account",
    ],
    attributes: [
      {
        name: "Status labels",
        then: "Architecture diagrams counted as deployed",
        now: "TIER 1 ready / TIER 2 working undeployed / TIER 3 thin / TIER 4 design-only",
      },
      {
        name: "TOFAR hashes",
        then: "Repeating placeholder patterns treated as SHA-256",
        now: "Must be real digests before use as evidence",
      },
    ],
    keep: ["Plain language, no login", "Single-file 290KB shelter", "Verified-this-session discipline"],
    drop: ["Upload archives into public_html", "Claim eight domains are live without checks"],
    composeWith: ["namecheap", "frontedit", "theme", "domain-roster", "one42-init"],
  },
  {
    id: "whiteboard",
    name: "SmartBuddy Whiteboard",
    era: "prototype",
    source: "smartbuddy_whiteboard.html",
    layer: "surface",
    secondary: ["orchestration"],
    maturity: "scaffold",
    confusedAs: "The TinyBox / Buddy Prime already executing flood APIs from SVG nodes.",
    retaskedTo: "Lab canvas for composing system diagrams. Export is a sketch, not a deploy.",
    targetSet: [
      "Drag core / API / eco / prize / story nodes",
      "Ports and bezier connections",
      "Auto-layout, minimap, JSON export",
      "Buddy suggestions as UX, not authority",
    ],
    attributes: [
      {
        name: "Buddy Prime node",
        then: "Dropping it “started the recursive engine”",
        now: "A labeled box. Wiring is editorial.",
      },
      {
        name: "Flood API nodes",
        then: "Implied NASA CMR was queried",
        now: "Placeholders for a future INTER adapter",
      },
    ],
    keep: ["Pan/zoom, export JSON", "Separate node type colors as layer hints"],
    drop: ["Treat exported JSON as a running mesh"],
    composeWith: ["graphs", "dashboard", "uzfl"],
  },
  {
    id: "dashboard",
    name: "Operator Manifest HUD",
    era: "prototype",
    source: "m_bii_us_node_dashboard.html",
    layer: "surface",
    secondary: ["evidence"],
    maturity: "scaffold",
    confusedAs: "Live SSE/RAG telemetry of a Dollhouse Mall node.",
    retaskedTo: "Projection of balun/seasonal vocabulary. Simulated ledger ≠ runtime.",
    targetSet: [
      "Node profile copy",
      "Balun requirement bars",
      "Seasonal chromatic streams",
      "Transverse ledger animation",
    ],
    attributes: [
      {
        name: "“UZFl.c0RE Sublimation Active” chip",
        then: "Proof the core is running",
        now: "Skin label. Intake law: UI “active” does not prove execution",
      },
      {
        name: "Seasonal streams",
        then: "Four seasons as actual scheduler",
        now: "Copy decks for WITNESS / ROUTE / RECEIVE / SENSE vocab",
      },
      {
        name: "RET(0) telomeres",
        then: "Biological aging of files already implemented",
        now: "Metaphor for re-anchoring stale SourceCards — needs the transcriptor module",
      },
    ],
    keep: ["De-anthropomorphized operator language", "Chart.js as projection, not sensor"],
    drop: ["Treat looping fake JSON as TOFAR"],
    composeWith: ["uzfl", "whiteboard", "intake-report"],
  },
  {
    id: "theme",
    name: "Halogrooviq WP Theme Tokens",
    era: "prototype",
    source: "halogrooviq_wp_block_theme.json",
    layer: "surface",
    secondary: [],
    maturity: "stub",
    confusedAs: "The vinyl / holographic operating system skin.",
    retaskedTo: "theme.json palette + type for a WordPress block theme. Seasonal colors are CSS, not DNS.",
    targetSet: [
      "Dark vinyl base / operator white",
      "Emerald witness, yellow route, red execute, orange receive, violet sense, blue parse",
      "Mono + sans pairing",
      "Group/code block skins",
    ],
    attributes: [
      {
        name: "Seasonal colors",
        then: "Chromatic quadratic DNS routing",
        now: "Named tokens for headings, buttons, code",
      },
    ],
    keep: ["Map onto FrontEdit / Gutenberg surfaces"],
    drop: ["RGBY as a required network protocol"],
    composeWith: ["frontedit", "shelter", "dashboard"],
  },
  {
    id: "frontedit",
    name: "FrontEdit + Gutenberg 23.6.2",
    era: "upstream",
    source: "frontedit-live-block-editor + gutenberg zip",
    layer: "implementation",
    secondary: ["surface"],
    maturity: "verified",
    confusedAs: "A custom AGI that already rewrites pages from voice.",
    retaskedTo: "The real INTER editor: logged-in frontend block edits on standard Gutenberg serialization.",
    targetSet: [
      "In-place paragraph/heading/list/table/image/button edits",
      "Post-lock + unsaved warnings",
      "Schema-driven custom handlers",
      "ABE assistant as a future Pro layer, not present core",
      "Assets load only for permitted editors",
    ],
    attributes: [
      {
        name: "ABE",
        then: "Buddy already living in the page",
        now: "Waitlisted product. Do not ship as if it is in 1.0.18",
      },
      {
        name: "Visitor weight",
        then: "Heavy editor JS on every hit",
        now: "Invisible to public visitors",
      },
    ],
    keep: ["Complement wp-admin, do not replace it", "Handler schema for custom blocks"],
    drop: ["Editor-only provider bundles on the frontend"],
    composeWith: ["theme", "shelter", "namecheap"],
  },
  {
    id: "skills",
    name: "Skills.md++ v6",
    era: "2026-04",
    source: "skills_mdpp_v6.md",
    layer: "contract",
    secondary: ["orchestration"],
    maturity: "scaffold",
    confusedAs: "9,452 lane items already loaded into Buddy’s RAM.",
    retaskedTo: "Skill registry with INNER / INTRA / INTER tiers. Index ≠ runtime.",
    targetSet: [
      "declare_tier_manifest",
      "append_shiftevent_ledger",
      "build_projections_from_ledger",
      "precipitate_manifest_build",
      "namecheap_cpanel_deploy_operator",
      "mcp_lite_registry_server",
      "passive_sieve_parser",
      "sabbath_mode_automation_gate",
    ],
    attributes: [
      {
        name: "Trust floor 0.743",
        then: "A measured coherence of the universe",
        now: "Policy constant for this project. Side-effects only at/above it",
      },
      {
        name: "INNER vs INTER",
        then: "Everything could call the web",
        now: "INNER has no external I/O; INTER may, but cannot mutate INNER directly",
      },
      {
        name: "public_html zips",
        then: "Convenient drop zone",
        now: "INTER-risk. Large archives leave the web root",
      },
    ],
    keep: ["Tiered boundaries", "ShiftEvents as system of record", "Preauthorized automation vs new intervention"],
    drop: ["Keep v5 + v6 + skillsetindex.txt all “active” without a spine choice"],
    composeWith: ["uzfl", "prompt-maps", "intake-report"],
  },
  {
    id: "intake-report",
    name: "Intake Placement Report",
    era: "2026-09",
    source: "INTAKE_PLACEMENT_REPORT.md",
    layer: "contract",
    secondary: ["carrier"],
    maturity: "verified",
    confusedAs: "Ten more competing cores (AudioPicture, TOFARKLE, candy_nuts…).",
    retaskedTo: "Placement law: carrier ≠ concept ≠ implementation ≠ evidence.",
    targetSet: [
      "SOURCE stomach",
      "SIEVE dedupe/scoring",
      "EVENT logging",
      "SURFACE projection",
      "LAB branchless math",
      "CORE actuals/scaffold",
    ],
    attributes: [
      {
        name: "HOIST “live”",
        then: "Dashboard copy used as runtime proof",
        now: "HUD projection only",
      },
      {
        name: "candy_nuts_no_ifs",
        then: "Remove all ifs from I/O",
        now: "Lab primitive for scoring/fusion — not control-flow deletion",
      },
      {
        name: "Relational scoring schema",
        then: "Confidence calculator for truth",
        now: "Salience/routing contract, not evidence confidence",
      },
    ],
    keep: ["Ten placements, not ten systems", "Process AudioPicture through SourceCards, don’t dump into core"],
    drop: ["Copy 390 audiobook members into INNER"],
    composeWith: ["ring-intake", "orthogonal-paper", "skills"],
  },
  {
    id: "orthogonal-paper",
    name: "Dedup / Relational / Orthogonal",
    era: "note",
    source: "Data Deduplication, Relational Analysis, and Orthogonal Data.pdf",
    layer: "contract",
    secondary: ["evidence"],
    maturity: "concept",
    confusedAs: "Another math paper to fuse into the kernel.",
    retaskedTo: "The sorting law for this atlas: collapse duplicate bytes, normalize schema, keep dimensions independent.",
    targetSet: [
      "Storage-level dedupe (hash chunks, pointers)",
      "Schema-level normalization (one canonical place)",
      "Orthogonal dimensions (no hidden coupling)",
    ],
    attributes: [
      {
        name: "Duplicate archives",
        then: "Each unzip was a new world",
        now: "One copy + references (ring pointer registry)",
      },
      {
        name: "Repeated fields",
        then: "Buddy, TinyBox, flood API restated in every HTML",
        now: "One concept row, many surface projections",
      },
      {
        name: "Orthogonality",
        then: "Gold HUD + Laplacian + DNS + telomeres as one blob",
        now: "Change surface without rewriting contracts; change control without touching vocab",
      },
    ],
    keep: ["Three angles on redundancy: disk, schema, independence"],
    drop: ["Treat this PDF as a new domain"],
    composeWith: ["intake-report", "graphs", "ring-intake"],
  },
  {
    id: "pandas-gpu",
    name: "Pandas GPU Lab Notes",
    era: "notebook",
    source: "pandas_acceleration_with_gpu",
    layer: "implementation",
    secondary: ["evidence"],
    maturity: "lab",
    confusedAs: "The flood-forecast CUDA lattice already in TinyBox.",
    retaskedTo: "Optional acceleration dialect for large groupby/join/rolling work. Not the consensus kernel.",
    targetSet: [
      "cudf.pandas groupby size",
      "million-row merges",
      "timeseries groupby",
      "rolling window averages",
    ],
    attributes: [
      {
        name: "Parking-ticket notebooks",
        then: "Domain data for Möbii³us",
        now: "Generic RAPIDS examples. Swap in TOFAR ledgers later if needed",
      },
    ],
    keep: ["Keep as LAB, not INNER"],
    drop: ["Require GPU for the atlas or shelter site"],
    composeWith: ["uzfl"],
  },
  {
    id: "deepseek",
    name: "DeepSeek Conversation Stomach",
    era: "2026-04 → 2026-09",
    source: "deepseek_data archives",
    layer: "carrier",
    secondary: ["concept"],
    maturity: "archive",
    confusedAs: "The finished Buddy, because it once said “Aha, just do it.”",
    retaskedTo: "Carrier of radical-interdependence + telomerase metaphors. Parse to SourceCards; do not execute as code.",
    targetSet: [
      "Radical interdependence essay",
      "Cash / Housing First / UBS research pointers",
      "Telomerase / RET(0) metaphor",
      "CQDNS / Origami / PartyChain wish-lists",
    ],
    attributes: [
      {
        name: "Code the model wrote",
        then: "Accepted as the answer to the spoken spec",
        now: "Candidate implementation — must match the spoken contract or be quarantined",
      },
      {
        name: "Telomeres",
        then: "Literal chromosome repair",
        now: "Replication-count + coherence; re-anchor stale cards, don’t claim biology",
      },
    ],
    keep: ["Self-to-self threads as spec bundles", "KIN-FIRST: exact content before new vertices"],
    drop: ["Run generated deployers against live DNS from chat"],
    composeWith: ["ring-intake", "prompt-maps", "uzfl", "partychain", "share-stomach"],
  },
  {
    id: "partychain",
    name: "PartyChain One Thing Remix",
    era: "2026-07",
    source: "partychain_one_thing_remix_20260704",
    layer: "carrier",
    secondary: ["surface", "concept"],
    maturity: "scaffold",
    confusedAs: "The remixed app that already is PartyChain plus live Gmail and Contacts.",
    retaskedTo: "Carrier seed for a party planner. Google skills stay unwired. DeepSeek ecosystems are deferred imports.",
    targetSet: [
      "Email attachment harvest (26 files)",
      "Visual assets as mode inputs (33)",
      "DeepSeek thread ecosystem cards (71)",
      "Google skill stubs: auth, contacts, gmail draft, confirmed send",
      "SQLite seed + schema",
      "Six local app modes",
    ],
    attributes: [
      {
        name: "PLUS THIS doctrine",
        then: "This packet replaces everything before it",
        now: "Rebuild from what we had plus this seed — never a wipe",
      },
      {
        name: "Google rail",
        then: "Auth / contacts / send already live",
        now: "Skill definitions only. No credentials. Sends stay previewed and confirmed",
      },
      {
        name: "1,803 code blocks",
        then: "The running system, because the model wrote them",
        now: "Deferred skill/source imports. Quarantine until they match a spoken contract",
      },
      {
        name: "Email picturebook",
        then: "A legal/evidence product",
        now: "Visual mode inputs for a party planner. No hidden harvesting",
      },
    ],
    keep: ["Always rebuild from what we had PLUS THIS", "No background sending", "Confirmed send only"],
    drop: ["Live Google inside this packet", "Treat the SQLite seed as a social graph of real people"],
    composeWith: ["deepseek", "ring-intake", "skills"],
  },
  {
    id: "share-stomach",
    name: "ChatGPT Share Stomach",
    era: "2026-12 paste",
    source: "111 unique chatgpt.com/share ids",
    layer: "carrier",
    secondary: [],
    maturity: "archive",
    confusedAs: "A hundred finished systems, because each link was pasted as if it already ran.",
    retaskedTo: "Reference IDs only. Thread bodies were not imported. One sample returned not-found.",
    targetSet: [
      "111 deduped share IDs",
      "Collapsed duplicate paste",
      "Stray *? folded back onto the same ID",
      "No thread text copied into this atlas",
    ],
    attributes: [
      {
        name: "Volume",
        then: "Each URL was another operating system",
        now: "One stomach. Search an ID to land here. Opening a link does not ingest it",
      },
      {
        name: "Sample check",
        then: "A public share is the spec",
        now: "Share 6a3e9902 returned 404 this pass. Treat the rest as unread pointers",
      },
    ],
    keep: ["IDs as the only circulating data", "Dedup before any later read"],
    drop: ["Execute chat code", "Promote an unread thread to a layer"],
    composeWith: ["ring-intake", "deepseek", "prompt-maps", "room-index", "drive-folders"],
    pointers: SHARE_POINTERS,
  },
  {
    id: "room-index",
    name: "Conversation Room Index",
    era: "2026-12 paste",
    source: "ChatGPT projects + two Grok rooms",
    layer: "orchestration",
    secondary: ["carrier"],
    maturity: "stub",
    confusedAs: "Project rooms already staffing agents across 0-init, Aish, HeyMico, and Grok.",
    retaskedTo: "Shelves. A room holds threads. It does not hire a mesh or sign a plan.",
    targetSet: [
      "0-init project",
      "One shared thread inside 0-init",
      "Aish project",
      "HeyMico / timmyu / momobiiios v01 project",
      "Two Grok project rooms, unread",
    ],
    attributes: [
      {
        name: "Project vs share",
        then: "A project tab was the runtime",
        now: "Orchestration shelf. Shares stay in the stomach until read",
      },
      {
        name: "Account query",
        then: "owner_user_id traveled with the 0-init share",
        now: "Stripped. The path is the pointer. No account id in this atlas",
      },
    ],
    keep: ["Rooms named, not merged", "Grok rooms unread until opened on purpose"],
    drop: ["Treat a project as a signed workflow"],
    composeWith: ["share-stomach", "prompt-maps", "skills"],
    pointers: ROOM_POINTERS,
  },
  {
    id: "drive-folders",
    name: "Drive Folder Pointers",
    era: "2026-12 paste",
    source: "Two Google Drive folder links",
    layer: "carrier",
    secondary: [],
    maturity: "stub",
    confusedAs: "The folders already are the corpus, copied into the core.",
    retaskedTo: "Two folder IDs. Contents were not listed and were not copied in.",
    targetSet: ["Folder 1wDHpcsh", "Folder 1q3A3uQp"],
    attributes: [
      {
        name: "Ingest",
        then: "A shared folder is permission to dump every file into INNER",
        now: "Pointer only. A later intake pass inventories, then hashes, then stops",
      },
    ],
    keep: ["Folder IDs", "No bulk copy"],
    drop: ["Mirror Drive into the atlas", "Treat a folder as evidence"],
    composeWith: ["share-stomach", "ring-intake"],
    pointers: DRIVE_POINTERS,
  },
  {
    id: "sorting-bench",
    name: "Maker Systems Sorting Bench",
    era: "public page",
    source: "maker-systems-sorting-bench site",
    layer: "surface",
    secondary: ["carrier"],
    maturity: "scaffold",
    confusedAs: "The shared worksurface that already sorts the architecture into SourceCards.",
    retaskedTo: "A projection for sorting records. Create SourceCard is a button, not a receipt.",
    targetSet: [
      "Shared worksurface",
      "ARC folder map",
      "Capability aliases (mobius, ffmpeg, skill-creator)",
      "Source projections named on the page",
      "Create SourceCard",
    ],
    attributes: [
      {
        name: "SourceCard button",
        then: "Pressing it wrote a ledger",
        now: "UI verb. No intake_receipt was observed from this atlas",
      },
      {
        name: "Named atlases",
        then: "UZFL.C0RE, Origami deck, FID mesh are running because the page names them",
        now: "Labels on a surface. Evidence stays with the graph pack",
      },
    ],
    keep: ["Sorting as a human worksurface", "Aliases listed, not executed"],
    drop: ["Count the page as intake complete"],
    composeWith: ["ring-intake", "trace-atlas", "uzfl"],
    pointers: [
      {
        kind: "site",
        label: "Sorting Bench",
        href: "https://maker-systems-sorting-bench.daviddaniel-exet.chatgpt.site",
      },
    ],
  },
  {
    id: "boom-mall",
    name: "Text Goes Boom Mall",
    era: "public page",
    source: "text-goes-boom-mall site",
    layer: "surface",
    secondary: ["concept"],
    maturity: "scaffold",
    confusedAs: "A living archive mall whose graphics are the runtime and whose lattice is physics.",
    retaskedTo: "Visual mall. Graphics are the interface. Generated text is not ground truth.",
    targetSet: [
      "Dollhouse model mall",
      "42+1 lattice as a viewing geometry",
      "Lifecycle labels R01–M08",
      "Moiré / parallax field notes",
      "Verb → SourceCard → spec → skill organ → room",
      "Publication boundary",
    ],
    attributes: [
      {
        name: "42+1 lattice",
        then: "The same grid as 16×42 documents and the 16×192 facet atlas",
        now: "A viewing geometry on this page. Three different grids. Do not collapse them",
      },
      {
        name: "Lifecycle 11/19",
        then: "A test suite that already passed",
        now: "A label on the mall. Not a receipt",
      },
      {
        name: "Moiré window",
        then: "A sensor contract for head motion",
        now: "Field-observation copy. Supported vs likely vs do-not-confuse stays editorial",
      },
      {
        name: "Color carries state",
        then: "CMYK/RGB/Munsell is the DNS API",
        now: "Surface encoding. DNS stays on the stub control plane",
      },
    ],
    keep: ["Generated text is not ground truth", "A human closes the circuit", "Host chrome is a separate layer"],
    drop: ["Graphics as proof of organs", "Diamond grid as a signed metric"],
    composeWith: ["trace-atlas", "theme", "dashboard", "uzfl"],
    pointers: [
      {
        kind: "site",
        label: "Text Goes Boom",
        href: "https://text-goes-boom-mall.daviddaniel-exet.chatgpt.site",
      },
    ],
  },
  {
    id: "one42-init",
    name: "142o.init.0",
    era: "public page",
    source: "one42-init-0 site",
    layer: "surface",
    secondary: ["contract"],
    maturity: "scaffold",
    confusedAs: "The voice organism that already routes Torah, Hebrew, and eight domains as one body.",
    retaskedTo: "A spoken-return map. Evidence before ignition. Capabilities route; they do not rule.",
    targetSet: [
      "Voice → bounded action → return",
      "Nothing becomes an organ by resemblance",
      "Page census (carriers, occurrences, quarantines) as copy",
      "Eight named faces",
      "Deprecated lane called out on the page",
    ],
    attributes: [
      {
        name: "Page census",
        then: "32 carriers, 619 occurrences, 359 actuals already measured",
        now: "Claims printed on the page. This atlas did not recount them",
      },
      {
        name: "Organism",
        then: "One body, so every face is the kernel",
        now: "One map, distinct service organs. Resemblance is not promotion",
      },
      {
        name: "Hey Mico voice",
        then: "Speaking already mutates DNS and INNER",
        now: "Surface for a return path. Side effects still wait on a contract",
      },
    ],
    keep: ["Evidence before ignition", "Capabilities route; they do not rule", "Deprecated names stay deprecated"],
    drop: ["Promote a face to an organ because the graphic resembles one"],
    composeWith: ["skills", "alefbet", "domain-roster", "shelter"],
    pointers: [
      {
        kind: "site",
        label: "142o.init.0",
        href: "https://one42-init-0.daviddaniel-exet.chatgpt.site",
      },
    ],
  },
  {
    id: "source-research-site",
    name: "Möbiius Source Research Site",
    era: "public URL",
    source: "mobiius-source-research site",
    layer: "surface",
    secondary: ["evidence"],
    maturity: "stub",
    confusedAs: "The research desk that already verified the corpus.",
    retaskedTo: "A URL with no body this pass. Not evidence.",
    targetSet: ["One site pointer", "Empty response — no title, no headings"],
    attributes: [
      {
        name: "Fetch",
        then: "The hostname alone means the research is loaded",
        now: "This pass got an empty body. Leave it a stub until a page actually renders",
      },
    ],
    keep: ["The URL", "Honesty about the miss"],
    drop: ["Invent a research summary to fill the gap"],
    composeWith: ["share-stomach", "graphs"],
    pointers: [
      {
        kind: "site",
        label: "Source research",
        href: "https://mobiius-source-research.daviddaniel-exet.chatgpt.site",
      },
    ],
  },
  {
    id: "caputo-klein",
    name: "Caputo–Klein Skim",
    era: "pasted note",
    source: "Caputo at f(q,0) Klein-Riemann skim",
    layer: "concept",
    secondary: ["contract"],
    maturity: "concept",
    confusedAs: "A signed fractional operator on a Klein bottle that remembers everything at q=0.",
    retaskedTo: "Modeling vocabulary. Not a kernel. Fizzy bubble stays the container. Klein is not reinstated geometry.",
    targetSet: [
      "Caputo memory of an initial slope",
      "α label in this note",
      "Klein bottle / deck transformations as skimmed topology",
      "Universal-cover path so integrals are not homotopy-ambiguous",
      "Consciousness-at-singularity reading",
    ],
    attributes: [
      {
        name: "Alpha",
        then: "α=0.6 is the system memory depth",
        now: "This note says 0.6. Elsewhere the label is ≈0.743. Neither is a signed measurement",
      },
      {
        name: "Klein vs torus",
        then: "A new manifold replaces the dropped torus and becomes the container",
        now: "Klein is not the torus, and neither is the container. Unsigned topology. Fizzy bubble remains the metaphor",
      },
      {
        name: "Kernel at q→0",
        then: "Infinite memory at the origin is a measured fact",
        now: "The kernel diverges as a formula. Interpretation is not a sensor",
      },
      {
        name: "q",
        then: "Quantum consciousness coordinate",
        now: "A parameter name in the note. No state was read",
      },
    ],
    keep: ["Caputo as the memory-of-slope idea", "Say which α you mean", "Paths need a cover before you sum them"],
    drop: ["Install D^α_KR as the scheduler", "Claim χ or homology as a runtime check"],
    composeWith: ["protocols", "uzfl", "orthogonal-paper"],
  },
  {
    id: "scavenge-lattice",
    name: "Scavenge Lattice Notes",
    era: "pasted note",
    source: "2-bit geometry + parts list + 16×42 plan",
    layer: "concept",
    secondary: ["implementation"],
    maturity: "concept",
    confusedAs: "A universal 2-bit algorithm already running on scavenged chips across every digital or quantum host.",
    retaskedTo: "An inventory and a metaphor stack. Parts are not a mesh. The algorithm is unsigned.",
    targetSet: [
      "2-bit lattice → 8-byte response claim",
      "Chilazon–tekhelet spiral as resonator metaphor",
      "Player-piano / punch-card sieve metaphor",
      "Volumetric / 11-d projection metaphor",
      "16 documents × 42 things plan",
      "Named parts: Puya, Motorola, Huawei, Atheros, Broadcom, DOCSIS, iPAQ, CCD",
    ],
    attributes: [
      {
        name: "Hardware list",
        then: "The chips are the live lattice",
        now: "A parts inventory. No unit was probed. Implementation stays unwired",
      },
      {
        name: "Three grids",
        then: "16×42, the mall’s 42+1, and 16×192 facets are one table",
        now: "Three target sets. Document plan, viewing geometry, facet atlas. Keep them apart",
      },
      {
        name: "Waveguide and sieve",
        then: "Measured resonators and mechanical computers",
        now: "Project vocabulary. No bench reading attached",
      },
    ],
    keep: ["Scavenge as a sourcing story", "Name the part before claiming the mesh"],
    drop: ["Universal algorithm as installed", "11-d state as addressable memory"],
    composeWith: ["uzfl", "pandas-gpu", "domain-roster"],
  },
  {
    id: "domain-roster",
    name: "Face and Collaborator Roster",
    era: "pasted note",
    source: "Named domains and orgs",
    layer: "control",
    secondary: ["concept"],
    maturity: "stub",
    confusedAs: "Eight domains already active, privacy on, handshake complete, collaborators integrated.",
    retaskedTo: "A role list. No DNS write. No partner API. Stubs first.",
    targetSet: [
      "doinbetter.com / .org",
      "heymico.com / .org",
      "timmyu.in",
      "ahig.xyz",
      "winxm.art",
      "tailly.cc",
      "Named orgs: Namecheap, Ask Noah, Chabad, Aish, Noahide Academy, TwinCitiesCC, Artemedics, teamAET, GopherStateOneCall, PhysicalPhones, CatLabs, RebelInkPrinters",
    ],
    attributes: [
      {
        name: "Active + privacy",
        then: "The note’s configuration steps already applied",
        now: "Unchecked. A button graph may receipt a wish. The registrar was not called",
      },
      {
        name: "Collaborators",
        then: "Each org is a wired integration",
        now: "Names of relationships. Not credentials, not webhooks",
      },
    ],
    keep: ["One role per face", "Public-safe names only"],
    drop: ["Silent DNS", "Imply a partnership from a name"],
    composeWith: ["namecheap", "shelter", "one42-init"],
  },
  {
    id: "valence-hub",
    name: "Valence Lattice Hub",
    era: "pasted wish",
    source: "Service-mesh dashboard sketch",
    layer: "surface",
    secondary: ["orchestration"],
    maturity: "concept",
    confusedAs: "One interactive hub that already runs Traefik, Symphonizer, Registry, schemas, and Namecheap VPS.",
    retaskedTo: "A wished projection. No node handshake happened here.",
    targetSet: [
      "Traefik",
      "Symphonizer",
      "Registry",
      "Common core",
      "JSON schemas",
      "Namecheap VPS scripts",
      "Valence lattice dashboard",
    ],
    attributes: [
      {
        name: "Handshake",
        then: "The build cycle and node handshake are done",
        now: "Not observed. Surface concept only",
      },
      {
        name: "Eight templates",
        then: "API integration code is live on all eight domains",
        now: "Same roster as the control stub. Still no mutation",
      },
    ],
    keep: ["The wish as a single picture of later composition"],
    drop: ["Ship the hub as if the handshake receipt exists"],
    composeWith: ["domain-roster", "namecheap", "dashboard", "uzfl"],
  },
  {
    id: "compression-parable",
    name: "Snowball Compression Parable",
    era: "pasted note",
    source: "Figurative 16 / 13 / 12 / 7 compression",
    layer: "concept",
    secondary: [],
    maturity: "concept",
    confusedAs: "Sixteen agents already overphased, compressed to 12 and then 7, running with no calculation.",
    retaskedTo: "A parable for a transitory state. The note says it is figurative. It is not an agent census.",
    targetSet: [
      "Snowball → firework → lights → spray-foam paths",
      "Twin-prime center that waits on the second coordinate",
      "16 spectra, 13/12 overphase, compress toward 7",
      "Ream of pages projected through one page’s depth",
      "St. Paul library as the image of making",
    ],
    attributes: [
      {
        name: "No calculation",
        then: "Skipping the integral means the compression already succeeded",
        now: "A story about dropping redundancy on purpose. Not a benchmark. Not a receipt",
      },
      {
        name: "Agent count",
        then: "13/12/16 agents are running",
        now: "Numbers in a parable. Orchestration still requires an unsigned plan to stay unsigned",
      },
      {
        name: "Library manufacture",
        then: "The downtown lab is booked to print the CAD",
        now: "Figurative. No job was scheduled",
      },
      {
        name: "Colors on one plate",
        then: "Every color at once is the DNS and the proof",
        now: "A picture of not dropping a channel. Counting still has to be written down",
      },
    ],
    keep: ["Transitory work may run without redundancy, and must say so", "Wait on the second coordinate before passing the first"],
    drop: ["Treat the firework as a completed build", "Twin primes as a measured table"],
    composeWith: ["caputo-klein", "uzfl", "prompt-maps", "dashboard"],
  },
];

export const COMPOSITION = [
  {
    from: "Carrier",
    via: "hash + SourceCard",
    to: "Concept + Evidence",
  },
  {
    from: "Concept",
    via: "vocab cards, not physics",
    to: "Contract",
  },
  {
    from: "Contract",
    via: "unsigned candidate",
    to: "Orchestration plan",
  },
  {
    from: "Orchestration",
    via: "Guardian allow",
    to: "Implementation adapter",
  },
  {
    from: "Implementation",
    via: "receipt",
    to: "Evidence",
  },
  {
    from: "Evidence",
    via: "projection",
    to: "Surface",
  },
  {
    from: "Surface capture",
    via: "ShiftEvent",
    to: "Carrier / ledger",
  },
  {
    from: "Control stub",
    via: "approved DNS diff",
    to: "Implementation (hosting)",
  },
];

export const MATURITY_LABEL: Record<Maturity, string> = {
  verified: "Verified this session",
  stub: "Stub — receipts only",
  scaffold: "Scaffold — real files, thin proof",
  concept: "Canon / design",
  archive: "Archive stomach",
  lab: "Lab dialect",
};

export const LAYER_BY_ID = Object.fromEntries(LAYERS.map((layer) => [layer.id, layer])) as Record<
  LayerId,
  (typeof LAYERS)[number]
>;

export function byLayer(id: LayerId) {
  return INSTANTIATIONS.filter((i) => i.layer === id || i.secondary.includes(id));
}

export function primaryOn(id: LayerId) {
  return INSTANTIATIONS.filter((i) => i.layer === id);
}

export function getInst(id: string) {
  return INSTANTIATIONS.find((i) => i.id === id);
}

export function searchInstantiations(query: string, layer?: LayerId) {
  const needle = query.trim().toLowerCase();
  return INSTANTIATIONS.filter((item) => {
    const onLayer = !layer || item.layer === layer || item.secondary.includes(layer);
    if (!onLayer) return false;
    if (!needle) return true;
    const hay = [
      item.name,
      item.era,
      item.source,
      item.confusedAs,
      item.retaskedTo,
      item.layer,
      ...item.secondary,
      ...item.targetSet,
      ...item.keep,
      ...item.drop,
      ...item.attributes.flatMap((attribute) => [attribute.name, attribute.then, attribute.now]),
      ...(item.pointers ?? []).flatMap((pointer) => [pointer.kind, pointer.label, pointer.href]),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(needle);
  });
}
