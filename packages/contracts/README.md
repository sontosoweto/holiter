# @holiter/contracts

Stellar escrow logic for HOLITER.

## Modules

| File | Responsibility |
|---|---|
| `escrow.js` | Create escrow account, set up multisig signers and timelock |
| `lock.js` | Lock buyer funds into the escrow account |
| `release.js` | Release funds to seller on buyer confirmation |
| `refund.js` | Refund buyer on deadline expiry |
| `dispute.js` | Raise dispute; arbitration key resolves it |

## Running tests

```bash
pnpm test
```

Tests run against Stellar testnet. Set `STELLAR_HORIZON_URL=https://horizon-testnet.stellar.org` in your `.env`.

## Contributing

See [CONTRIBUTING.md](../../CONTRIBUTING.md) — contracts section.
