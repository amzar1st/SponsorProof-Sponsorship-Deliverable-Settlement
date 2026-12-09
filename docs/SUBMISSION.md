# SponsorProof — Project Explorer draft

## Identity

Project name: SponsorProof

One-liner: Verify public sponsorship deliverables with GenLayer consensus and settle each escrow allocation after a challenge period.

Suggested category: Creator economy / Payments (choose the closest available portal tags).

## Problem

Sponsors and creators can disagree about whether attribution, agreed wording or public publication requirements were met. A unilateral approval button gives one party control over payment. SponsorProof records jointly approved terms and independently evaluated evidence before settlement.

## What is built

A public campaign workspace, a deployed GenLayer Intelligent Contract, native test GEN escrow, creator approval of immutable weighted requirements, public URL observations with quotations and SHA-256 snapshots, one challenge per requirement, fresh rechecks, sampled duration checks, staged settlement and expiry refunds. The frontend reads live deployed state and tracks pending, accepted, finalized and failed execution. Studio built-in account signing uses explicit handoff; optional disposable SDK accounts support direct in-app tests without MetaMask.

## Why GenLayer

Validators independently retrieve the public source and assess each natural-language requirement. They must agree on verdict and source snapshot hash, and validate the evidence quotation. Those consensus findings gate the deterministic escrow policy. This is an evidence settlement workflow, not a generic AI response tool.

## Evidence

- Repository: https://github.com/amzar1st/SponsorProof-Sponsorship-Deliverable-Settlement
- Website: https://sponsorproof.wirymink515.chatgpt.site
- Contract: https://explorer-studio.genlayer.com/address/0xfB0564228b9c85fD31309fc5c774cC9e949f4617
- Deployment: https://explorer-studio.genlayer.com/transactions/0xc856bc1097e2b9e09ce11913fb2337aa4236f062e6813d425e9d77454fd29811
- Network: GenLayer Studionet, chain 61999. This is a Studio development deployment, not Bradbury/mainnet.
- Full live test record: docs/TESTING.md and docs/evidence/.
- Logo source: public/logo.svg. A PNG will be included for portal upload.

## Scope and limitations

Blog and public newsletter archive text only. Duration means sampled visibility across multiple times, not continuous-publication proof. No private delivery/audience verification. Studionet balances are simulated and state may reset. Transfer emission and recipient credit are distinguished. See docs/SECURITY.md.

Submission readiness remains subject to the completed live verification report and the portal accepting this network's contract evidence. Do not describe this as a production escrow service.
