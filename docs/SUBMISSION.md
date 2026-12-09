# SponsorProof — Project Explorer submission

## Identity fields

**Project name:** SponsorProof

**One-liner:** Verify sponsorship deliverables with GenLayer consensus and settle each escrow allocation after review.

**Primary topic:** Payments / creator economy. Select the closest actual option offered by the portal; these are topic suggestions, not verified portal tag names.

**Logo:** [512×512 PNG](../public/logo.png) · [SVG source](../public/logo.svg)

**Application/contribution date:** Use the date you submit. Development and live verification completed on 9 December 2026.

## Project description

Sponsors and creators can disagree about whether attribution, wording or publication requirements were met. SponsorProof replaces unilateral payment approval with an immutable, jointly approved checklist and independently checked public evidence.

A sponsor funds 1–8 requirements against a fixed blog or public newsletter URL. Each requirement has its own allocation and optional sampled publication duration. The creator approves the exact terms. GenLayer validators independently retrieve the content, assess each requirement, agree on the outcome and source hash, and validate supporting quotations. The contract preserves the text snapshot, explanation, timestamp and SHA-256 hash.

Either party can challenge an individual finding. A fresh observation records the challenge context and restarts review. Once review closes, fulfilled allocations release to the creator and other reviewed allocations refund the sponsor. Expiry recovers unverified or unresolved funds. Outcomes are FULFILLED, PARTIALLY_FULFILLED, NOT_FULFILLED and UNVERIFIABLE.

The public frontend reads live contract state, displays findings and snapshots, prepares Studio-wallet transactions and tracks pending, accepted, finalized and failed execution. Optional disposable SDK accounts support direct in-page testing without MetaMask. Finality alone is never treated as proof of successful execution.

## Why GenLayer is central

The payment gate depends on consensus about natural-language sponsorship requirements and independently retrieved public content. Validators must agree on fulfillment and snapshot hash, and quotations must occur in their source text. Deterministic logic then enforces fixed allocations, review deadlines, challenges, sampled duration, replay protection and refunds. The frontend cannot override findings or withdraw arbitrary funds.

## Working demo

Open the website and select **Campaign 1 — Acme newsletter — verified demo**. The fictional fixture has Acme attribution and lacks Orbit sponsorship. The deployed result is PARTIALLY_FULFILLED: two allocations released, one refunded. Requirement 3 retains three spaced observations and the challenge/recheck record.

**Campaign 2 — Direct app lifecycle — expiry refund** demonstrates fractional funding, distinct creator approval and expiry recovery submitted directly through the website.

## Verified results

- 17 Python contract cases and 11 transaction lifecycle checks pass.
- TypeScript and production build pass; GenVM lint/validation passed for the deployed source.
- Normal full-consensus Studio deployment; source hash matches the repository contract byte for byte.
- Funding, creator approval, positive/negative observations, multiple duration observations, challenge, recheck, restarted review, staged release and expiry refund exercised live.
- Campaign 1: 0.7 test GEN released, 0.3 refunded. Campaign 2: 0.001 refunded.
- Four external Send records independently verified finalized and credited. Contract ending balance: zero.
- Intentional duplicate settlement rejected with `Already settled`; frontend shows failed execution despite finalized consensus.
- Evidence download, session account selection, faucet, fee estimation, signed submission and receipt polling checked in the browser.

## Evidence links to paste

| Evidence type | URL |
|---|---|
| Public app | https://sponsorproof.wirymink515.chatgpt.site/ |
| GitHub repository | https://github.com/amzar1st/SponsorProof-Sponsorship-Deliverable-Settlement |
| GenLayer Explorer contract | https://explorer-studio.genlayer.com/address/0x7900c752f15A5010925fbBfD20ca0D838462F643 |
| Successful deployment | https://explorer-studio.genlayer.com/tx/0xf324b4ed24383767360224a09a78c5c6d26c3596f533feb0dca403051c1ed8dd |
| Intelligent Contract source | https://github.com/amzar1st/SponsorProof-Sponsorship-Deliverable-Settlement/blob/main/contracts/sponsorproof.py |
| Complete live verification | https://github.com/amzar1st/SponsorProof-Sponsorship-Deliverable-Settlement/blob/main/docs/TESTING.md |
| Transfer-credit ledger | https://github.com/amzar1st/SponsorProof-Sponsorship-Deliverable-Settlement/blob/main/docs/evidence/transfer-ledger.json |
| Screenshot | https://github.com/amzar1st/SponsorProof-Sponsorship-Deliverable-Settlement/blob/main/docs/evidence/overview.jpg |
| Logo download | https://sponsorproof.wirymink515.chatgpt.site/logo.png |

The full per-operation transaction table is in [TESTING.md](TESTING.md). Immutable source and deployment provenance are in [DEPLOYMENT.md](DEPLOYMENT.md).

## Network and limits to disclose

**GenLayer Studionet — chain 61999 — simulated test GEN.** This is a hosted Studio development deployment, not Bradbury/mainnet or audited production escrow. Use the exact Explorer URL above; portal acceptance of this network's evidence is a separate portal/steward decision. Do not relabel the network.

Blog and public newsletter archive text only. Duration means sampled visibility, not continuous-publication proof. Private email delivery, audience metrics and visual placement are outside scope. Source truncation, model/consensus limits, challenge-delay risks and asynchronous transfer behavior are documented in [SECURITY.md](SECURITY.md).

## Continued development

Next stages include scheduled observation services with explicit cadence policies, evidence adapters for additional public publishers, richer dispute evidence, notification delivery and migration testing on a live GenLayer testnet with production-like message and fee behavior. These are future work, not claims about this MVP.
