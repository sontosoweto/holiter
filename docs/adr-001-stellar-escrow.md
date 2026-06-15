# ADR 001 — Stellar as the escrow settlement layer

**Status:** Accepted  
**Date:** 2024

## Context

HOLITER needs a blockchain layer for trustless fund locking, multisig authorisation, and automatic refunds via timelock. Options considered: Ethereum/EVM, Solana, Stellar.

## Decision

Use Stellar (via the JavaScript stellar-sdk) for escrow accounts.

## Rationale

- **Low fees** — Stellar transaction fees are fractions of a cent, suitable for small social commerce deals (< $500).
- **Built-in multisig** — Stellar accounts natively support multi-signature with weighted thresholds, removing the need for a custom smart contract VM.
- **Timelock via time-bounds** — Stellar transactions support `minTime`/`maxTime` fields, enabling automatic expiry without on-chain code.
- **Stellar Anchor ecosystem** — On/off ramps to fiat via Stellar Anchors reduce card-payment complexity.
- **stellar-sdk (JS)** — Mature, well-documented SDK that works in both Node.js (API/contracts) and React Native (app).

## Consequences

- Contributors need to understand Stellar's account model (vs. EVM contract model).
- Testing requires Stellar testnet accounts (free via Friendbot).
- Dispute arbitration requires a third signer key held by the protocol or a DAO — governance model TBD.
