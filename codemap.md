# Repository Atlas: Nano Historical Timeline

## Project Responsibility
A community-driven research project documenting Nano (XNO) cryptocurrency history through a chronological timeline. The project compiles raw source materials into structured archetype-format research documents, then generates an interactive HTML timeline visualization via a Node.js parser.

## System Entry Points
- `build.js` — Node.js parser that reads `research/*.md` files and generates `timeline.html`, `timeline.css`, `timeline.js`
- `timeline.html` — Generated interactive HTML timeline (inline data, filterable by category)
- `timeline.css` — Generated dark-theme stylesheet with CSS variables and responsive design
- `timeline.js` — Generated interactive visualization module (Timeline class with render/filter/show/close methods)
- `README.md` — Project overview and contribution guide

## Data Flow
1. Raw sources collected in `sources/` (Medium articles, Reddit RSS)
2. Source data compiled into archetype-format research documents in `research/`
3. `build.js` parses all `research/*.md` files extracting eras, events, entities, cross-references
4. Events sorted chronologically, reversed (most recent on top)
5. Generated `timeline.html` bundles all data inline via `DATA` global variable
6. `timeline.js` consumes `DATA.events` to render interactive timeline with category filtering
7. Source field parsed as array — multiple sources render as clickable links in detail panel

## Validation Status
All 119 events cross-referenced against live sources as of Sept 2026. Key corrections applied:
- Mainnet launch: Oct 4, 2015 (was Oct 24) — confirmed via Wikipedia + Kraken blog
- Faucet close: Oct 20, 2017 (was Oct 15) — confirmed via Wikipedia + Kraken blog
- Arua outreach: Jun 23, 2023 (was Apr 2023) — confirmed via Coindar
- V28.2 release: Sep 15, 2025 (was Sep 14) — confirmed via GitHub + Coindar
- `nanopay` npm has TWO packages (Chirag vs besoeasy)

### 2026 Exchange Shutdown Wave
CoinEx (Sep 15, 2026), AscendEX (Jul 1), BitMEX (Sep 23), BitMart (Jan 2027) all ceased operations. CoinEx listed XNO (XNO/USDT, XNO/BTC); all XNO trading ends Sep 29, 2026 with full shutdown Dec 22, 2026.

## Directory Map (Aggregated)

## Directory Map (Aggregated)
| Directory | Responsibility Summary | Detailed Map |
|-----------|------------------------|--------------|
| `research/` | Archetype-format research documents: master timeline, entity profiles, ecosystem ventures, source catalog | [View Map](research/codemap.md) |
| `sources/` | Raw source articles and reference data organized by platform | [View Map](sources/codemap.md) |
| `sources/medium/` | 17 Medium.com articles about BrainBlocks, NanoWallet.io, Nano Wallet Company | [View Map](sources/medium/codemap.md) |
| `sources/reddit/` | Reddit r/nanocurrency RSS dataset with 25+ recent posts | [View Map](sources/reddit/codemap.md) |
| `notes/` | Working notes and cross-references (currently empty) | [View Map](notes/codemap.md) |
