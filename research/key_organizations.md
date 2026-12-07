# Key Organizations in the Nano Ecosystem
**Date**: September 17, 2026
**Purpose**: Reference document cataloguing all identifiable organizations, companies, and entities that have operated within the Nano ecosystem. Parallel to `key_persons.md` and `main_timeline.md`.

---

## 1. Protocol & Development

### Nano Foundation (nano.org)
- **Website**: https://nano.org
- **GitHub**: [nanocurrency/nano-node](https://github.com/nanocurrency/nano-node)
- **Origin**: RaiBlocks project began in 2014; the Nano Foundation organizational structure was established in early 2018. Do not conflate the project origin with the Foundation's formation.
- **Type**: Decentralized protocol development and community coordination
- **Key People**: Colin LeMahieu (founder, 3,351 commits), George Coxon (community director), Piotr Wójcik (lead developer)
- **GitHub Stats**: 3,523 stars, 807 forks, 32 public repos, 239 followers (org account created Nov 2017)
- **Role**: Maintains the core protocol, node software, documentation. Publishes nano.org/blog. Does not control individual wallets or services. Maintains arms-length approach to third-party software.
- **Status**: Active. Currently maintaining V28.x series and V29 development.

### Nano Node Software
- **Repository**: https://github.com/nanocurrency/nano-node
- **Language**: C++
- **Created**: May 1, 2014
- **License**: Open source
- **Maintainers**: Colin LeMahieu (@clemahieu), Piotr Wójcik (@pwojcikdev), plus 20+ contributors
- **Recent Releases**: V28.2 (Sep 2025), V28.1 (Jun 2025), V28.0 (Aug 2025)
- **Description**: The reference implementation of the Nano protocol. Handles consensus (ORV), block processing, voting, networking, RPC API, wallet management.

---

## 2. Wallet Providers (Closed/Active)

### BrainBlocks
- **Website**: https://brainblocks.io (redirects to different site now)
- **GitHub**: [brainblocks/brainblocks](https://github.com/brainblocks/brainblocks) (98 stars), plus 14 public repos
- **Founded**: January 2018 (weekend project)
- **Founders**: Daniel Brain, Ty Schenk
- **Team**: Daniel Brain, Ty Schenk, Angus Russell, Andrei
- **Products**: Payment gateway module, WooCommerce/Shopify/OpenCart/Shopware plugins, iOS/Android SDKs, Web Point of Sale, BrainBlocks Wallet (PWA)
- **Key Facts**: 1,500+ merchants, NanoWallet.io acquired and merged (2018), 159 currency support, GPU-based payment processing
- **Acquired NanoMate** (2018) — service for sending Nano without addresses
- **Outcome**: Business failed. All code open-sourced (Feb 2021). Team moved on.
- **Rep Account**: `nano_1brainb3zz81wmhxndsbrjb94hx3fhr1fyydmg6iresyk76f3k7y7jiazoji`

### NanoWallet.io
- **Website**: https://nanowallet.io (still live, with shutdown notice)
- **GitHub**: Open source (code available)
- **Founded**: 2017
- **Founders**: Jaime, Miquel
- **Products**: Web wallet ("light" wallet), the first widely-used web wallet for Nano/RaiBlocks
- **Key Facts**: Handled tens of thousands of transactions/month. At crypto peak, secured over half a billion USD worth of NANO for users.
- **Acquired by BrainBlocks** (2018). Original owners invoked reversal clause (Sep 2019), regained control.
- **Shut down**: Announced Aug 12, 2020. Three-phase wind-down.
- **Rep Account**: `nano_3pczxuorp48td8645bs3m6c3xotxd3idskrenmi65rbrga5zmkemzhwkaznh` (Discord: Jaimehgb#5768)
- **Status**: Offline since ~2020-2021

### Nano Wallet Company (NWC)
- **Website**: NanoWalletCompany.com (no longer active)
- **Founded**: 2017-2018
- **Team**: Troy and community members
- **Products**: Native iOS, Android, Mac, Windows, Linux wallet apps (open source)
- **Key Facts**: Released publicly June 2018. 44 vetted representatives in mobile wallet. Built on Electron for desktop.
- **Distinction**: Separate entity from Nano Foundation (explicitly stated in launch post). No "official" Nano wallet exists.
- **Shut down**: Announced Dec 17, 2019. All apps decommissioned Feb 10, 2020.
- **Status**: Defunct since Feb 2020

### Nault (fork of NanoVault)
- **Website**: nault.cc, docs.nault.cc
- **GitHub**: `Nault/Nault` (282 stars, 87 forks, 30 contributors, 55 releases)
- **Type**: Desktop (Electron) + Web + PWA
- **Created**: June 24, 2020
- **Founders**: Json (Joohansson), BitDesert (My Nano Ninja)
- **Core devs**: Joohansson, keerifox, BitDesert, cronoh (original), geommr, whale_machine
- **Language**: Angular 13, CSS/TypeScript/JavaScript
- **Features**: Ledger Nano S/X, multi-sig, remote signing, multi-account, rep management, merchant mode, nano URI, CSV export, decentralized aliases
- **Latest release**: v1.18.2 (Aug 19, 2023)
- **Last push**: Oct 12, 2025 (likely automated)
- **Sub-repos**: nanocurrency-js, Banault (Banano), Benault (beta), docs
- **Discord**: TNC Discord (`discord.nanocenter.org`)
- **Hosting**: Vercel (auto-built on every commit), Docker available
- **Award**: Won July 2020 Nano Community Project Award
- **Status**: **Stalled since ~Aug 2023**. No new releases. 100+ open issues. NaultCore is a fork of this project.
- **Desktop builds**: Windows/Mac/Linux. Arch Linux AUR available.
- **Architecture**: Fully client-side signing. Any RPC backend/WebSocket. Server-less via Vercel hosting.

### Nano Vault (NanoVault, predecessor to Nault)
- **GitHub**: `cronoh/nanovault`
- **Type**: Desktop (Electron) + Web
- **Architecture**: 3-component: NanoVault (UI+signing), NanoVault-Server (HTTP proxy), NanoVault-WS (WebSocket)
- **Language**: Angular/TypeScript
- **Features**: Ledger HW support, multi-account, state blocks, mnemonic seeds, node auto-update
- **Status**: **Stalled ~2019**. Community forked into Nault (Jun 2020). Developer cronoh did not announce departure.
- **Desktop**: Electron app, Windows/Mac/Linux
- **Why it died**: Single-developer stall. Unresolved issues grew. No maintainer communication.

### Nautilus
- **Website**: nautilus.app
- **GitHub**: `perishllc/nautilus` (34 stars, 13 forks)
- **Type**: Feature-rich mobile wallet (Flutter) — **NOT desktop**
- **Base**: Fork of Natrium
- **Features**: Payment requests, E2EE memos/messages, username support, onramps (Onramper, Nanswap), nanopay/nanoauth URI support
- **Aug 2022 presentation**: Also described watch-only/hardware wallet viewing and gift-card paper-wallet onboarding.
- **Source**: [Community Initiatives, Episode 6](https://www.youtube.com/watch?v=tHgqduVe9fA)
- **Status**: Active but mobile-only

### NWC Desktop (Nano Wallet Company Desktop)
- **GitHub**: `nano-wallet-company/nano-wallet-desktop` (**ARCHIVED**)
- **Created**: Jan 2018, v1.0.0 published **Jul 23, 2018**
- **Type**: Desktop (Electron/Ember) + Web
- **Team**: Nano Wallet Company LLC (Troy + team)
- **Features**: Code-signed releases, auto-updates for Windows/macOS, bundled node executables (90MB packages), 44 vetted representatives
- **Downloads**: ~400+ per release (Setup.exe, DMG, deb, rpm)
- **Shut down**: Feb 10, 2020 (all NWC apps simultaneously)
- **Status**: ARCHIVED (34 stars, 22 forks)
- **Why it died**: Company-wide shutdown. Team moved on. No community continuation.

### dagchat
- **GitHub**: `derfarctor/dagchat` (31 stars)
- **Type**: Desktop wallet (Rust) — **unique architecture**
- **Creator**: derfarctor
- **Features**: E2E encrypted on-chain messaging (dagchat protocol, ECIES over Ed25519). Unlimited wallets/accounts for Nano + Banano. Address book. Message history. Reply button.
- **Latest release**: v1.3.0
- **Status**: **Active development** — the only currently active desktop wallet in the Nano ecosystem
- **Security**: "No guarantees. Repository has not undergone professional audit."
- **Architecture**: Rust-based, local message encryption, on-chain delivery via transaction memos
- **Key distinction**: Only wallet treating messaging as a first-class feature

### goNano GUI
- **GitHub**: `hectorchu/gonano-gui`
- **Type**: Desktop GUI (Go)
- **Creator**: hectorchu
- **Features**: Ledger HW support, unlimited wallets/accounts
- **Desktop**: Linux/Mac/Windows binaries
- **Status**: Unclear/dormant
- **Architecture**: Go backend, native GUI — non-Electron alternative

### NyanoWallet
- **GitHub**: `nano-nyano/Nyault`
- **Type**: Desktop (Electron) + Web
- **Base**: Fork of NanoVault (separate from Nault)
- **Website**: nyanowallet.com
- **Features**: Ledger HW support, nano_ prefix, NanoCrawler/MyNanoNinja mirrors
- **Status**: Unclear development activity
- **Key distinction**: Independent parallel community fork, different team from Nault

### Arctic Wallet
- **Type**: Desktop + Mobile (multi-coin)
- **Nano features**: Desktop app, clean GUI
- **Limitations**: Cannot change representative. **Not open-source.**
- **Status**: Available but excluded from open-source ecosystem
- **Note**: Mentioned on Nano Hub but dismissed by community

### BrainBlocks Wallet (PWA)
- **Website**: brainblocks.io (redirects)
- **Type**: Web PWA (browser-based, desktop-class)
- **Team**: Daniel Brain, Ty Schenk
- **Features**: Payment gateway integration, 1,500+ merchants, currency conversion
- **Open-sourced**: Feb 2021
- **Status**: Abandoned after open-source release

### Natrium
- **Website**: natrium.app
- **GitHub**: `appditto/natrium_wallet_flutter` (914 stars)
- **Type**: Mobile only (Flutter/Dart) — NOT desktop
- **Creator**: appditto (bbedward)
- **Features**: Natricons, contact management, private key sweeping, node management
- **Status**: Active. Major mobile wallet.
- **Note**: Desktop-like experience via hub.nano.org or Nault web version only

---

## 3. Payment Processors & Services

### BrainBlocks (Payment Gateway)
- **See Section 2** — BrainBlocks was both a wallet AND a payment processor
- **Products**: "Pay with NANO" module, checkout flow, inline buttons, hosted payment pages
- **APIs**: REST API for payment processing, verification via token system
- **Integrations**: WooCommerce, Shopify, OpenCart, Shopware, Laravel, React, Vue, iOS, Android
- **Merchants**: 1,500+ at peak (Nano Merch, Rising Sun Records, Pex Peppers)
- **Status**: Defunct (2021)

### NOWPayments / ChangeNOW
- **Type**: Crypto payment gateway and exchange (ChangeNOW ecosystem)
- **Role**: Major Nano payment processor; enabled merchants to accept XNO via API, plugins, invoices
- **Partners**: Travala.com, Nano Foundation, 1000+ merchants, 6-year partnership (2020-2026)
- **Status**: Delisted Nano — confirmed August 28, 2026. Publicly announced by community representative yap-rai on Reddit Sep 10, 2026
- **Delisting timeline**:
  - Aug 12, 2026: Learned from third-party partner that ChangeNOW/NOWPayments was delisting Nano (no prior notice on Telegram/email)
  - Aug 14, 2026: Requested review; promised update by end of week — never received
  - Aug 28, 2026: Decision confirmed — "not economically viable"; cited cost of maintaining integration and network resources
  - Sep 10, 2026: Full statement posted on r/nanocurrency by yap-rai
- **Reason given**: "Cost of maintaining the integration and the resources required to support the network"
- **Alternatives recommended**: nanopay.me, coinify.com, nanswap.com, madora.io, letsexchange.io, mupay.io
- **Impact**: Major blow to Nano payment ecosystem — removed one of the largest payment gateways for XNO merchants
- **Source**: [Reddit r/nanocurrency post by u/yap-rai](https://www.reddit.com/r/nanocurrency/comments/1w3j3yb/we_are_incredibly_disappointed_to_learn_nano_is/)

### Bitvavo
- **Type**: European exchange
- **Status**: Delisted XNO (September 2026) — alleged MiCA violations
- **Community response**: Documented by Embarrassed_Fan7405 on Reddit

### Kappture
- **Type**: Nano payment integration for retail
- **Founder**: Neil Haran (neil_haran)
- **Rep Account**: Listed in nano-reps.csv
- **Status**: Status unclear

### RaiPay.io
- **Type**: Earlier payment processor
- **Status**: Shut down before BrainBlocks era (referenced in Hitsteps article as "gone offline and shutdown their service")

---

## 4. Exchanges

### Binance
- **Type**: Major centralized exchange
- **Nano Account**: `nano_3jwrszth46rk1mu7rmb4rhm54us8yg1gw3ipodftqtikf5yqdyr7471nsg1k` (hot wallet, 918K txns, last activity ~2 years ago)
- **Cold Wallet**: `nano_3x4ui45q1cw8hydmfdn4ec5ijsdqi4ryp14g4ayh71jcdkwmddrq7ca9xzn9` (17.2M XNO)
- **Cold Wallet REP**: TRUSTABLE - NN2 (OFFLINE)
- **Key Issue**: Binance delegates 18M XNO to an offline representative. No recourse.
- **Status**: Still listing Nano, but cold wallet not voting

### Kraken
- **Type**: Major centralized exchange
- **Rep Account**: `nano_37imps4zk1dfahkqweqa91xpysacb7scqxf3jqhktepeofcxqnpx531b3mnt`
- **Voting Weight**: ~30% of total network
- **Key Event**: Network "basically stalled" when Kraken went offline on Dec 16, 2025
- **Status**: Active (but centralization risk)

### KuCoin
- **Type**: Exchange
- **Rep Account**: `nano_1niabkx3gbxit5j5yyqcpas71dkffggbr6zpd3heui8rpoocm5xqbdwq44oh`
- **Status**: Active

### Bitvavo
- **Type**: European exchange
- **Status**: Delisted XNO (Sep 2026)

### CoinEx
- **Type**: Global exchange (now shut down)
- **Founded**: Dec 2017, Haipo Yang (ViaBTC Pool founder)
- **Based**: Seychelles
- **XNO pairs**: XNO/USDT, XNO/BTC (~$4K daily volume at time of shutdown)
- **Shutdown announced**: Sep 15, 2026
- **Timeline**: Sep 15 (new regs stop) → Sep 22 (non-spot services cease) → Sep 29 (all spot trading ceases) → Dec 22, 2026 (withdrawals close, exchange ceases)
- **Reason**: Market downturn, low volumes, rising compliance costs. Reserve >100%. ViaBTC and CoinEx Wallet/Vault unaffected.
- **Related**: Part of 2026 exchange shutdown wave with AscendEX (Jul 1), BitMEX (Sep 23), BitMart (Jan 2027)

### Huobi
- **Type**: Exchange
- **Rep Account**: `nano_1bj5cf9hkgkcspmn15day8cyn3hyaciufbba4rqmbnkmbdpjdmo9pwyatjoi`
- **Status**: Unclear

### Wirex
- **Type**: Crypto card/wallet service
- **Rep Account**: `nano_3ngt59dc7hbsjd1dum1bw9wbb87mbtuj4qkwcruididsb5rhgdt9zb4w7kb9`
- **Status**: Active

### Atomic Wallet
- **Type**: Multi-coin wallet/exchange
- **Rep Account**: `nano_35btiz1mgfwp95c3ckazmzbp5gepduxtijuijd9xebeau8u1gsbea41smjca`
- **Status**: Active

---

## 5. Social Platforms & Communities

### Subnano (subnano.me)
- **Type**: Microblogging platform
- **Founded**: February 2025
- **Founder**: Mads (Noom)
- **Business Model**: Pay-per-article. Creators earn XNO instantly. 7.5% platform commission.
- **Features**: x402 micropayments, comments with tipping, custom OpenGraph, first $100 paid out Nov 5, 2025
- **Status**: Active

### ӾChat (xchat-alpha)
- **Type**: X/Twitter clone built on Nano
- **Developer**: PlatypusNo7411 (Stefan)
- **Website**: xchat-alpha-node.fly.dev
- **Features**: Censorship-resistant, posts signed on-device, plural relays, feeless tipping, emoji reactions, multi-image posts, rich articles, E2E DMs
- **Architecture**: Account = Nano keypair. Ledger used for settlement only (not transport). Relay mesh for content distribution.
- **Status**: Public beta as of Aug 2026

### r/nanocurrency (Reddit)
- **Type**: Community forum
- **Created**: ~2015
- **Moderators**: NanoMod and others
- **Activity**: Daily discussions, weekly threads, exchange announcements, technical proposals
- **Related**: r/nanotrade (price-focused), r/nanocurrencybeginners
- **Key Studies**: Analyzed by Poeschl (2023) — 1,147 posts over 16 months

### Discord (chat.nano.org)
- **Type**: Primary real-time community chat
- **Role**: Fast support, community coordination
- **Identities**: dmxdm#2752 (Trustable), Jaimehgb#5768 (NanoWallet), Ty#0633 (BrainBlocks), gschauwecker (RsNano)

---

## 6. Technical Standards & Infrastructure

### OpenRai Initiative
- **Founder**: cbrunnkvist
- **Website**: https://github.com/OpenRai/Standards
- **Purpose**: Formal conventions for building applications on Nano
- **Key Deliverables**: ORIS-001 through ORIS-008 (NOMS, CAIP identifiers, reliable payment integration, metadata patterns)
- **Related**: Nano Snapshot Swarm (BitTorrent ledger distribution via Mainline DHT)
- **Status**: Active. Draft proposals under community review.

### Nano Snapshot Swarm
- **Creator**: cbrunnkvist
- **Purpose**: Community-run BitTorrent distribution of Nano ledger snapshots
- **Technology**: BEP-46 Mutable Items, signed DHT pointers, shrink-wrapped mirror clients
- **Status**: Beta. Community-run, not official Nano Foundation service.

### RsNano (Rust Port)
- **Website**: rsnano.com
- **Maintainer**: Gustav Schauwecker (@gschauwecker)
- **GitHub**: rsnano-node/rsnano.com (2 stars)
- **Purpose**: Rust implementation of Nano node
- **Status**: Active community project

### Strawberry Labs LLC (XNOPay / BerryPay / nanopay)
- **Website**: https://xnopay.com, https://strawberrylabs.net
- **GitHub**: [strawberry-labs](https://github.com/strawberry-labs) (37 repos, 1 follower), [chiragasarpota](https://github.com/chiragasarpota) (17 repos)
- **Founded**: 2023
- **CEO**: Chirag Asarpota (@chiragasarpota)
- **Type**: IT services + Nano infrastructure company (Dubai, UAE; team distributed UAE/India, 6 employees)
- **Products**:
  - **XNOPay** (xnopay.com) — Full payment ecosystem: POS app (live on iOS App Store & Google Play), Faucet, Ramp, Explorer (XNOscan.io), Payment Processor, PoW API. Discord: `discord.gg/xnopay`, Twitter: `@xnopay_`, Telegram: `@xnopay`
  - **BerryPay CLI** (`berrypay` npm, v0.2.1) — Nano wallet CLI for AI agents. Published Jan 29, 2026. 7 releases in one day. Ephemeral addresses, auto-sweep, webhooks, WebSocket confirmations. 24 weekly downloads.
  - **nanopay** (`nanopay` npm, v0.2.0) — JS/TS toolkit by Chirag: wallets, keys, blocks, payments, PoW (6.6 KiB WASM), confirmations. Published Sep 2026. 393 weekly downloads, 9 GitHub stars. Default RPC connects to BerryPay's public Nano mainnet RPC.
  - **Hardware Wallet** — Building dedicated Nano Foundation hardware wallet using TROPIC01 open-source RISC-V secure element (Tropic Square). Announced May 2025.
  - **Berry** (`strawberry-labs/berry`) — Self-hosted enterprise AI assistant/workspace. 237 commits, MIT license. Web platform with chat, files, tools, MCP servers, sandboxes, org policy. Docker/K8s deployable.
  - **BerryCrawl** — Web access/scraping SDKs (Rust, Swift, .NET, Java, PHP, Ruby, Go, Python)
  - **BerryRouter** — AI inference routing
  - **Flutter Nano FFI** — Dart/Flutter Nano library (ed25519/BLAKE2b via FFI)
  - **nano-work-gen** — Rust PoW generation tool
  - **Berrydesk** — AI customer support platform
- **Other products**: Berry (self-hosted AI assistant), Berrypay Common, Chatterbox-ONNX-Web, Chakra UI Date Input, Strapi Cloud Template Blog
- **Key contacts**: admin@strawberrylabs.net
- **Status**: Active
- **GitHub orgs**: `strawberry-labs` (berrypay-cli 5 stars, berry 1 star, xnopay, nano-work-gen, berrypay-common, berrycrawl-* x8, chatterbox-onnx-web, chakra-ui-date-input, strapi-cloud-template-blog)
- **LinkedIn**: Chirag Asarpota — CEO @ Strawberry Labs, 109 reactions on TROPIC01 post, AWS Certified, enterprise AI consulting
- **Related**: Milan de Reede (NanoGPT CEO) — Chirag interviewed him on LinkedIn (Apr 2025). NanoGPT pays users in Nano (5% discount), Bitcoin/Lightning, Monero, Zcash.
- **Vertical integration**: nanopay toolkit → defaults to BerryPay RPC → BerryPay CLI uses same infrastructure → XNOPay POS/Faucet/Ramp runs on BerryPay backend

### XNOPay (Strawberry Labs)
- **Website**: https://xnopay.com
- **Type**: Full Nano payment ecosystem (wallet, POS, faucet, ramp, processor, explorer, PoW API)
- **Live services**: POS app (iOS/Android, PWA), Faucet, Ramp, XNOscan.io, PoW API
- **Coming soon**: Mobile & browser wallets, Payment Processor (waitlist)
- **Social**: Twitter `@xnopay_`, Telegram `@xnopay`, Discord `discord.gg/xnopay`
- **App stores**: XNOPay POS on App Store (ID: 6743468882) and Google Play (com.xnopay.pos)
- **Status**: Live

### NanoGPT (by Milan de Reede)
- **Website**: https://nano-gpt.com, https://ai.bitcoin.com
- **Type**: AI access platform (every premium AI model, pay-per-prompt in crypto)
- **Company founded**: LinkedIn lists NanoGPT as founded in 2024 in Dover, Delaware. This is the company date, not the first appearance of the service.
- **CEO/Co-founder**: Milan de Reede (@milan_dereede, formerly "Mira Hurley")
- **Payment methods**: Nano (5% discount), Bitcoin/Lightning, Monero (most-used for 10+ months), Zcash, Litecoin, BCH, Dash
- **Users**: ~10,000 daily users
- **Integrations**: Cake Wallet (750K downloads), Bitcoin.com wallet (ai.bitcoin.com)
- **Service history**: Milan de Reede's Nano-GPT Telegram/Discord bot offering pay-per-use ChatGPT access through Nano was documented by Oct 31, 2023. A Nano Foundation demo showed the Nano-paid web service on Dec 18, 2023. The service later became the company/platform profiled from 2024 onward.
- **Speaker**: Bitcoin 2026 Las Vegas, F3 Future Finance Forum, THORChain podcast
- **Status**: Active

### BerryPay CLI
- **npm**: `berrypay` v0.2.1
- **GitHub**: [strawberry-labs/berrypay-cli](https://github.com/strawberry-labs/berrypay-cli) (5 stars)
- **Created**: January 29-30, 2026 (7 releases in one day)
- **Author**: Strawberry Labs (Chirag Asarpota)
- **Purpose**: Nano wallet CLI designed for AI agents and automated payment processing
- **Features**: No passwords, JSON output, env vars for AI agents, ephemeral addresses, auto-sweep to main wallet, webhooks, WebSocket confirmations, persistent charges
- **License**: MIT
- **Weekly downloads**: 24
- **AI Agent Skill**: Built-in skill guide for Claude Code/AI agent integration
- **Status**: Active

### nanopay (Chirag's JS/TS toolkit)
- **npm**: `nanopay` v0.2.0
- **GitHub**: [chiragasarpota/nanopay](https://github.com/chiragasarpota/nanopay) (9 stars, 1 fork, 9 commits)
- **Published**: September 11-12, 2026 (v0.0.1 → v0.1.0 → v0.2.0 in 2 days!)
- **Author**: Chirag Asarpota (@chiragasarpota)
- **Purpose**: JS/TS toolkit for Nano wallets, payments, and integrations
- **Features**: Create/recover accounts, BIP39 mnemonic & Nano SLIP-0010 derivation, state blocks, signing, work (6.6 KiB WASM), ledger reads, send/receive/change, payment URIs, WebSocket confirmations, batch balances
- **Runtime**: Node.js 22+, ESM, CommonJS, TypeScript, modern browsers, Web Workers
- **Default RPC**: BerryPay's public Nano mainnet RPC (`wss://xno-rpc.berrypay.org/ws`)
- **License**: GPL-3.0-only
- **Based on**: nanocurrency-js
- **Docs**: https://docs.nanopay.me
- **Weekly downloads**: 393
- **Status**: Brand new, active development

---

### Poeschl Study (2023)
- **Author**: Alexander Poeschl
- **Title**: "Longitudinal evidence of entrepreneurial behaviour in a blockchain-based decentralized autonomous organization"
- **Published**: 2023
- **DOI**: 10.15678/eber.2023.110411
- **Method**: Scraped 1,147 posts from r/nanocurrency and 977 from r/nanotrade over 16 months
- **Findings**: Community was vibrant 2021 (price $5-9), declined significantly in 2022 bear market, technology-focused members remained more engaged than market-focused ones

---

## 8. Community Resources & Tools

### NanoCharts (nanocharts.info)
- **Creator**: frakilk
- **Purpose**: Representative rankings, decentralization metrics, voting statistics
- **Status**: Active

### BlockLattice.io
- **Type**: Block explorer
- **Purpose**: Account/balance/representative lookup
- **Status**: Active

### Nano Explorer (nanexplorer.com)
- **Type**: Block explorer
- **Purpose**: Account tracking, representative verification
- **Status**: Active

### Nano Tools (nanotools.github.io)
- **Type**: Representative change tool
- **Status**: Active

### Hub Nano (hub.nano.org)
- **Type**: Ecosystem portal (wallets, faucets, trading, docs)
- **Purpose**: Gateway to Nano ecosystem resources
- **Status**: Active

---

### Other Notable Projects (From Reddit, 2026)

### [NanFlix]
- **Type**: P2P WebTorrent client with Nano micropayments
- **Creator**: kasunakasuragi
- **Features**: PWA, Nano microtransactions
- **Status**: Active development

### [feeless.money]
- **Type**: Feeless payment service
- **Creator**: Inevitable-List1289
- **Status**: Seeking sustainability

### [BTC-EDU.bot]
- **Type**: Bitcoin education bot
- **Creator**: Inevitable-List1289
- **Status**: Seeking sustainability

### [XNO Prediction Market]
- **Type**: Prediction market concept
- **Creator**: Coindropsfun
- **Status**: Concept stage

### [Ledger Nano Gen5 app]
- **Type**: Hardware wallet app inquiry
- **Creator**: sptjasd
- **Status**: User question (not a project)

---

## 9. Projects Featured in Nano Community Videos (2022–2025)

These are speaker descriptions from the linked recordings, not independent confirmation of current status. The date in a transcript filename is generally the video publication date; it must not be reused as a project's launch date without separate evidence.

### [Redeemfor.me]
- **Type**: Nano-funded gift card and subscription service
- **At recording**: Creator described spending Nano for gift cards and subscriptions, including Spotify.
- **Source**: [Community Initiatives, Episode 6](https://www.youtube.com/watch?v=tHgqduVe9fA)

### [KarmaCall]
- **Type**: Call screening service with Nano incentives
- **At recording**: Blocks calls from people outside the contact list. A caller deposits five cents' worth of Nano; the deposit is refunded if the recipient speaks with the caller for more than 25 seconds, and kept otherwise.
- **Source**: [Community Initiatives, Episode 6](https://www.youtube.com/watch?v=tHgqduVe9fA)

### [NOWNodes]
- **Type**: Hosted blockchain node and API provider
- **At recording**: Speakers described shared and dedicated node access, including Nano, without users operating their own node.
- **Source**: [Community Initiatives, Episode 7](https://www.youtube.com/watch?v=4jkfd2gATMI), [NOWNodes and Nano Twitter Space](https://www.youtube.com/watch?v=4MeG2H-7d6U)

### [Banano]
- **Type**: Separate cryptocurrency project in the Nano ecosystem's orbit
- **Note**: The episode discusses Banano as an adjacent community project; it is not Nano. The speaker's recollection of its testnet anniversary is not treated here as an independently verified launch date.
- **Source**: [Community Initiatives, Episode 7](https://www.youtube.com/watch?v=4jkfd2gATMI)

### [Crypto QR Generator]
- **Type**: QR-code payment project
- **Source**: [Community Initiatives, Episode 7](https://www.youtube.com/watch?v=4jkfd2gATMI)

### [Guarda Wallet]
- **Type**: Multi-currency wallet
- **At recording**: Speaker described a wallet that began as single-currency and later added multiple chains, including Nano.
- **Source**: [Community Initiatives, Episode 8](https://www.youtube.com/watch?v=cnI4cJiipSc)

### [Saltair Kombi Bar]
- **Type**: Hospitality business
- **At recording**: Co-owner discussed accepting Nano at the bar.
- **Source**: [Community Initiatives, Episode 8](https://www.youtube.com/watch?v=cnI4cJiipSc)

### [Perseeve]
- **Type**: Location viewing service using Nano payments
- **At recording**: Nigerian developer described users paying local people to show a place remotely; the project had previously been called FindEyes.
- **Source**: [Community Initiatives, Episode 9](https://www.youtube.com/watch?v=buA1FT1R_W8)

### [Nanobyte Pay]
- **Type**: Nano payment/browser extension project
- **At recording**: Episode 9 discusses a payment extension and planned on/off-ramp features; the project was already announced in Oct 2022.
- **Source**: [Community Initiatives, Episode 9](https://www.youtube.com/watch?v=buA1FT1R_W8), [Nanobyte announcement](https://medium.com/@charlie_51843/introducing-nanobyte-333251a39fd3)

### [TribuӾ]
- **Type**: Customer-service review and business rewards concept
- **Source**: [Community Initiatives, Episode 9](https://www.youtube.com/watch?v=buA1FT1R_W8)

### [Sellix]
- **Type**: E-commerce platform with Nano as a payment option
- **At recording**: A co-founder said Nano payments were available to merchants and Nano fees were waived.
- **Source**: [Community Initiatives, Episode 10](https://www.youtube.com/watch?v=q-YsMmINGQk)

### [NanoBank]
- **Type**: Telegram-based financial services concept
- **At recording**: Speaker described bill payments and gift cards for everyday use; transcript does not establish ongoing service availability.
- **Source**: [Community Initiatives, Episode 10](https://www.youtube.com/watch?v=q-YsMmINGQk)

### [Diva's Kitchen]
- **Type**: Food business and community outreach initiative in Ibadan, Nigeria
- **Nano activity**: Accepted Nano for online restaurant orders and organized a Nano-funded meal campaign for more than 300 people in April 2023.
- **Source**: [Community Initiatives, Episode 11](https://www.youtube.com/watch?v=BAfrcJL00OA), [Nano Foundation campaign report](https://nano.org/en/blog/how-divas-kitchen-used-nano-to-feed-over-300-homeless-people-in-nigeria--35b58dbb)

### [Ririro]
- **Type**: Children's bedtime stories in multiple languages
- **At recording**: Speaker described free stories available as text/PDF and audio. The episode description says the business paid writers and translators in Nano.
- **Source**: [Community Initiatives, Episode 11](https://www.youtube.com/watch?v=BAfrcJL00OA)

### [Kids Compassion Charity]
- **Type**: Charity operating in Sierra Leone
- **Nano activity**: Speaker said the Nano community supported a 2022 Ghana visit for Nano education and adoption. Interest in using Nano for payments was discussed, but the transcript does not show an implemented payment system.
- **Source**: [Community Initiatives, Episode 12](https://www.youtube.com/watch?v=BKduHXXYnN4)

### [Metrics.bar]
- **Type**: Privacy-oriented web analytics service
- **At recording**: Developer described a 2021 launch and analytics processed within the application to limit exposure of visitor data.
- **Source**: [Community Initiatives, Episode 12](https://www.youtube.com/watch?v=BKduHXXYnN4)

### [Nano.casa]
- **Type**: Nano ecosystem open-source development tracker
- **At recording**: Its creator described tracking development activity across Nano projects. The separate RPC service discussed later in the episode was rpc.nano.to.
- **Source**: [Community Initiatives, Episode 12](https://www.youtube.com/watch?v=BKduHXXYnN4), [Nano Hub](https://hub.nano.org/developer-tools/monitoring/40)

### [Bigeria Exchange]
- **Type**: Cryptocurrency exchange
- **At recording**: Founder described an exchange and a future vision of a digital bank. The latter was a stated plan, not a launched product.
- **Source**: [Community Initiatives, Episode 13](https://www.youtube.com/watch?v=lxIiWEczVYk)

### [Nanonymous]
- **Type**: Nano privacy service
- **At recording**: Lead developer described a service created in response to community requests.
- **Source**: [Community Initiatives, Episode 13](https://www.youtube.com/watch?v=lxIiWEczVYk)

### [Armour Hosting]
- **Type**: Hosting company
- **Source**: [Community Initiatives, Episode 13](https://www.youtube.com/watch?v=lxIiWEczVYk)

### [NanoStandard]
- **Type**: Nano analytics website
- **At recording**: Creator described planned transaction, account, and network dashboards.
- **Source**: [Nano is live: NanoStandard presentation](https://www.youtube.com/watch?v=-O5SrvySBkg), [NanoStandard creator update](https://www.reddit.com/r/nanocurrency/comments/1huccu8)

## 10. Organizations That Failed / Shut Down

### [NanoVault]
- **Type**: Desktop/Web wallet
- **Active Period**: Pre-2020 – ~2019
- **Outcome**: Stalled, forked into Nault (Jun 2020)
- **Creator**: cronoh

### [Nano Wallet Company Desktop]
- **Type**: Desktop wallet (Electron/Ember)
- **Active Period**: Jul 2018 – Feb 2020
- **Outcome**: Archived, all apps shut down with company closure
- **Creator**: Nano Wallet Company LLC (Troy + team)

### [BrainBlocks]
- **Type**: Payment gateway + wallet
- **Active Period**: Jan 2018 – Feb 2021
- **Outcome**: Open-sourced all code (Feb 2021), business failed
- **Creators**: Daniel Brain, Ty Schenk, Angus Russell, Andrei

### [NanoWallet.io]
- **Type**: Web wallet
- **Active Period**: 2017 – Aug 2020
- **Outcome**: Gradual 3-phase shutdown
- **Creators**: Jaime, Miquel

### [Nano Wallet Company]
- **Type**: Multi-platform wallet
- **Active Period**: 2018 – Feb 2020
- **Outcome**: All apps decommissioned

### [NanoMate]
- **Type**: Send-without-address service
- **Active Period**: ~2018
- **Outcome**: Acquired by BrainBlocks

### [RaiPay.io]
- **Type**: Payment processor
- **Active Period**: Pre-2018
- **Outcome**: Shut down before BrainBlocks era

### [ChangeNOW/NOWPayments]
- **Type**: Exchange gateway
- **Active Period**: ~2020 – Aug 2026
- **Outcome**: Delisted Nano

### [Bitvavo]
- **Type**: European exchange
- **Active Period**: Unknown – Sep 2026
- **Outcome**: Delisted XNO (MiCA violations)

### [CoinEx]
- **Type**: Global exchange (shut down 2026)
- **Active Period**: Dec 2017 – Dec 2026
- **Creator**: Haipo Yang (ViaBTC Pool founder)
- **Outcome**: Shutdown announced Sep 15, 2026. Listed XNO (XNO/USDT, XNO/BTC). Full wind-down: Sep 22 non-spot, Sep 29 spot, Dec 22 withdrawals close. Reserve >100%. Part of 2026 exchange shutdown wave.

### [AscendEX/BitMax]
- **Type**: Exchange
- **Active Period**: 2018 – Jul 1, 2026
- **Outcome**: Ceased operations Jul 1, 2026 (MiCA). Withdrawal delays reported.

### [BitMEX]
- **Type**: Derivatives exchange
- **Active Period**: 2014 – Sep 23, 2026
- **Creator**: Arthur Hayes, Ben Delo, Samuel Reed
- **Outcome**: Closed Sep 23, 2026. BMEX token crashed ~90%. Did not list XNO.

### [BitMart]
- **Type**: Exchange
- **Active Period**: 2017 – Jan 31, 2027
- **Outcome**: Wind-down announced Jul 26, 2026. Full closure Jan 31, 2027. BMX token crashed ~58%. Did not list XNO.

### [Trustable]
- **Type**: Private company (465 Digital Investments)
- **Website**: trustable.fi / trustable.finance
- **Founder**: Duncan MacInnes (Discord: dmxdm#2752, Reddit: 465di)
- **Team presented at the 2022 London meetup**: Duncan MacInnes, George Coxon, Colin LeMahieu, and Ben Yablon. The presentation does not establish that all four were founders.
- **Active Period**: ~2020 – early 2023 (scaling put on hold)
- **Type of business**: Financial infrastructure built on Nano's codebase
- **Planned products**:
  1. Forex liquidity network (interbank settlement using Nano codebase)
  2. Commodities exchange (pricing commodities like rice, gold in XNO as unit of account)
  3. Commercial multi-currency wallet with fiat on-ramp/off-ramp
- **Partnership with Nano Foundation**: Some NF members collaborated with Trustable. Trustable was a vehicle for VC funding that would support Nano Foundation development. Partnership encountered regulatory setbacks.
- **Outcome**: Regulatory setbacks + FTX fiasco prevented VC funding. Trustable NN1 node held ~14.79% of voting power (Aug 2022). Both NN1 and NN2 now offline, ~18M XNO stranded (Binance delegation).
- **Community debates**: Significant controversy about whether NF's collaboration with Trustable compromised Nano's decentralization ethos; concerns about CBDC development on Nano's codebase.
- **Source**: [Nano Foundation blog (Oct 2023)](https://blog.nano.org/the-nano-foundation-takes-a-step-forward-on-its-open-source-journey-e7ab0de6e881), [Cointimes](https://cointimes.com.br/colaboracao-entre-nano-e-trustable-gera-debates-na-comunidade-entenda/), [Trustable community discussion](https://www.reddit.com/r/nanocurrency/comments/14e7uwh/trustable/)

### [Trustable REP]
- **Type**: Representative
- **Active Period**: Unknown – ~2024
- **Outcome**: Offline 1+ year, ~18M XNO stranded (Binance delegation)

### [Kraken (as REP)]
- **Type**: Exchange representative
- **Active Period**: Ongoing
- **Status**: ~30% voting weight, caused network stall Dec 16, 2025

### [Nault]
- **Type**: Desktop/Web wallet
- **Active Period**: Jun 2020 – Aug 2023
- **Outcome**: Stalled after v1.18.2, 100+ open issues
- **Creators**: Json (Joohansson), BitDesert (My Nano Ninja), keerifox

### [NWC Desktop]
- **Type**: Desktop wallet (Electron)
- **Active Period**: Jul 2018 – Feb 2020
- **Outcome**: Archived with company shutdown
- **Creator**: Nano Wallet Company LLC

---

## 11. Network Topology Summary

### Voting Weight Distribution (as of Sep 2026)
- **Kraken**: ~30% (single point of failure — network stalled Dec 16, 2025)
- **Binance (cold wallet)**: ~14% (delegating to offline Trustable)
- **Remaining ~56%**: Spread across community reps, Nano Foundation accounts, exchanges, and individual nodes

### Key Observations
1. **Centralization risk**: Two exchanges (Kraken + Binance) control ~44% of voting weight
2. **Straggler problem**: Binance's delegation to offline Trustable represents dead weight
3. **No incentive structure**: Representatives are unpaid volunteers — sustainability is a concern
4. **Exchange dominance**: Users on exchanges have no control over their representative choice
5. **Community resilience**: Despite exchange centralization, community nodes and tools remain active and growing

---

## 12. Sources for This Document

- [nanocurrency/nano-node GitHub](https://github.com/nanocurrency/nano-node)
- [mistakia/nano-community/nano-reps.csv](https://github.com/mistakia/nano-community/blob/main/data/nano-reps.csv)
- [BrainBlocks GitHub org](https://github.com/brainblocks)
- [Nano.org blog](https://nano.org/en/blog)
- [Medium: @nanowallet_io](https://medium.com/@nanowallet_io)
- [Medium: @nanowalletco](https://medium.com/@nanowalletco)
- [Medium: @bluepnume](https://medium.com/@bluepnume)
- [Reddit r/nanocurrency](https://www.reddit.com/r/nanocurrency/)
- [GitHub Issue #4936](https://github.com/nanocurrency/nano-node/issues/4936)
- [OpenRai Initiative](https://github.com/OpenRai/Standards)
- [Poeschl (2023) academic paper](https://doi.org/10.15678/eber.2023.110411)
- [nanocharts.info](https://nanocharts.info/)
- [nanexplorer.com](https://nanexplorer.com/)
- [Strawberry Labs GitHub org](https://github.com/strawberry-labs)
- [Chirag Asarpota GitHub](https://github.com/chiragasarpota)
- [XNOPay website](https://xnopay.com)
- [nanopay npm](https://www.npmjs.com/package/nanopay)
- [BerryPay npm](https://www.npmjs.com/package/berrypay)
- [nanopay docs](https://docs.nanopay.me)
- [Chirag Asarpota LinkedIn](https://www.linkedin.com/in/chiragasarpota)
- [Strawberry Labs LinkedIn](https://www.linkedin.com/company/strawberry-labs)
- [Milan de Reede LinkedIn](https://www.linkedin.com/in/milandereede)
- [NanoGPT](https://nano-gpt.com)
