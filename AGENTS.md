# Nano Timeline — Agent Instructions

## Project
Research project documenting Nano (XNO) cryptocurrency history. Chronological timeline built from archetype-format markdown research documents.

## Build
```bash
node build.js    # Parses research/*.md → timeline.html, timeline.css, timeline.js
```
Only command needed. Output: 3 generated files with all research data bundled inline.

## Research Format (critical)
All `research/*.md` files MUST follow the archetype format in `research/_archetypes.md`. Wrong format = broken parser.

Four archetypes:
- `## Era: Name (YYYY–YYYY)` — timeline period header
- `### [YYYY-MM-DD] Event Title` — dated event with `- **What**:`, `- **Who**:`, `- **Source**:`
- `## [Entity Name]` — entity profile with `**Type**`, `**Status**`
- `## Related: EntityA ↔ EntityB` — cross-reference note

`build.js` skips `_archetypes.md` when reading.

## Data Flow
`sources/` (raw) → `research/` (archetype markdown) → `build.js` → `timeline.html`/`.css`/`.js` (generated)

Do not edit generated files directly — edit research markdown, then rebuild.

## Known Access Issues
- Reddit API (direct JSON + Pushshift): **blocked (403/429)**. Only RSS/XML feeds via webfetch work.
- Medium.com direct webfetch: **403**. Content was recovered via search engine snippets.
- nano.org blog: only pages 1-2 fetched so far.

## Key People
- Colin LeMahieu — Founder, Nano Foundation
- George Coxon — Director, Nano Foundation (community)
- Chirag Asarpota — XNOPay, BerryPay CLI, nanopay toolkit
- Milan de Reede — NanoGPT

## Instruction Files
- `codemap.md` — Repository atlas with directory map and data flow
- Per-directory `codemap.md` in `research/`, `sources/`, `notes/`

## Validation Notes (Sept 2026)
All 123 events cross-referenced against live sources. Key corrections applied:
- Mainnet launch: **Oct 4, 2015** (NOT Oct 24) — confirmed via Wikipedia + Kraken blog
- Faucet close: **Oct 20, 2017** (NOT Oct 15) — confirmed via Wikipedia + Kraken blog
- Arua outreach: **Jun 23, 2023** (NOT Apr 2023) — confirmed via Coindar
- V28.2 release: **Sep 15, 2025** (NOT Sep 14) — confirmed via GitHub + Coindar
- `nanopay` npm has TWO packages: Chirag's (v0.2.0, Sep 2026) vs old `besoeasy` (v4.0.5, 2021)

### 2026 Exchange Shutdown Wave
CoinEx (Sep 15, 2026), AscendEX (Jul 1), BitMEX (Sep 23), BitMart (Jan 31, 2027) all ceased operations. CoinEx listed XNO (XNO/USDT, XNO/BTC); all XNO trading ends Sep 29, 2026 with full shutdown Dec 22, 2026.

### Build Fix Notes
- `genJS()` in build.js generates timeline.js inline in HTML (no external script tag). This avoids browser caching issues with external scripts.
- JavaScript must use `var` (not `const`/`let`), `function` methods (not arrow functions), and avoid template literal backticks inside the template string.
- `genJSInline()` returns the JS as a string, embedded via `${genJSInline()}` in `genHTML()`.
- `genJS()` delegates to `genJSInline()` for the standalone timeline.js file.
- CSS for year-month layout (`.year-divider`, `.year-pill`, `.year-months`, `.month-col`, `.month-label`) must be in genCSS().

## Parser: Multiple Sources
`build.js` now parses `- **Source**:` as an array (comma/newline split). Events with multiple sources render as clickable links in the detail panel.
