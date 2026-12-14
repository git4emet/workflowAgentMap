# skills.md (ACTIVE) — Möbii³us / DoinBetter Skill System

**Generated:** 2026-04-16T08:25:37.477626+00:00  
**Trust floor:** `0.743`

## What’s indexed in this run
|File|Size|SHA256-16|
|---|---:|---|
|`skillsetindex_FENGSHUI_v1.md`|2,491 bytes|`0bf278e13028856e`|
|`skillsetindex_UPDATED_v6.txt`|665,132 bytes|`99b6b64dfd7f639c`|
|`skillsetindex.txt`|655,666 bytes|`4ac78c6c0ff1ea91`|
|`Skills_server_manifest_buddy.txt.zip`|1,837,984 bytes|`5952124af69bf090`|
|`skillsetindex_UPDATED_v5.txt`|5,141 bytes|`9df911396dbe207a`|
|`skillset-index.jsx`|25,708 bytes|`88f3932e399e75c6`|
|`UNIFIED_KNOWLEDGE_MANIFEST.md`|4,162 bytes|`9585665960b4f5f5`|
|`SKILL.md`|3,000 bytes|`66aeacab4e51a093`|


> Note: some earlier uploads in this chat have expired server-side. If you want them included in the next merge, re-upload them and I’ll fold them in.

## Active rules (runtime)
- If a namespaced token is present → route it directly.
- Always return an **n^8 projection** (no waiting).
- Side-effects only when bounds allow AND trust≥0.743.
- Every decision writes a TOFAR stamp.

## Active extraction engine
This build includes the **SkillzParser** schema and lane packs (offline + deepseek):
- total lane items: **9,452**
- offline lane pack: **1,915 items**
- deepseek lane pack: **7,537 items**
- combined: **9,452 items**

## Current MCP “shape”
1. **sources**: archives, connectors, local files, cPanel drops  
2. **processes**: lane extraction → cleaning → dedupe → bounds  
3. **responses**: HUD render + artifacts + action ports  
4. **hooks**: Guardian/Seven Gates  
5. **moire/fail**: disagreement detector (flags review / training wheels)

## Dedupe + safety cleanup recommendations
- `skillsetindex.txt` looks like an older/augmented sibling of `skillsetindex_UPDATED_v6.txt` (high overlap). Keep v6 as the “active spine”, move `skillsetindex.txt` to `/archive/` or delete once you confirm nothing unique is inside.
- `skillsetindex_UPDATED_v5.txt` is a tiny, older snapshot; safe to archive/delete after this merge.
- In cPanel: don’t keep large archives (`*.zip`, `*.xz`, `*.tar.gz`, VM images) inside `public_html/`—move them to a non-web path (home dir) to avoid accidental public exposure.


---

## Skill Pack: Tiered Boundaries (INNER · INTRA · INTER) — “Ms / Sierpiński / Mr&Mrs”

### Skill: declare_tier_manifest
- **Tier:** INTRA
- **Purpose:** require every module/artifact to declare `{tier, reads, writes, external_io, policy_gates}` so CI can enforce inward dependencies.
- **Inputs:** `module_path`, `manifest.yaml|json`
- **Outputs:** `TierManifestValidated` (normalized manifest + violations)
- **Invariants:**
  - INNER must have `external_io=false`
  - INTRA must have `external_io=false`
  - INTER may have `external_io=true` but must not mutate INNER directly

### Skill: enforce_dependency_rule
- **Tier:** INTRA
- **Purpose:** static check that code dependencies point inward (INNER has no imports of INTER frameworks/SDKs).
- **Inputs:** dependency graph (AST/import scan)
- **Outputs:** violations list with import edges + suggested interface inversions

### Skill: append_shiftevent_ledger
- **Tier:** INNER
- **Purpose:** commit append-only ShiftEvents with signature/version metadata; treat ledger as system-of-record.
- **Inputs:** `ShiftEventCandidate`, `signing_context`
- **Outputs:** `ShiftEventReceipt{event_id, timestamp, hash, policy_passed}`
- **Invariants:** append-only; signed; versioned; no external I/O

### Skill: build_projections_from_ledger
- **Tier:** INTRA
- **Purpose:** rebuildable read models (HUD frames, indexes, route plans) from ShiftEvent lineage.
- **Inputs:** `ShiftEvent[]` (or ledger cursor)
- **Outputs:** `ProjectionBundle{indexes[], hud_frames[], manifests[]}`
- **Invariants:** derived-only; every record includes `source_events[]`

---

## Skill Pack: cPanel Web-Surface Audit → ShiftEvents → Projections

### Skill: classify_path_exposure
- **Tier:** INTRA
- **Purpose:** deterministic tier+exposure classification by pathname and hosting semantics.
- **Rules (default):**
  - `public_html/**` → INTER (web surface)
  - `ledger/**`, `contracts/**`, `schemas/**`, `policy/**`, `seven_gates/**` → INNER
  - `logs/**`, `tmp/**`, `lscache/**`, build outputs, index caches → INTRA
- **Outputs:** `{tier, exposure:web|internal|system_managed, confidence, reasons[]}`

### Skill: public_surface_audit_report
- **Tier:** INTRA
- **Purpose:** identify risky artifacts living under the web root (large archives, secrets, shadow copies).
- **Inputs:** filesystem snapshot (or cPanel File Manager export)
- **Outputs:** `Projection{type=public_surface_report, findings[], remediation_plan[]}`
- **Invariants:** does not move/delete; produces a plan only

### Skill: promote_inter_capture_to_inner_truth
- **Tier:** INTRA
- **Purpose:** convert an externally captured artifact into INNER truth by hashing + ShiftEvent append + policy approval, then (optionally) move out of web root via INTER side-effect.
- **Outputs:** `{shift_event_receipt, inter_side_effect_plan}`

---

## Skill Pack: Cloud Precipitate Decomposer (Frame-by-Frame)

### Skill: precipitate_manifest_build
- **Tier:** INTRA
- **Purpose:** normalize *all* local sources (text, PDFs, zips, images, video, audio) into a single manifest with hashes, previews, and derived artifact pointers.
- **Inputs:** root path (`/mnt/data`), file filters
- **Outputs:** `precipitate_manifest.json` (content-addressed source map)

### Skill: video_frame_decompose
- **Tier:** INTRA
- **Purpose:** extract frames and build visual projections (contact sheets, per-frame shards).
- **Inputs:** video path, sampling plan (`every_n_frames`, `evenly_spaced`, `scene_change`)
- **Outputs:** `frames_dir/`, `contact_sheet.png`, frame index
- **Invariants:** derived-only; frame set references source hash

### Skill: lane_domain_summarize
- **Tier:** INTRA
- **Purpose:** map extracted artifacts into lane domains (`HUD, CONST, GEO, GATE, VOCAB, META, FLOW, ARCH`) for SkillzParser/Lensboard routing.
- **Inputs:** precipitate manifest + lane vocab
- **Outputs:** lane-tagged projection bundle for UI + indexer

---

## Active build artifacts produced in this run (local /mnt decomposition)

- **Video contact sheets:** 5 generated (12 samples each)
- **One full frame dump:** `generated_video.mp4` → 97 frames (16 fps, ~6.06s)
- **Unified manifest:** `precipitates/precipitate_manifest.json`
- **Bundle:** `precipitates_pack.zip` (all derived artifacts)


---

## Skill Pack: Lensboard UI (Buddy3 AV Lensboard + Tesseraction Route Solver)

### Skill: render_lensboard_toroidal_field
- **Tier:** INTER
- **Purpose:** render the toroidal “mirror-coupled” field view as a live projection surface driven by INTRA projections.
- **Inputs:** `ProjectionBundle.hud_frames`, `field_params{band_map, harmonics, hue}`
- **Outputs:** interactive canvas (WebGL/2D), capture events → ShiftEventCandidates

### Skill: tesseraction_route_solver
- **Tier:** INTRA
- **Purpose:** compute route steps across vertex states (0000→0111→1111) with hamming weights and policy gates.
- **Inputs:** `route_request`, `constraint_set`, `gate_scores`
- **Outputs:** ordered step plan + explanation trace + expected deltas

### Skill: live_extraction_stream_mux
- **Tier:** INTRA
- **Purpose:** multiplex multiple extraction feeds (GEO, ARCH, META, etc.) into a single stream with confidence and coherence scores.
- **Inputs:** per-lane event queues + trust floor
- **Outputs:** ordered stream cards; backpressure signals; TOFAR stamps



## FoldKit rev8 extraction — new skills (from `/mnt/data/unpacked/DoinBetter_FoldKit_rev1_plus_agentprompt_rev8(1)` + `files-1.zip`)


**Generated:** 2026-04-16T02:00:42.177847+00:00  


Primary sources: `docs/NAMECHEAP_CPANEL_DEPLOY.md`, `.github/workflows/deploy_namecheap.yml`, `scripts/promoter.py`, `services/mcp_registry_server.py`, `config/tool_registry.json`, `docs/script_network/SERVICE_VERBIAGE.md`, `files-1.zip/seed_attach.py`.


### Skill: namecheap_cpanel_deploy_operator
- **Tier:** INTER
- **Purpose:** deploy static + script bundles to shared hosting doc-roots (`public_html/`, addon domain roots) via SSH/SFTP or FTP/FTPS, with remote-root parameterization.
- **Inputs:** bundle path, remote_root, auth method (ssh/sftp/ftp), host/user/key
- **Outputs:** remote file tree updated; deploy log entries
- **Notes:** Treat web root as INTER surface; do not place large archives in `public_html/`.

### Skill: github_actions_sftp_deploy_pipeline
- **Tier:** INTER
- **Purpose:** configure a push/dispatch GitHub Actions workflow to package `web/` and upload via SCP/SFTP using secret-managed credentials.
- **Inputs:** repo, workflow YAML, secrets (NC_HOST/NC_USER/NC_KEY/NC_PORT/NC_REMOTE_ROOT)
- **Outputs:** web_bundle.zip artifact; successful remote upload; audit trail in Actions logs

### Skill: secrets_template_env_hygiene
- **Tier:** INNER
- **Purpose:** define `.env` templates and enforce non-commit rules for credentials, tokens, and keys across local + CI pipelines.
- **Inputs:** SECRETS_TEMPLATE.env, .gitignore patterns, CI secret names
- **Outputs:** validated secret inventory; leak-prevention checks

### Skill: backup_strategy_shared_hosting
- **Tier:** INTRA
- **Purpose:** plan backup+restore loops for shared hosting and project seeds (site bundle, ledger snapshots, config exports), including rotation and offsite copies.
- **Inputs:** site root, ledger paths, retention rules
- **Outputs:** backup runbook + restore checklist + integrity hashes

### Skill: mcp_lite_registry_server
- **Tier:** INTRA
- **Purpose:** run a minimal tool registry that serves tool schemas (`/tools/list`) and executes an allowlisted subset (`/tools/call`) as the self-describing ‘genetic code’ layer.
- **Inputs:** tool_registry.json, filesystem paths
- **Outputs:** tool list JSON; tool call results JSON
- **Notes:** Keeps boundary clean: schemas are INTRA-visible; truth writes route through INNER capture/ledger.

### Skill: tool_registry_schema_authoring
- **Tier:** INNER
- **Purpose:** author and version tool schemas that include tier tags, descriptions, and input/output JSON schemas.
- **Inputs:** tool definitions (name, tier, schemas)
- **Outputs:** validated registry JSON; signed versions

### Skill: service_verbiage_prompt_laminates
- **Tier:** INTRA
- **Purpose:** produce copy/paste tool descriptions and UI labels (‘verbiage laminates’) aligned to tier boundaries for consistent UX and prompting.
- **Inputs:** tool registry + tier map
- **Outputs:** SERVICE_VERBIAGE.md blocks; HUD labels; prompt snippets

### Skill: affiliate_promoter_deep_linker
- **Tier:** INTER
- **Purpose:** generate affiliate deep links from a link DB and produce placement snippets (README shingle / email signature / landing page HTML), logging placements to an append-only ledger.
- **Inputs:** affiliate link DB JSON, env var affiliate IDs, placement context/channel
- **Outputs:** placement snippet + URL; promotion_ledger.jsonl entry
- **Notes:** Safety: never invent affiliate IDs; require env-provided IDs.

### Skill: promotion_ledger_append_only
- **Tier:** INNER
- **Purpose:** append and verify promotion placements/mints in JSONL ledger format with hashes for audit/replay.
- **Inputs:** promotion event payload
- **Outputs:** ledger line + computed hash; queryable provenance

### Skill: seed_attach_branch_free_generator
- **Tier:** INTRA
- **Purpose:** generate per-surface seed indices and K8s ConfigMap manifests from a seed registry using branch-free LUT math; emit TOFAR provenance lines.
- **Inputs:** seed_registry.json
- **Outputs:** surface_seed_map.json, seed_manifest.yaml (ConfigMap), tofar_seed_log.jsonl, patch instructions
- **Notes:** Init.0 step=12348; trust floor α=0.743.

### Skill: tofar_seed_registration_schema
- **Tier:** INNER
- **Purpose:** define and validate TOFAR seed registration events (tier, lane, surfaces, trust_floor, gate_passed, timestamp, hash).
- **Inputs:** seed registration payload
- **Outputs:** validated JSONL record; consistent hashes

### Skill: video_motion_proof_decomposer
- **Tier:** INTRA
- **Purpose:** decompose UI motion-proof videos into frame families (contact sheets + keyframes), compute motion peaks, and attach resulting artifacts to the precipitate manifest.
- **Inputs:** mp4 file(s)
- **Outputs:** contact sheets PNG; keyframes JPG; motion peak metrics JSON

---

## Mounted tools you can wire into the INTER tier (connectors + content ops)

### Adobe Acrobat (docs → structured text / packets)
- **Use:** OCR scans, extract to markdown, split/merge packets, redact, convert HTML/DOCX→PDF.
- **System role:** INTER ingest adapter for **PDF/DOC/HTML** → emits `ShiftEvent{payload.type="document"}` and INTRA projections (summaries, checklists, page images).

### Adobe Photoshop (images → canonical HUD asset pipeline)
- **Use:** background removal, subject selection masks, batch-style “fizzy skin” variants, icon polishing.
- **System role:** INTER asset normalizer → emits `ShiftEvent{payload.type="image_asset"}` and INTRA “skin packs”.

### Other mounted connectors (INTER)
- **Gmail** → mail ingest (threads + attachments) into `mail_arc/` then normalized to ShiftEvents.
- **Google Drive / Dropbox / GitHub / Figma / Canva / HeyGen** → bring external artifacts in without copying/pasting.
- **Rule:** all external reads/writes happen in INTER; only ShiftEvents cross into INNER through INTRA.

---

## Facets → coherent build (the “merge everything” spine)

This merges your title-haystack into 8 build facets + 1 governance rail.

### Facet 0 — Trust floor / gate invariants (INNER)
- Trust floor: **0.743**
- Seven gates with weights; verdicts logged (FART/TOFAR)
- Append-only ledger is truth

### Facet 1 — Math kernel (INNER → INTRA)
- Caputo memory profiles (α long/short), dynamic α tuning, twin-prime guardians, 7 entangled parameters. 
- Output: constants registry + evaluators (coherence, stability seam) → used everywhere.

### Facet 2 — Orchestration + percolation (INTRA)
- “Percolator / router / projection” layer: builds read-models (HUD, checklists, index shards, route plans).
- Output: projections served to INTER (dashboards, mobile HUD, APIs).

### Facet 3 — Voice-first Buddy (INTER ↔ INTRA)
- Full-duplex voice input → intent → routing → CRED mint / TOFAR stamp.
- Deployment choice captured explicitly: sidecar vs standalone voice service (recommend: standalone voice-duplex-service + Redis pub/sub). 

### Facet 4 — HUD / skins / lensboard UX (INTER)
- FizzyBubble skin, spinner, SVG/SMIL motion proofs, lensboard dashboards, tesseract route solver.
- Output: “skin packs” + control panels.

### Facet 5 — Ingest & index (INTER → INTRA)
- PassiveSieveParser, file/zip unpackers, OCR streams, dedup/hashing, corpus links.
- Output: searchable skill graph + anchor facets.

### Facet 6 — Mesh scaling (INTRA → INTER)
- Phoenix images, LoRa links, node governance/reputation.
- Output: deployable node images + mesh status dashboards.

### Facet 7 — Revenue + affiliates (INTER)
- Automated affiliate discovery + micro-donation layer; roof fund is a first-class metric.
- Output: Stripe/PayPal endpoints, affiliate scrapers, ledger increments.

### Facet 8 — Narrative & curriculum (INTER)
- TED talk, parable engine, flashcard API, “Optical Cooperation Map” scripts.
- Output: publishing pipeline (video, landing pages, decks).

### Facet 9 — Governance & formal verification (INNER ↔ INTRA)
- Coherence monitoring, vote updates, proofs (Lean/Coq).
- Output: signed policy versions + audit trails.

---

## cPanel / Namecheap file-tree policy (tier enforcement)

- Anything under **public_html/** is effectively web-surface (INTER) by default; large zips/qcow2s there are **INTER-risk** and should be moved to archives or protected storage.
- Core folders like mail/, etc/, ssl/ are “special” and should not be casually moved.
- Ledger belongs outside public_html and treated as INNER append-only.

---

## Gmail ingest status (eml.zip)

Parsed the provided `eml.zip` into an ingest index:
- 20 messages, 74 attachments (69 unique by sha256-16)
- Most traffic is **David Daniel / DoinBetter**—exactly the “conceptuals” you wanted.

Artifacts generated:
- `gmail_ingest_index.md`
- `gmail_ingest_index.json`

Next: run attachment-level parsing (txt/md/pdf) → skill tokens → TOFAR ShiftEvents → projections.

---

## Next 3 highest-leverage merges (do these in order)

1) **Voice as primary UI**: implement standalone voice-duplex-service + pub/sub multiplexer; route into Ring Gate → CRED mint.
2) **Unpack desktop zips**: DesktopsEEDS TO INDEX.zip + DesktopBuddyTextSpecs.zip → feed PassiveSieveParser → update skills index.
3) **Public_html hardening**: move archives out of web root; keep only compiled UI; wire cPanel tree into tier classifier.



---

# CONTINUE PASS v4 — Folding / PassiveSieveParser / Automation Gate

**New evidence batch:** `image_precipitate_index_v4.json` (hashes for 14 screenshots)

## New skills added (delta)

### `passive_sieve_parser`
- **Tier:** INTRA
- **Purpose:** passively ingest mixed artifacts (web pages, screenshots, emails) and emit *kept vs discarded* with reasons.
- **Inputs:** capture payload + intent_hint
- **Outputs:** sieve_report + folded_summary + skill_patch + evidence_map

### `search_result_sieve`
- **Tier:** INTRA
- **Purpose:** triage search results into authoritative scaffold + irrelevant detours (logged).
- **Pattern:** “table-first” response plan → relationships → edge-term resolution.

### `preauthorized_automation_gate`
- **Tier:** INNER (policy contract) + INTRA (enforcement) + INTER (scheduler)
- **Purpose:** allow **pre-approved** automation to run during “restricted windows” without runtime direct agency.
- **Contract fields:** job_id, schedule, bounds, actor, audit_hashes, revocation

### `gmail_thread_folding`
- **Tier:** INTER → INTRA
- **Purpose:** treat *self-to-self* email threads as spec bundles; extract body + attachments; dedupe; write projections.
- **Subjectless support:** derive stable title from first N tokens + attachment fingerprints.

### `boot_sequence_taxonomy`
- **Tier:** INTRA
- **Purpose:** convert named boot stages into a canonical stage registry (preconditions/outputs/rollback).

### `screenshot_batch_ingest`
- **Tier:** INTER
- **Purpose:** batch-capture (iOS Photos grid / desktop screenshot dumps) into hashed evidence sets for folding.

### `property_feature_database_schema_design`
- **Tier:** INTRA
- **Purpose:** formalize “Database / Property / Feature” triads (as shown in fullerene schema imagery) into indexable entity models.

## Where these plug in

- **INTER:** captures (screenshots, Photos grids, email exports)
- **INTRA:** PassiveSieveParser + folding_protocol → projections + skill patches
- **INNER:** signed automation contracts + append-only ShiftEvents

## Generated in this pass
- `folding_protocol_v4.md`
- `image_precipitate_index_v4.json`
- `skills_mdpp_v4.md` (this file)


---

## v5 Delta — Materials/Photonics + Automation Ethics + Gmail Folding

### Skill: dbpf_materials_informatics_map
- **Tier:** INTRA
- **Purpose:** turn *materials-science artifacts* into a **DBPF map**: `Database ↔ Property ↔ Feature ↔ Application`.
- **Inputs:** images/videos referencing datasets (e.g., “C20–C60 … 5770 structures”), properties (“12 fundamental properties”), features (“4 topological + 7 geometric measures”), application maps (drug delivery / photovoltaics).
- **Outputs:** `dbpf_map.json` (nodes+edges) + `dbpf_map.md` (human-readable summary) + cross-links into `skills.md++`.
- **Steps:**
  1. Identify the *database* (what corpus, how big, what identifiers).
  2. Enumerate *properties* (targets, units, DFT/experiment, uncertainty).
  3. Enumerate *features* (graph/topological/geometric descriptors).
  4. Enumerate *applications* (downstream use-cases + constraints).
  5. Emit edges: `DB→Property`, `Property←Feature`, `Feature→Application`, `DB→Application`.
- **Validation:** every node has at least one edge; every property has provenance (DFT vs exp); every application has a “served-by” feature set.

### Skill: fullerene_asset_harvester
- **Tier:** INTRA
- **Purpose:** index fullerene/buckyball assets into the precipitate store and surface *reusable* diagrams.
- **Inputs:** image grids, PDFs/screenshots, lab apparatus diagrams, C60@X endohedral variants.
- **Outputs:** `image_precipitate_index.json` tags: `fullerene`, `lab_apparatus`, `symmetry_levels`, `endohedral`.
- **Validation:** hashed assets (sha256-16) + dedupe; at least one caption line per asset.

### Skill: photonic_matrix_multiplier_spec
- **Tier:** INTRA
- **Purpose:** encode the optical-compute pipeline for matrix multiply: `phase encode → FT → Hadamard product → FT → output`.
- **Inputs:** optics diagrams (SLM/ASLM/PSLM, PBS, lenses L1/L2, mirrors, detectors).
- **Outputs:** `photonic_mm_spec.md` + `photonic_mm_pipeline.yaml` (stages, I/O, latency budget).
- **Steps:**
  1. Represent `A` as *phase mask* on SLM; represent `B` as amplitude/phase on second SLM.
  2. Column Fourier transform stage.
  3. Elementwise multiply (Hadamard) stage in optical domain.
  4. Row Fourier transform stage.
  5. Detector readout + calibration loop.
- **Validation:** explicit “calibration” loop (flat-field, drift correction) exists; stage ordering is unambiguous.

### Skill: sabbath_mode_automation_gate
- **Tier:** INNER
- **Purpose:** define a policy gate for “preconfigured automation” vs “active intervention” (inspired by the *vending machine* automation debate screenshot).
- **Inputs:** policy statement; schedule window; external-action classes (billing, notifications, sales, irreversible writes).
- **Outputs:** `policy/sabbath_mode.yaml` (or `policy/automation_sabbath_gate.yaml`) with allow/deny rules + exceptions.
- **Rule shape:**
  - **Allowed:** automation *configured beforehand* that does not require new human intervention during the window.
  - **Denied:** actions that create new irreversible commitments (charges, contractual changes) unless explicitly whitelisted.
  - **Always:** log intent + outcome as `ShiftEvent` (append-only), and expose an *override review* after the window.
- **Validation:** every denied action has an alternate “queue-for-review” path.

### Skill: gmail_folding_query_patterns
- **Tier:** INTER → INTRA bridge
- **Purpose:** capture “me→me folding” email threads (often no subject) into an ingest queue without noise from vendor mail.
- **Inputs:** Gmail query patterns (e.g., `from:me to:me has:attachment -category:promotions -category:updates`), `.eml` exports, attachment blobs.
- **Outputs:** `gmail_ingest_index.json` updates + attachment hashes stored under `archives/`.
- **Validation:** vendor/alerts excluded; “no subject” threads preserved; attachments deduped by hash.

### Skill: heymico_voice_brand_capture
- **Tier:** INTRA
- **Purpose:** extract “Heymico / voice-of-timmyu” phrases and turn them into HUD copy + voice prompts.
- **Inputs:** short UI videos (e.g., “Heymico … We are all doinbetter together”).
- **Outputs:** `hud_copy.yaml` entries + `voice_prompt_pack.json` (phrases, tone tags, locales).
- **Validation:** phrases are traceable to a source frame hash.

### Skill: sacred_geometry_asset_classifier
- **Tier:** INTRA
- **Purpose:** detect and label “geometry cores” (e.g., “64 Star Tetrahedron — The Fabric of Our Reality”) and route to `sigils/` vs `math/` vs `ui/`.
- **Inputs:** images/videos with geometric titles and icons.
- **Outputs:** tags + a `sigil_manifest.json` mapping asset → intended UI use (loading screen, boot glyph, lesson card).
- **Validation:** every sigil has a declared *use* (ornament vs instructional vs operational cue).
---

# v6 Additions (2026-04-16T17:00:25.593332Z)

## 📥 Gmail Ingest (Connector + EML archive workflow)

**Objective:** Index *your* sent/received conceptual threads (esp. **me→me**, no-subject threads) including body + attachments; ignore vendor/warning noise.

### Inputs
- Live Gmail connector search (queries like: `folding`, `Mobii`, `Buddy`, `CRED`, `TOFAR`, `MCP`, `n8n`)
- Offline exports: `.eml` or `.mbox` dropped into the ingest arc

### Processing rules
- Prefer **self-to-self**: From contains `dglassesguy`/`daviddaniel` AND To contains same.
- Treat “Delivery Status Notification / Failure” as **noise**.
- If subject missing: synthesize `NO_SUBJECT::<date>::<top_keywords>`.

### Outputs
- Human scan index: `gmail_ingest_index.md`
- Machine ingest index: `gmail_ingest_index.json`
- Attachments become INTER blobs → hashed → ShiftEvents

## 📦 Desktop Zip Ingest (Specs → Skills)

**Objective:** Unpack spec packs (`DesktopBuddyTextSpecs.zip`, `DownloadsAggBuddy.zip`, `buddy_av_lensboard.zip`) and convert them into service-by-service Skills.

### Processing rules
- Unzip to deterministic folder
- Hash every file
- Promote “how to build” text into Skills entries; keep code as references, not copied into Skills unless it’s a template.

## 🖼️ Visual Folding (Image boards → primitives)

**Objective:** Convert your “folding / fullerene / photonics / HUD” image boards into:
1) named **glyph primitives**, 2) schema stubs, 3) build checklists.

### Example primitives
- `FullereneCage`, `EndohedralGuest`, `BuckyBallLattice`, `PhotonicRouter`, `LensboardHUD`, `TriadicFusion`, `RingGate`, `7_4_BreathSync`.
