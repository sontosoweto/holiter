# HOLITER

> Decentralised P2P escrow for social commerce — powered by the Stellar blockchain.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-7289da)](https://discord.gg/holiter)
[![Twitter](https://img.shields.io/badge/Twitter-@holiter__app-1da1f2)](https://twitter.com/holiter_app)

HOLITER lets buyers and sellers trade safely without needing to trust each other upfront. Funds are locked in a Stellar escrow account controlled by a multisig smart contract and are only released when both parties confirm the deal — or refunded when a deadline passes or a dispute is raised.

---

## Why HOLITER?

Social commerce (Instagram DMs, WhatsApp shops, X posts) is a multi-billion dollar market where chargebacks and scams are rampant. Existing escrow solutions are centralised, slow, and costly. HOLITER is:

- **Non-custodial** — no third party ever holds your funds
- **On-chain** — every state transition is a verifiable Stellar transaction
- **Mobile-first** — designed for the Instagram/WhatsApp seller experience
- **Open source** — permissive MIT licence, community governed

---

## Architecture

```
holiter/
├── packages/
│   ├── contracts/     # Stellar escrow logic (stellar-sdk, JS)
│   ├── api/           # Node.js / Express REST API + Supabase
│   └── app/           # React Native mobile app
├── landing/           # Static marketing / landing page
├── docs/              # Architecture, ADRs, API reference
└── .github/           # Issue templates, PR templates, CI/CD
```

### Package overview

| Package | Tech | Responsibility |
|---|---|---|
| `contracts` | stellar-sdk (JS) | Escrow account creation, multisig, timelock, release, refund, dispute |
| `api` | Express, Supabase (PostgreSQL) | Deal metadata, user profiles, status tracking, Stellar webhooks |
| `app` | React Native | Create deal, fund, confirm delivery, raise dispute, on-chain receipt |
| `landing` | HTML / Tailwind CSS | Public marketing site |

---

## Roadmap

See the [public roadmap](https://github.com/holiter-app/holiter/projects) and the milestones below.

### Milestone 1 — Core Escrow (contracts package)
- [ ] Escrow account creation on Stellar testnet
- [ ] Fund locking with multisig and timelock
- [ ] Release on buyer confirmation
- [ ] Refund on expiry
- [ ] Dispute flow with arbitration key
- [ ] Full unit test suite on testnet

### Milestone 2 — API & Data Layer
- [ ] Supabase schema (deals, users, events)
- [ ] REST endpoints: create deal, get deal, update status
- [ ] Stellar horizon webhook handler
- [ ] Auth with JWT / Supabase Auth

### Milestone 3 — Mobile App
- [ ] Create deal screen
- [ ] Shareable deal link (deep link + web fallback)
- [ ] Fund deal (Stellar wallet + card via Stripe)
- [ ] Confirm delivery screen
- [ ] Raise dispute screen
- [ ] On-chain receipt / transaction explorer link

### Milestone 4 — Public Beta
- [ ] Mainnet deployment
- [ ] Landing page live
- [ ] Security audit

---

## Getting started (contributors)

### Prerequisites

- Node.js ≥ 20
- pnpm ≥ 9
- A Stellar testnet account ([Stellar Laboratory](https://laboratory.stellar.org/))
- Supabase project (free tier works)

### Clone & install

```bash
git clone https://github.com/holiter-app/holiter.git
cd holiter
pnpm install
```

### Environment variables

```bash
cp .env.example .env
# Fill in the values — see .env.example for documentation
```

### Run packages

```bash
# Run contract tests
pnpm --filter contracts test

# Start API in dev mode
pnpm --filter api dev

# Start React Native app
pnpm --filter app start
```

---

## Contributing

We welcome contributions of all kinds — code, docs, design, testing, and feedback.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a PR. In short:

1. Check [open issues](https://github.com/holiter-app/holiter/issues) for something to work on, or open one to discuss a new idea.
2. Fork the repo and create a branch: `git checkout -b feat/your-feature`.
3. Commit with [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `chore:`.
4. Open a PR against `main` — fill in the PR template.

Good first issues are tagged [`good first issue`](https://github.com/holiter-app/holiter/labels/good%20first%20issue).

---

## Community

- **Discord** — [discord.gg/holiter](https://discord.gg/holiter) — best place for real-time discussion
- **Twitter / X** — [@holiter_app](https://twitter.com/holiter_app)
- **Discussions** — [GitHub Discussions](https://github.com/holiter-app/holiter/discussions)

---

## Security

Found a vulnerability? Please **do not** open a public issue. Email [security@holiter.app](mailto:security@holiter.app) instead. See [SECURITY.md](SECURITY.md).

---

## License

[MIT](LICENSE) © 2024 HOLITER Contributors
