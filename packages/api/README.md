# @holiter/api

Node.js / Express REST API for HOLITER.

## Routes (planned)

| Method | Path | Description |
|---|---|---|
| `POST` | `/deals` | Create a new deal |
| `GET` | `/deals/:id` | Get deal by ID |
| `PATCH` | `/deals/:id/status` | Update deal status |
| `GET` | `/users/:id` | Get user profile |
| `POST` | `/webhooks/stellar` | Receive Stellar Horizon events |

## Database

Supabase (PostgreSQL). Migrations in `supabase/migrations/`.

```bash
supabase db push   # apply migrations
supabase db reset  # reset local dev DB
```

## Running locally

```bash
pnpm dev
```

## Contributing

See [CONTRIBUTING.md](../../CONTRIBUTING.md) — api section.
