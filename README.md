# Nano Historical Timeline Research Project

A community-driven effort to document the history of Nano (XNO) cryptocurrency — the ventures, wallets, exchanges, services, and events that have shaped the ecosystem since 2014.

## Live Timeline

Open `timeline.html` in a browser to view the interactive HTML timeline (built with `node build.js`).

```bash
node build.js          # Rebuild timeline.html, timeline.css, timeline.js
open timeline.html     # View in browser
```

## Directory Structure

- `research/` — Compiled research documents in archetype format
- `sources/` — Raw source articles, blog posts, and references
- `notes/` — Working notes and cross-references
- `timeline.html` — Interactive HTML timeline (generated)
- `timeline.css` — Timeline stylesheet (generated)
- `timeline.js` — Timeline visualization script (generated)
- `build.js` — Parser that reads `research/*.md` and generates the timeline

## Markdown Archetype Format

All `research/*.md` files use four archetypes defined in `research/_archetypes.md`:
- `## Era: Name (YYYY–YYYY)` — Timeline period header
- `### [YYYY-MM-DD] Event Title` — Dated historical event
- `## [Entity Name]` — Entity profile (wallet, exchange, person, etc.)
- `## Related: EntityA ↔ EntityB` — Cross-reference note

## Key Sources Identified (Initial Sweep)

### Major Events
- **BitGrail Hack** (Feb 2018) — 17M NANO lost, ~$170M. Extensive legal proceedings through 2026.
- **NanoWallet.io shutdown** (Aug 2020) — First major wallet to retire
- **Nano Wallet Company apps shutdown** (Feb 2020)
- **DoS/Spam attacks** (Mar 2021, Apr-May 2022) — Network disruption
- **XNO ticker change** (Nov 2021) — ISO compliance
- **Nano Foundation volunteer transition** (2023)
- **OKX delisting** (Jun 2025)
- **Nanex exchange shutdown** (Apr 2025)

### Desktop Wallet History
- See `research/desktop_wallets_history.md` — comprehensive reference covering 10 desktop wallets. Includes architecture patterns, key developers, failure analysis, and lessons for NaultCore.

### Notable Active Projects (2026)
- **Strawberry Labs / XNOPay** — Full payment ecosystem (POS, Faucet, Ramp, PoW API)
- **BerryPay CLI** — Nano wallet for AI agents
- **nanopay** — JS/TS toolkit by Chirag Asarpota
- **NanoGPT** — AI access platform by Milan de Reede
- **dagchat** — Rust desktop wallet with E2E encrypted messaging
- **Subnano** — Pay-per-article microblogging platform
- **ӾChat** — Censorship-free X/Twitter clone on Nano

## How to Contribute

1. Add dateable sources to `sources/`
2. Update `research/` documents with findings (using archetype format)
3. Cross-reference dates across multiple sources
4. Rebuild with `node build.js`

## Statistics

- **112 timeline events** spanning 2014–2026
- **222 entity profiles** (wallets, exchanges, protocols, services, persons)
- **11 research documents** in archetype format
- **4 eras** covering the full history

## Eras

| Era | Period | Key Themes |
|-----|--------|------------|
| Origins | 2014–2015 | RaiBlocks founding, block lattice design, faucet launch |
| Faucet & Growth | 2015–2017 | CAPTCHA distribution, community building, BitGrail founding |
| Rebrand & Crisis | 2018 | Rebrand to Nano, BitGrail hack, legal battles |
| Recovery | 2019–2020 | Exchange listings, wallet ecosystem growth, NanoWallet shutdown |
| Maturation | 2021–2022 | DoS attacks, V22/V23 updates, ecosystem expansion |
| Community Era | 2023–2025 | Volunteer foundation, enterprise adoption, ticker change |
| New Frontiers | 2025–2026 | AI agents, x402 protocol, exchange delistings/new listings |
