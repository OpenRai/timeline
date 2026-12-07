# Nano Node Releases — Key Versions
**Date**: September 14, 2026
**Source**: [nanocurrency/nano-node GitHub](https://github.com/nanocurrency/nano-node/releases)

---

### [V28.2]
- **Date**: Sep 15, 2025
- **Type**: Major release
- **Key Changes**: Bounded Block Backlog (max 100K unconfirmed tx), Traffic Shaping, RocksDB V9.7.2, Vote Generation overhaul (resource-efficient, reduced CPU), Vote Filter (dedup/relevancy), Vote Rebroadcasting overhaul (smarter tracking), Ledger Consistency checks (`--skip_consistency_check` flag), Legacy bootstrapper completely removed, Ascending bootstrap with bulk frontier scanning (1,000 accounts simultaneously)
- **Significance**: Most comprehensive node release to date

### [V28.1]
- **Date**: Jun 5, 2025
- **Type**: Minor/follow-up
- **Key Changes**: Election sideband fixes, fork rebroadcast changes, TCP logging

### [V28.0]
- **Date**: Aug 2025
- **Type**: Major release
- **Key Changes**: Bounded Block Backlog (BBB), Traffic Shaping, RocksDB overhaul

### [V25.1]
- **Date**: Jun 2, 2023
- **Type**: Minor update

### [V25.0]
- **Date**: May 24, 2023
- **Type**: Major update

### [V24.0]
- **Date**: Jan 19, 2023
- **Type**: Major update

### [V23.3]
- **Date**: Jun 10, 2022
- **Type**: Minor update

### [V23.1]
- **Date**: May 19, 2022
- **Type**: Minor update

---

### [Active Development (2026)]
- **Lead developer**: Piotr Wójcik (@pwojcikdev)
- **Recent work**: RPC server class rename, rep weights batch reading, test fixes
- **AI-assisted**: Claude Fable 5.1, Claude Opus 5
- **Status**: Active, ongoing commits Sept 2026

---

### [RsNano (Rust Port)]
- **Maintainer**: Gustav Schauwecker (@gschauwecker)
- **Website**: rsnano.com
- **Purpose**: Rust implementation of Nano node (separate from C++ codebase)
- **Status**: Active community project
- **Cross-reference**: See `key_organizations.md` → [RsNano] and `key_persons.md` → [Gustav Schauwecker]
