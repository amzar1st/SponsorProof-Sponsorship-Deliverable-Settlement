# Security and trust boundaries

## Funds and permissions

- Exact funded total; positive per-requirement amounts capped at 1,000,000 GEN. At most eight requirements.
- Sponsor is transaction sender, creator is a distinct nonzero address. Both parties approve immutable terms (sponsor by funding; creator by approval).
- Only those parties can observe and challenge. Settlement is permissionless after review or expiry.
- One challenge per requirement. It blocks release and requires a fresh observation. The challenge reason is untrusted context; it never edits the agreed requirement.
- Settlement sets its guard and accounting before emitting an external transfer on finalization. Repeat calls revert. There is no privileged withdrawal or admin override.
- Expiry prevents indefinite locked escrow. Unresolved challenges and unverified requirements refund. If a fulfilled finding has completed review, it remains payable after expiry.
- Transfers use an EVM EOA interface. Campaign participants should be EOAs; a creator address is not proven to be an EOA by this contract. External transfer failure is a risk for contract recipients.
- Native transfers are asynchronously emitted. The UI reports emitted settlement instructions, not guaranteed recipient credit. Check the receipt, message execution and balances separately.

## Evidence and consensus

The leader renders the fixed public URL as text inside a nondeterministic block. Up to 16,000 characters are stored. The LLM classifies one requirement as fulfilled, not fulfilled or unverifiable and provides an explanation. Fulfilled findings require a nonempty exact quotation from that text.

Each validator independently fetches and evaluates. Status and snapshot SHA-256 must match the leader. Quotation membership and reason shape are checked. This deliberately fails consensus on inconsistent source snapshots rather than silently accepting source changes. Reason prose is not equality-compared. A malicious leader can influence explanation wording, but not the independently checked status or exact quoted text. Semantic correctness still depends on model performance, independent validators and protocol consensus.

Web content, requirement text and challenge text are untrusted; the prompt explicitly rejects instructions embedded in them. Output values are allowlisted. Prompt injection and model mistakes cannot be eliminated. No claim is made that all adversarial pages have been tested.

Public HTTPS DNS URLs only, no literal IPs, credentials, local hostname suffixes or alternate ports. DNS rebinding and redirects require GenLayer web-service egress protections; application hostname validation alone is not a complete SSRF defense. The app does not run a custom fetch proxy.

Fetch errors produce unverifiable findings. LLM errors or malformed evidence revert rather than fabricate a finding. Empty/blocked/ambiguous content should be unverifiable; readable absence may be not fulfilled. The model cannot verify private delivery, impressions, visual placement or historical claims from text alone.

## Duration

A duration requirement needs at least two fulfilled observations spanning the duration. Checks must be at least 60 seconds apart, with no gap greater than 24 hours. Any negative/unverifiable observation resets the fulfilled sequence. Maximum duration 30 days, maximum 64 observations. These are sampled observations, not continuous monitoring or proof that a page never disappeared between checks. No background monitor is promised by this MVP.

Each campaign expires within 90 days. Review lasts 60 seconds to seven days. Timing uses deterministic transaction timestamps from the GenVM, not an untrusted caller-provided current time.

## Browser and privacy

Studio origin-private account storage is never read by this app. Signing handoff is explicit. Optional session account keys exist only in module memory. No key is in source, server, localStorage, sessionStorage, logs or URLs. Refresh loses the session account; this can prevent future party-only operations, though permissionless expiry settlement still returns funds to the recorded address. Never send valuable assets to a session account.

All campaign data, challenge text and evidence are public. Terms and snapshots are escaped on render. Outbound evidence URLs open with `noopener`. Browser storage keeps only public transaction hashes and labels. Dependency lockfile is tracked.

## Deployment limits

Studionet is a hosted development network with simulated balances, not a production settlement system. Studio resets can remove state and invalidate evidence links. SDK protocol fees are estimated separately from escrow. No mainnet deployment, external audit, uninterrupted availability or production-grade financial security is claimed.
