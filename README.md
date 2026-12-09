# SponsorProof

**Sponsorship deliverable settlement, backed by public evidence.**

SponsorProof gives sponsors and creators an immutable, jointly approved checklist. GenLayer validators retrieve public article or newsletter archive text, evaluate each requirement, preserve quotations and SHA-256 snapshots, and reach consensus before deterministic escrow settlement.

- Website: https://sponsorproof.wirymink515.chatgpt.site
- Contract: [`0x7900c752f15A5010925fbBfD20ca0D838462F643`](https://explorer-studio.genlayer.com/address/0x7900c752f15A5010925fbBfD20ca0D838462F643)
- Network: **GenLayer Studionet**, chain **61999**, RPC `https://studio.genlayer.com/api`
- [Open contract in Studio](https://studio.genlayer.com/contracts?import-contract=0x7900c752f15A5010925fbBfD20ca0D838462F643)
- [Verification evidence](docs/TESTING.md) · [Security model](docs/SECURITY.md) · [Submission text](docs/SUBMISSION.md)

## Trust problem

A sponsor may dispute attribution or wording after a creator publishes. A creator may dispute a sponsor's refusal to release payment. SponsorProof makes the terms, evidence and challenge process visible to both parties. Payout is tied to independently checked requirements rather than a unilateral approval button.

## Workflow

1. Sponsor creates 1–8 requirements with individual wei allocations, a fixed public HTTPS URL, expiry and challenge window; sends exactly the allocation total.
2. Creator approves the exact checklist. Terms cannot subsequently change.
3. Either party requests observations. Leader and validators independently fetch public text and evaluate fulfillment.
4. Each observation retains source text (first 16,000 characters), hash, quotation, reason and transaction timestamp.
5. One challenge per requirement blocks settlement. A fresh observation reevaluates the original requirement and records the challenge context. Review restarts.
6. After review, anyone can settle a requirement. Fulfilled allocations emit transfers to the creator; other reviewed findings refund the sponsor. At expiry, unreviewed or unresolved allocations refund. Already fulfilled reviewed allocations remain payable.

Outcomes: `FULFILLED`, `PARTIALLY_FULFILLED`, `NOT_FULFILLED`, `UNVERIFIABLE`. Partial is an aggregate over independent requirement findings; no AI-selected percentage determines payment.

## Wallet flow

**Default: GenLayer Studio built-in account.** The frontend prepares exact method arguments and value, links to the deployed contract in Studio, and follows a pasted transaction hash. Studio has no supported cross-origin wallet bridge. No MetaMask, private-key export, hidden wallet reads or shared signing server is used.

**Optional direct app testing:** two disposable accounts created using `genlayer-js` sign transactions in the page. These are separate from Studio accounts. Private keys stay in memory and are lost on refresh; only test GEN should be used. Use the wallet menu, select sponsor/creator, request faucet funds, and submit from the review dialog. Reads and receipt polling always use the deployed contract.

Studio v0.123.7's payable form accepts whole GEN values via `BigInt(input) * 10^18`; decimal GEN input is rejected. For Studio signing use a whole-GEN escrow total. Direct SDK signing accepts fractional GEN. Do not enter wei into Studio's GEN field.

## Run

Requires Node 22+ and Python 3.11+.

```sh
npm ci
npm test
npm run build
npm run dev
```

```sh
python -m pip install genvm-linter==0.11.0
genvm-lint check contracts/sponsorproof.py
node scripts/verify.mjs
```

`npm test` executes actual Python contract code with isolated GenVM boundaries and transaction lifecycle tests. Mocked tests are not proof of deployed consensus; see the evidence report for live checks. Both live demo campaigns are fully settled: 0.7 GEN released, 0.301 GEN refunded, four finalized credited transfers, and zero contract balance. The suite includes 17 contract cases and 11 lifecycle checks.

## Source map

| Path | Purpose |
|---|---|
| `contracts/sponsorproof.py` | Intelligent Contract, consensus rules and native escrow |
| `src/chain.ts` | SDK, fee estimation, ephemeral signer and execution-aware receipts |
| `src/main.ts` | Responsive campaign workspace, checklist, evidence, challenges and transactions |
| `src/config.ts` | Verified deployment identity and network links |
| `tests/` | Contract behavior and lifecycle regressions |
| `scripts/` | Read-only evidence verification |
| `public/evidence/` | Clearly labeled public test article |
| `docs/` | Architecture, limitations, tests and submission evidence |

## Important limits

This is a development deployment using simulated GEN. Do not use real funds. Studio state can reset. Sampling cannot prove continuous publication; invisible placement, private delivery and audience metrics are outside scope. Settlement records transfer emission separately from recipient credit. No upgrade/admin withdrawal exists. Unilateral challenge abuse is bounded to one challenge per requirement but can still delay or cause a refund if rechecking is not completed. See [SECURITY.md](docs/SECURITY.md).

MIT licensed.

## Verified demo

![SponsorProof settled campaign workspace](docs/evidence/overview.jpg)

[Download the 512×512 portal logo](public/logo.png). The complete submission text and exact transaction links are in [docs/SUBMISSION.md](docs/SUBMISSION.md).
