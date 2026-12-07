# Desktop Nano Wallets — Complete History
**Date**: September 14, 2026  
**Purpose**: Reference for NaultCore developers — who built a desktop Nano wallet, what it looked like, and why/when it failed or shut down.  

---

### [NanoVault (cronoh)]
- **Type**: Desktop (Electron) + Web wallet
- **Creator**: cronoh (@cronoh)
- **Language**: Angular/TypeScript
- **Architecture**: 3-component: NanoVault (UI+signing), NanoVault-Server (HTTP proxy), NanoVault-WS (WebSocket)
- **Desktop**: Electron app, Windows/Mac/Linux
- **Features**: Ledger HW support, multi-account, representative management, address book import/export via QR, mnemonic seed support, state blocks, node auto-update
- **Website**: nanovault.io
- **Status**: **Stalled → forked into Nault (Jun 2020)**
- **Repository**: `cronoh/nanovault` — Last significant activity ~2019
- **Why it died**: Single-developer stall. No maintainer announced departure. Community had to self-organize a fork.
- **Quote**: "The original goal was to be open-sourced and community-driven. Unfortunately progress stalled past a year, with unsolved issues growing and features broken. No official standpoint announced by the original developer." — Joohansson, Nault founding post (Sep 2020)

### [Nano Wallet Company Desktop (NWC)]
- **Type**: Desktop (Electron/Ember) + Web
- **Creator**: Nano Wallet Company LLC (Troy + team)
- **Language**: Ember.js + Electron
- **Released**: v1.0.0 — **Jul 23, 2018**
- **Features**: Code-signed releases, auto-updates for Windows/macOS, 90MB packages with bundled node executables, 44 vetted representatives in mobile version, multi-platform (Mac/Windows/Linux)
- **Downloads**: ~181 DMG, 421 Windows Setup, 54 deb, 35 Mac zip per release
- **Repository**: `nano-wallet-company/nano-wallet-desktop` — **ARCHIVED** (34 stars, 22 forks)
- **Status**: **Decommissioned Feb 10, 2020**
- **Why it died**: Company-wide shutdown. All NWC apps decommissioned simultaneously. Team moved on. No community continuation.

### [BrainBlocks Wallet (PWA)]
- **Type**: Web PWA (browser-based, desktop-class)
- **Creator**: Daniel Brain (@bluepnume), Ty Schenk (@schenkty), Angus Russell (@gusruss89)
- **Features**: Payment gateway integration, 1,500+ merchants, currency conversion, GPU-based processing
- **Website**: brainblocks.io (redirects now)
- **Repository**: `brainblocks/brainblocks` (98 stars, 14 repos)
- **Status**: **Open-sourced Feb 2021, then abandoned**
- **Why it died**: Business didn't work out. Open-sourced everything. Team moved on. Desktop-class experience was PWA, not native Electron.

### [Nault]
- **Created**: **Jun 24, 2020**
- **Creators**: Json (Joohansson) (@Joohansson) + BitDesert (@BitDesert)
- **Type**: Desktop (Electron) + Web (nault.cc) + PWA
- **Language**: Angular 13, CSS/TypeScript/JavaScript
- **Stars**: **282 stars, 87 forks, 30 contributors**
- **Releases**: 55 releases. Latest: **v1.18.2 (Aug 19, 2023)**
- **Last push**: Oct 12, 2025 (GitHub actions)
- **Desktop**: Windows/Mac/Linux. Arch Linux AUR available
- **Features**: Ledger Nano S/X, multi-sig, remote signing, multi-account, representative management, merchant mode, nano URI support, CSV export, decentralized aliases, work validation
- **Sub-repos**: `Nault/nanocurrency-js`, `Nault/Banault` (Banano), `Nault/Benault` (beta), `Nault/docs`
- **Discord**: TNC Discord (`discord.nanocenter.org`)
- **Docs**: docs.nault.cc
- **Deployment**: Web hosted on Vercel (auto-built on every commit). Docker available. Self-hostable.
- **Status**: **Stalled since ~Aug 2023** (last release). Last push Oct 2025 (likely automated).
- **Award**: Won July 2020 Nano Community Project Award
- **Key developers**: Joohansson, keerifox (@keerifox), BitDesert, cronoh (original), geommr, whale_machine
- **Why it stalled**: 3 core devs maintained it through Angular upgrades, node compatibility fixes (V25.0+), and Ledger library overhauls. After v1.18.2 (Aug 2023), progress stopped. No official announcement. Possibly burnout or life changes.
- **NaultCore relevance**: **Direct predecessor.** Angular+Electron architecture, server-less RPC model, Vercel web hosting — all inherited from Nault.

### [NyanoWallet]
- **Creator**: nano-nyano community
- **Type**: Desktop (Electron) + Web
- **Website**: nyanowallet.com
- **Base**: Fork of NanoVault (like Nault, but independent fork)
- **Desktop**: Windows/Mac/Linux
- **Features**: Ledger HW support, nano_ prefix support, NanoCrawler/MyNanoNinja mirrors
- **Repository**: `nano-nyano/Nyault`
- **Status**: Unclear development activity
- **Key difference from Nault**: Different organization/team, different website. Parallel community effort.

### [dagchat]
- **Creator**: derfarctor (@derfarctor)
- **Type**: Desktop wallet (Rust)
- **Stars**: 31
- **Features**: **E2E encrypted on-chain messaging** using dagchat protocol (ECIES over Ed25519). Unlimited wallets/accounts for Nano + Banano. Address book with short names. Message history. Reply button. Bulk receive.
- **Latest release**: v1.3.0
- **Status**: **Active development** — the only currently active desktop wallet in the Nano ecosystem
- **Architecture**: Rust-based. Local message encryption using ECIES. Messages stored on device. On-chain delivery via Nano/Banano transaction memos.
- **Security note**: "No guarantees when it comes to cryptographic security. Repository has not undergone professional audit."
- **Key distinction**: Only wallet treating messaging as a first-class feature.

### [goNano GUI]
- **Creator**: hectorchu (@hectorchu)
- **Type**: Desktop GUI (Go)
- **Features**: Ledger HW support, unlimited wallets, unlimited accounts
- **Desktop**: Linux/Mac/Windows precompiled binaries
- **Repository**: `hectorchu/gonano-gui`
- **Status**: Unclear/dormant
- **Architecture**: Go backend with GUI frontend

### [Arctic Wallet]
- **Type**: Desktop + Mobile (multi-coin)
- **Nano features**: Desktop app, mobile app, modern clean GUI
- **Limitations**: Cannot change representative. **Not open-source.**
- **Status**: Available but excluded from open-source ecosystem
- **Note**: Mentioned on Nano Hub but dismissed by community for lacking rep change and being closed-source

### [Natrium]
- **Creator**: appditto (@bbedward)
- **Type**: **Mobile only** (Flutter) — NOT desktop
- **Stars**: 914
- **Language**: Dart/Flutter
- **Features**: Natricons, contact management, private key sweeping, account icons, Natrium node management
- **Status**: Active. Major mobile wallet.
- **Desktop status**: No desktop Electron build. Web via hub.nano.org only.

### [Nautilus]
- **Creator**: fosse (@fossephate)
- **Type**: **Mobile only** (Flutter) — NOT desktop
- **Stars**: 13
- **Base**: Fork of Natrium
- **Features**: Payment requests, E2EE memos, username support, integrated onramps (Onramper, Nanswap), nanopay/nanoauth URI support
- **Status**: Active but mobile-only

---

### [Failure Patterns — Summary]

### [Single-Developer Stall]
- **Examples**: NanoVault (cronoh), goNano GUI
- **Pattern**: One person maintains it, they stall, no fallback exists

### [Company Shutdown]
- **Examples**: Nano Wallet Company Desktop (Troy's team), BrainBlocks
- **Pattern**: Corporate entity folds, all products die simultaneously

### [Community Burnout]
- **Examples**: Nault (Joohansson/BitDesert/keerifox)
- **Pattern**: 3 core contributors, all stopped. No announcement. Project stalled.

### [Mobile-First Strategy]
- **Examples**: Natrium, Nautilus
- **Pattern**: Chose mobile over desktop. Desktop experience not prioritized.

### [Abandoned Fork]
- **Examples**: NyanoWallet
- **Pattern**: Parallel community effort, unclear development status

### [Closed-Source Exclusion]
- **Examples**: Arctic Wallet
- **Pattern**: Closed-source, dismissed by community despite having Nano support

---

### [Architecture Patterns]

### [Electron + Angular (dominant)]
- **Wallets**: NanoVault → Nault → NyanoWallet
- **Stack**: Angular 13+, CSS/TypeScript/JavaScript, Electron
- **Deployment**: Vercel/Netlify for web, Electron for desktop
- **PWA capability**: For mobile web experience

### [Rust]
- **Wallet**: dagchat
- **Approach**: Rust backend, native GUI, message-first wallet design

### [Go]
- **Wallet**: goNano GUI
- **Approach**: Go backend with native GUI, lightweight alternative to Electron

### [Ember + Electron]
- **Wallet**: Nano Wallet Company Desktop
- **Approach**: Corporate packaging, code signing, auto-update infrastructure

---

### [Key Lessons for NaultCore]

### [The server-less RPC model works]
- Nault pioneered connecting to any public RPC without dedicated backend infrastructure. This is why it survived longer than NanoVault.

### [Vercel/Cloudflare Pages hosting is essential]
- Nault's auto-deploy on every commit made it more reliable than NanoVault's private server. Self-hosting should be first-class.

### [Ledger library maintenance is a full-time job]
- Nault spent significant effort overhauling Ledger JS libraries. Ongoing maintenance debt.

### [Angular upgrades are a time sink]
- Nault did Angular 13 upgrade, node V25.0+ compatibility fixes, infinite load fixes. Each major Nano node version broke things.

### [3 developers is the breaking point]
- Nault had exactly 3 core contributors. When they stopped, the project stopped. No fallback.

### [Desktop-only is a hard sell]
- Natrium/Nautilus chose mobile. Nault offered web+desktop+PWA but the mobile web experience IS the app.

### [Open-source ≠ sustainable]
- Every desktop wallet except dagchat is open-source. Only dagchat shows sustained activity.

### [The gap NaultCore should fill]
- No current desktop wallet has: (a) active maintenance, (b) modern UI/UX, (c) both desktop and mobile parity, (d) a sustainable developer model. NaultCore has a real opportunity here.

---

### [Repository Map]

### [NanoVault]
- **GitHub**: `cronoh/nanovault`
- **Language**: Angular/TS
- **Status**: Archived/stalled (~2019)

### [NWC Desktop]
- **GitHub**: `nano-wallet-company/nano-wallet-desktop`
- **Language**: Ember/Electron
- **Status**: **ARCHIVED**

### [BrainBlocks]
- **GitHub**: `brainblocks/brainblocks`
- **Language**: Various
- **Status**: Stopped (2021)

### [Nault]
- **GitHub**: `Nault/Nault`
- **Language**: Angular/TS/Electron
- **Status**: Stalled (last rel. Aug 2023)

### [NyanoWallet]
- **GitHub**: `nano-nyano/Nyault`
- **Language**: Angular/TS/Electron
- **Status**: Unclear

### [dagchat]
- **GitHub**: `derfarctor/dagchat`
- **Language**: **Rust**
- **Status**: Active

### [goNano GUI]
- **GitHub**: `hectorchu/gonano-gui`
- **Language**: Go
- **Status**: Unclear

### [Natrium]
- **GitHub**: `appditto/natrium_wallet_flutter`
- **Language**: **Dart/Flutter**
- **Status**: Mobile only, active

### [Nautilus]
- **GitHub**: `perishllc/nautilus`
- **Language**: Dart/Flutter
- **Status**: Mobile only, stale

### [NanoWallet.io]
- **Status**: Shut down 2020

### [NWC Mobile]
- **Language**: React Native
- **Status**: Shut down Feb 2020

---

### [Sources]
- [Nault GitHub](https://github.com/Nault/Nault)
- [Nault Medium announcement](https://nanojson.medium.com/the-re-birth-of-nanovault-nault-977fc725517d)
- [Nano Community Project Award (Jul 2020)](https://medium.com/the-nano-center/july-nano-community-project-award-189c693c270d)
- [NanoVault GitHub](https://github.com/cronoh/nanovault)
- [NWC Desktop GitHub](https://github.com/nano-wallet-company/nano-wallet-desktop)
- [dagchat GitHub](https://github.com/derfarctor/dagchat)
- [NyanoWallet GitHub](https://github.com/nano-nyano/Nyault)
- [Nano Hub wallets page](https://hub.nano.org/wallets)
- [Zenitria wallet comparison](https://zenitria.com/en/blog/which-nano-wallet-should-i-use)
- [Nault documentation](https://docs.nault.cc/about.html)
- [Nault GitHub releases](https://github.com/Nault/Nault/releases)
- [NWC Desktop v1.0.0 release](https://github.com/nano-wallet-company/nano-wallet-desktop/releases/tag/v1.0.0)
- [Bitget Wallet Nano guide](https://web3.bitget.com/crypto-news/nano-wallet-hardware-and-asset-solutions)
