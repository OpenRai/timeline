# Research Directory

## Responsibility
Core research documents in archetype format that serve as the primary data source for the timeline parser (`build.js`). Contains 11 markdown files covering the complete Nano history from 2014–2026, entity profiles, and source cataloguing.

## Design
All research documents follow the archetype specification defined in `_archetypes.md`:
- `## Era: Name (YYYY–YYYY)` — Timeline period headers grouping events
- `### [YYYY-MM-DD] Event Title` — Dated events with `**What**`, `**Who**`, `**Source**` fields
- `## [Entity Name]` — Entity profiles with `**Type**`, `**Status**`, `**Key People**`
- `## Related: EntityA ↔ EntityB` — Cross-reference notes

The parser (`build.js`) reads these files and extracts structured data: eras, events, entities, and cross-references.

## Key Documents
| File | Content | Lines |
|------|---------|-------|
| `main_timeline.md` | Master chronological timeline (112 events across 7 eras) | ~763 |
| `key_persons.md` | 222 entity profiles including persons | ~533 |
| `key_organizations.md` | Organizations, exchanges, platforms | ~559 |
| `desktop_wallets_history.md` | 10 desktop wallets, architecture patterns, NaultCore lessons | ~264 |
| `ecosystem_ventures.md` | Wallets, exchanges, services, legal events | ~205 |
| `platforms_and_sources.md` | Subnano, XNOPay, NanoGPT, blog posts, Medium, Reddit | ~192 |
| `nano_node_releases.md` | Node versions V23-V28 | ~58 |
| `trustable_rep.md` | Trustable REP investigation | ~60 |
| `_archetypes.md` | Archetype specification for the parser | ~122 |
| `research_summary.md` | Status, remaining work, source channel tracking | ~62 |
| `sources_found.md` | 80+ sources catalogued with URLs | ~128 |

## Data Flow
1. Raw source data collected in `sources/` and via web research
2. Compiled into archetype-format markdown in this directory
3. `build.js` parses all `.md` files (excluding `_archetypes.md`)
4. Extracts eras, events, entities, cross-references
5. Output feeds into generated timeline HTML/CSS/JS

## Integration
- Consumed by: `build.js` (parser)
- Output: `timeline.html`, `timeline.css`, `timeline.js`
- All research files must conform to `_archetypes.md` specification
