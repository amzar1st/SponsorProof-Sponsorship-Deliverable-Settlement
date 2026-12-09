# SponsorProof verification report

Verified on **9 December 2026** against the live GenLayer Studionet RPC and public Studio Explorer. All GEN amounts below are **simulated test GEN**.

## Deployment identity

- Contract: [`0x7900c752f15A5010925fbBfD20ca0D838462F643`](https://explorer-studio.genlayer.com/address/0x7900c752f15A5010925fbBfD20ca0D838462F643)
- [Finalized successful deployment](https://explorer-studio.genlayer.com/tx/0xf324b4ed24383767360224a09a78c5c6d26c3596f533feb0dca403051c1ed8dd)
- Chain 61999; RPC `https://studio.genlayer.com/api`.
- Deployed source retrieved through the SDK matches `contracts/sponsorproof.py` byte for byte: SHA-256 `9c2d383cbc558b36e8d9c3470103028a538c602928ac823fd52ecfc73e32eb96`.
- Source was deployed with Studio's built-in account and normal full consensus, never leader-only execution.

## Automated checks

- **17 Python contract behavior cases passed**, executing the actual contract with isolated GenVM boundary doubles.
- **11 transaction lifecycle checks passed**, including pending states, accepted versus finalized, execution errors despite finality, cancellation, timeout, unknown execution, and Studio value-only transfers.
- TypeScript type checking and Vite production build passed.
- GenVM linter 0.11.0 lint and validation passed for this unchanged contract source (seven public methods). GitHub CI also runs these checks.
- [Successful earlier GitHub CI run](https://github.com/amzar1st/SponsorProof-Sponsorship-Deliverable-Settlement/actions/runs/48226518383). Inspect the repository's latest Actions run for the final documentation/UI update.

Python tests cover exact funding, party authorization, independent allocations and conservation, duration spacing, negative observations, challenge limits and review restart, expiry recovery, invalid evidence, fabricated quotations, unavailable pages, source disagreement, URL bounds and duplicate settlement. Mocks verify deterministic application behavior; they do not stand in for deployed validator execution.

## Live campaign 1: sponsorship checklist

The public, explicitly fictional [Developer Weekly fixture](https://sponsorproof.wirymink515.chatgpt.site/evidence/developer-weekly.html) names Acme as sponsor and does not name Orbit as its actual sponsor. This demonstrates live retrieval; it is not a commercial partnership claim.

| Operation | Verified evidence |
|---|---|
| Exact 1 GEN funding | [Create campaign](https://explorer-studio.genlayer.com/tx/0xb88fa6d7a571e5b20c19de5923e49594d98a52bf491c9380e523d784dc61d989) |
| Approval from distinct built-in creator account | [Approve](https://explorer-studio.genlayer.com/tx/0xedc1308fccd84f83f483192c9acee7d3f7c53b4f167835483f0e328a115a303b) |
| First Acme duration observation; duration still unverifiable | [Observe](https://explorer-studio.genlayer.com/tx/0x7a4bf6ea6818f9f87215e9cc5d1f98516676ac59f53617edba5bba3fa1370b79) |
| Acme attribution fulfilled, exact quotation retained | [Observe requirement 1](https://explorer-studio.genlayer.com/tx/0x0795bdce0f4281fcc612aeb30c770b7c1811a237046869cdbd13b0185a615986) |
| Orbit sponsorship not fulfilled | [Observe requirement 2](https://explorer-studio.genlayer.com/tx/0xc26a8f2599bae18d256b7b5c5ab53186f4d8d831ee315b6a1eea75f6133424fa) |
| Second spaced Acme duration observation | [Observe](https://explorer-studio.genlayer.com/tx/0x688e6e560a034efbcae7e88db291f1883e03f14d096b8dcc5fd0482c01dd67b0) |
| Challenge changes finding to unverifiable and blocks ordinary release | [Challenge](https://explorer-studio.genlayer.com/tx/0x6c375449adbe2864e7ac4ab09580032b78865b17422fa308c4678ed80e7394a3) |
| Fresh recheck, challenge context retained, review restarted | [Recheck](https://explorer-studio.genlayer.com/tx/0x713620b98c7cd618a59e7292f94111c8101748d1610ac77e174874544774f599) |
| Attribution allocation settled, 0.4 GEN | [Settlement](https://explorer-studio.genlayer.com/tx/0x2dd2c21798fe7780454f2b41c55d225c6eabda2f999f62d7487aaca19ad5b6a5) |
| Unmet allocation refunded, 0.3 GEN | [Settlement](https://explorer-studio.genlayer.com/tx/0xfdc841abe77a74e155d806705cba639efcb06be9475b82967b6cc6515d747428) |
| Duration allocation settled after restarted review, 0.3 GEN | [Settlement](https://explorer-studio.genlayer.com/tx/0x0d0325030643ab43fad558bcf9afffe44f48b09e330b1302edcfbb0435f839d9) |
| Intentional duplicate settlement rejected with `Already settled` | [Finalized execution error](https://explorer-studio.genlayer.com/tx/0x8b827cd3cadde564e7530a6abc323babff57e279ad6e1ba96f473862eedc2a14) |

All successful parent transactions above finalized with `FINISHED_WITH_RETURN`. The duplicate finalized consensus with `FINISHED_WITH_ERROR`; it is a **successful negative test**, not a payment success. The frontend displayed `Failed: FINISHED_WITH_ERROR` and no second payout occurred.

Campaign 1 ends `PARTIALLY_FULFILLED`, with all three requirements settled: **0.7 GEN released + 0.3 GEN refunded = 1 GEN**. Three duration snapshots, their timestamps, exact quotations, challenge reason and SHA-256 hashes are retained in [campaigns.json](evidence/campaigns.json).

## Live campaign 2: direct website transaction lifecycle

Two disposable in-page SDK accounts were used to verify the optional direct signing path, separate from Studio accounts. Faucet funding, creator/sponsor switching, fee estimation and signed submission worked without MetaMask or exporting a Studio key.

| Operation | Verified evidence |
|---|---|
| Fund checklist with 0.001 GEN through website | [Create](https://explorer-studio.genlayer.com/tx/0xb01d2c7e8e5a2d091e37a43a3202bdd6ab9f98031375fbf12e0374eed1f87f45) |
| Approve from different session account | [Approve](https://explorer-studio.genlayer.com/tx/0x3d9ec431a6701c5aee65e7e3479e54568473582f6bce3a3b1cbe117a48aca87d) |
| Refund unverified allocation after expiry through website | [Settle](https://explorer-studio.genlayer.com/tx/0xa1135047b120109eac2dc7f371c493d90f84ce6941bfd23c908bf0eee982f904) |

All three finalized successfully. The UI showed pending/accepted states separately from finality and reloaded live contract state. The campaign ends `UNVERIFIABLE` with its single allocation settled and **0.001 GEN refunded**.

## Recipient-credit verification

Settlement emission alone is not proof of payment. The four corresponding value-only Send transactions were checked independently: correct source contract, correct recipient, exact value, `FINALIZED`, and **`value_credited: true`**.

| Transfer | Amount | Finalized credited Send |
|---|---:|---|
| Attribution to creator | 0.4 GEN | [Receipt](https://explorer-studio.genlayer.com/tx/0x82f718a49b02bbfeba4173bdc5f613c4245130dc0982d7203e1fcaeec3285222) |
| Unmet allocation to sponsor | 0.3 GEN | [Receipt](https://explorer-studio.genlayer.com/tx/0x46c61bb30662284bef76493fde64dfedec6c7ab36293f15b77dda517cf9aa5d1) |
| Duration to creator | 0.3 GEN | [Receipt](https://explorer-studio.genlayer.com/tx/0x6281898795c2bf57543d8ecd02041e73d18271955d6a60c9ae1a6724ec3d8870) |
| Expiry recovery to session sponsor | 0.001 GEN | [Receipt](https://explorer-studio.genlayer.com/tx/0x2661481f7d5dbced73e1a8bba3655fa5b3f208e83241745adeb76e50d1e2d409) |

See [transfer-ledger.json](evidence/transfer-ledger.json). Studio Send records have no validator execution and the SDK can derive an `undetermined` consensus outcome for them; this is not interpreted as a failed transfer when their finalized credit flag is true.

The contract's ending balance is **zero**. The session sponsor balance rose by exactly **0.001 GEN**. The Studio creator's gross balance rose by **1.7 GEN**, including an additional **1 GEN increase** whose origin was not independently traced; it is not presented as a 1.7 GEN campaign payout. Transfer receipts establish the campaign's exact 0.7 GEN creator credits.

## Browser checks

Verified on the public deployed website:

- Campaign creation form, requirement allocation, review dialog and exact arguments.
- Studio signing handoff and deployed contract link; no cross-origin wallet claim.
- Optional session-account selection, faucet, fee estimation, signed create/approve/refund.
- Live campaign list/detail reads, positive and negative findings, duration observations, quotations, hashes and retained source snapshots.
- Pending, accepted, finalized and failed transaction display; tracking never resubmits.
- Evidence JSON download parsed successfully: campaign 1, partial fulfillment, 0.7/0.3 amounts and observation counts `[1,1,3]`.
- Desktop presentation inspected. Responsive CSS is implemented; a separate mobile-device/browser run was not performed.

Screenshots: [Overview](evidence/overview.jpg), [Evidence findings](evidence/campaign-evidence.jpg), [Failed transaction](evidence/failed-transaction.jpg).

## Retained failures and limits

The first development candidate (`0xfB0564228b9c85fD31309fc5c774cC9e949f4617`) exposed malformed model evidence and live-page assumptions, so its failed observation is not counted as successful evidence. Only changed source was redeployed; the final deployment was reused thereafter. The old test campaign is outside the final app deployment and its unverified escrow becomes refundable at its recorded expiry.

Studio v0.123.7 rejects fractional GEN in its payable form. Tests used whole-GEN funding there; the website's SDK path correctly accepted 0.001 GEN. An ambiguous RPC/HTML error was reconciled against state and Explorer history before retrying the unsent duration observation. A generic SDK simulation error is retained in `early-settlement-simulation.json` but explicitly excluded as proof of the guard.

This is a Studionet development MVP, not audited production escrow. Duration is sampled visibility, not continuous-publication proof. Private newsletter delivery, audience metrics and visual placement are outside scope. Portal acceptance of Studionet evidence is a separate steward/portal decision.
