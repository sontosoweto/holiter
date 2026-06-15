# Contributing to HOLITER

Thank you for your interest in contributing! HOLITER is an open-source project and all contributions — code, documentation, design, bug reports, and community support — are valued.

---

## Table of contents

- [Code of conduct](#code-of-conduct)
- [How to report a bug](#how-to-report-a-bug)
- [How to request a feature](#how-to-request-a-feature)
- [How to contribute code](#how-to-contribute-code)
- [Development setup](#development-setup)
- [Branch & commit conventions](#branch--commit-conventions)
- [Pull request process](#pull-request-process)
- [Package-specific notes](#package-specific-notes)
- [Getting help](#getting-help)

---

## Code of conduct

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). By participating you agree to uphold it. Report unacceptable behaviour to [conduct@holiter.app](mailto:conduct@holiter.app).

---

## How to report a bug

1. Search [existing issues](https://github.com/holiter-app/holiter/issues) — it may already be tracked.
2. If not, open a **Bug Report** using the issue template.
3. Include: steps to reproduce, expected vs actual behaviour, environment (OS, Node version, package).

Security vulnerabilities must be reported privately — see [SECURITY.md](SECURITY.md).

---

## How to request a feature

1. Open a **Feature Request** issue.
2. Describe the user problem, not just the solution.
3. Discuss in the issue before building — larger changes need alignment first.

---

## How to contribute code

1. Find an issue to work on, or open one.
2. Comment on the issue to claim it so two people don't duplicate effort.
3. Fork the repository.
4. Create a branch from `main`:
   ```bash
   git checkout -b feat/escrow-timelock
   # or
   git checkout -b fix/api-deal-status-race
   # or
   git checkout -b docs/contracts-readme
   ```
5. Make your changes — keep them focused.
6. Add or update tests.
7. Open a pull request.

---

## Development setup

### Requirements

- Node.js ≥ 20
- pnpm ≥ 9 (`npm install -g pnpm`)
- Supabase CLI (for API development)
- Expo CLI (for app development)

### Install

```bash
git clone https://github.com/holiter-app/holiter.git
cd holiter
pnpm install
cp .env.example .env
# Fill in .env values
```

### Run tests

```bash
pnpm --filter contracts test        # Stellar contract unit tests
pnpm --filter api test              # API tests
pnpm --filter app test              # React Native tests
```

### Lint & format

```bash
pnpm lint       # ESLint across all packages
pnpm format     # Prettier across all packages
```

---

## Branch & commit conventions

### Branches

| Prefix | Use for |
|---|---|
| `feat/` | New features |
| `fix/` | Bug fixes |
| `docs/` | Documentation only |
| `chore/` | Tooling, deps, config |
| `test/` | Adding or fixing tests |
| `refactor/` | Code changes with no behaviour change |

### Commits — Conventional Commits

Format: `<type>(<scope>): <short description>`

```
feat(contracts): add timelock to escrow account creation
fix(api): handle duplicate Stellar webhook events
docs(app): update fund-deal screen README
chore(deps): upgrade stellar-sdk to 12.x
```

Types: `feat`, `fix`, `docs`, `chore`, `test`, `refactor`, `perf`, `ci`

Scopes (optional): `contracts`, `api`, `app`, `landing`, `docs`

---

## Pull request process

1. Fill in the PR template completely.
2. Link the related issue: `Closes #123`.
3. Keep PRs focused — one logical change per PR.
4. All CI checks must pass before merging.
5. At least one maintainer review is required.
6. Squash-merge is preferred for feature branches.

---

## Package-specific notes

### `packages/contracts`

- All escrow flows must have corresponding tests that run against Stellar **testnet** (not mainnet).
- Use the Stellar testnet faucet (Friendbot) to fund test accounts — never hardcode testnet secrets.
- Stellar transaction fees must be accounted for in test assertions.

### `packages/api`

- Follow RESTful conventions — resources are nouns, verbs are HTTP methods.
- Every endpoint needs input validation (zod or joi).
- Database migrations live in `packages/api/supabase/migrations` — always use Supabase CLI to generate them.
- Webhook endpoints must be idempotent.

### `packages/app`

- React Native — test on both iOS and Android simulators where possible.
- Keep screens thin — business logic lives in hooks or the API layer.
- Use the design system tokens defined in `packages/app/src/theme`.

### `landing`

- Static HTML + Tailwind CSS — no JS frameworks.
- Must be accessible (WCAG 2.1 AA).
- Test with Lighthouse before opening a PR.

---

## Getting help

- **Discord** — [discord.gg/holiter](https://discord.gg/holiter) — fastest way to get unblocked
- **GitHub Discussions** — for longer-form questions
- Tag an issue or PR with `help wanted` if you are stuck
