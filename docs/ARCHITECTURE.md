# Architecture

The static TypeScript/Vite frontend reads the immutable SponsorProof deployment through `genlayer-js` and Studionet RPC. It supports default Studio signing handoff and optional ephemeral in-page SDK signing. Optional writes estimate protocol fees before signed submission. Receipt polling is read-only; a timeout never causes resubmission. Acceptance and finality are displayed separately, and execution failures are checked even for finalized consensus.

The Python Intelligent Contract uses `TreeMap[str, str]` for versioned JSON campaign records and a monotonically increasing campaign counter. JSON avoids nested storage aliasing: every mutation loads and explicitly rewrites the campaign. Requirements each hold independent allocation, status, observations, challenge guard, review timestamp and settlement guard.

Native escrow is received only by `create_campaign`. Consensus-agreed findings determine deterministic per-requirement payment. Transfers emit on `finalized`. One contract serves many campaigns without mixing their allocated accounting. No mutable configuration or owner withdrawal exists.

## Consensus rules

1. Retrieve source text on each node inside a nondeterministic block.
2. Classify against the original requirement; treat the requirement, content and dispute as data.
3. Leader validates output schema, allowed verdict, bounded reason and quote, and quotation membership.
4. Validators repeat evaluation, require exact status and snapshot hash agreement, and verify the proposed quote against their own snapshot.
5. Persist the agreed finding outside the nondeterministic block, append transaction time, update sampled-duration status, then open review if ready.

## Settlement policy

| Condition | Allocation result |
|---|---|
| Creator not approved; expiry reached | Sponsor refund |
| Fulfilled, review ended, no unresolved challenge | Creator release |
| Other reviewed verdict, review ended | Sponsor refund |
| Incomplete duration or unresolved challenge; expiry reached | Sponsor refund |
| Active challenge period or no observation before expiry | Wait |
| Already settled | Revert |

Consensus is central to the product: it transforms public evidence into the finding that gates escrow release. The UI cannot override a verdict or send arbitrary withdrawals.
