# Möbii³us Intake Batch Placement — 2026-09-03 v0.1

## Scope

This pass inspected the uploaded batch by direct sandbox access where possible and by surfaced file-search snippets where direct raw bytes were not mounted.

## Direct sandbox status

| Source | Status | Class |
|---|---:|---|
| `AudioPicturENbuddy.zip` | read | `multimodal_audio_picture_archive` |
| `mobiius_concept_registry_v0_1.jsonl` | read | `concept_registry_dedupe` |
| `mobiius_logging.py` | read | `logging_runtime` |
| `mobiius_conceptual_dedupe_v0_1.md` | read | `concept_registry_dedupe` |
| `HOIST_BUILD_SUMMARY.txt` | not mounted in sandbox; file-search/reference only | `surface_aggregator_dashboard` |
| `worktooflowsagentskillsetinit.txt` | not mounted in sandbox; file-search/reference only | `cross_thread_skillset_index` |
| `candy_nuts_no_ifs.txt` | not mounted in sandbox; file-search/reference only | `branchless_continuous_math_prototype` |
| `RELATIONAL_SCORING_SCHEMA_v0_2.json` | read | `relational_scoring_contract` |
| `TOFARKLE_CORE_COHERENCE_ACTUALS_2026-08-31(1).zip` | read | `core_coherence_actuals_bundle` |
| `mobiius_core_v0_6_checked_scaffold.tgz` | not mounted in sandbox; file-search/reference only | `core_scaffold` |

## Archive summary

### `AudioPicturENbuddy.zip`

- Members: **390**
- Uncompressed bytes: **56,643,918**
- Top extensions: `.md`=134, `.py`=41, `.html`=36, `.txt`=35, `.json`=29, `.zip`=19, `.ts`=15, `.dict`=12, `.jsx`=9, `.tsx`=8
- Top dirs: `Audiobooks`=390

### `TOFARKLE_CORE_COHERENCE_ACTUALS_2026-08-31(1).zip`

- Members: **82**
- Uncompressed bytes: **27,219,220**
- Top extensions: `.png`=19, `.md`=18, `.py`=16, `.json`=14, `.yaml`=5, `.jpg`=3, `.jsx`=2, `.tsx`=1, `.txt`=1, `.csv`=1
- Top dirs: `code`=36, `metadata_sources`=24, `framework_distilled`=5, `contracts`=3, `directives`=3, `fold`=3, `.`=2, `desktops`=2, `registry`=2, `reports`=2

## Core result

The batch resolves into **ten source placements**, not ten competing systems.

```text
SOURCE / archive stomach
  AudioPicturENbuddy.zip
  worktooflowsagentskillsetinit.txt

SIEVE / dedupe and scoring
  mobiius_concept_registry_v0_1.jsonl
  mobiius_conceptual_dedupe_v0_1.md
  RELATIONAL_SCORING_SCHEMA_v0_2.json

EVENT / receipt and observability
  mobiius_logging.py

SURFACE / projection
  HOIST_BUILD_SUMMARY.txt

LAB / branchless scoring prototype
  candy_nuts_no_ifs.txt

CORE / actuals and scaffold
  TOFARKLE_CORE_COHERENCE_ACTUALS_2026-08-31(1).zip
  mobiius_core_v0_6_checked_scaffold.tgz
```

## Placement law

```text
carrier ≠ concept ≠ implementation ≠ evidence
```

The concept registry and conceptual dedupe file are promoted as the sorting law for this pass. The relational scoring schema is promoted as the salience/routing contract, not as an evidence-confidence calculator.

## What to instantiate next

1. Place `RELATIONAL_SCORING_SCHEMA_v0_2.json` under `schemas/relational_scoring.schema.json`.
2. Place `mobiius_concept_registry_v0_1.jsonl` under `registry/concepts.jsonl`.
3. Place `mobiius_logging.py` under `runtime/logging_system.py`, but dependency-check `structlog` and `python-json-logger` before marking it runnable.
4. Expand `TOFARKLE_CORE_COHERENCE_ACTUALS_2026-08-31(1).zip` into a guarded `actuals/2026-08-31/` lane.
5. Expand `AudioPicturENbuddy.zip` into a `source_carriers/audio_picture/` lane and process members through SourceCards instead of copying everything into core.
6. Treat `HOIST_BUILD_SUMMARY.txt` as a HUD projection surface. Do not let UI labels like “active” or “live” prove runtime execution.
7. Treat `candy_nuts_no_ifs.txt` as a branchless-math lab primitive. It can guide scoring/fusion, not I/O control-flow removal.

## Files generated

- `upload_manifest.json`
- `archive_stats.json`
- `archive_member_inventory.csv`
- `archive_duplicate_candidates.json`
- `concept_placements.json`
- `mobiius_concept_registry_augmented_sourcecards_v0_1.jsonl`
