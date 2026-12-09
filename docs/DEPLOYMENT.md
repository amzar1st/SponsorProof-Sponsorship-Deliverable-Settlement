# Deployment provenance

## Active deployment

- Network: GenLayer Studionet, chain 61999.
- Contract: `0x7900c752f15A5010925fbBfD20ca0D838462F643`.
- Deployment transaction: `0xf324b4ed24383767360224a09a78c5c6d26c3596f533feb0dca403051c1ed8dd`.
- Deployed through Studio's built-in account `0x9bb4f2C8D1487730245071D9fB17C0A0441707b0`, with normal full consensus.
- Contract code SHA-256: `9c2d383cbc558b36e8d9c3470103028a538c602928ac823fd52ecfc73e32eb96`.
- Python runner: `py-genlayer:1jb45aa8ynh2a9c9xn3b7qqh8sm5q93hwfp7jqmwsfhh8jpz09h6`.
- Code retrieved using `client.getContractCode(address)` matched the repository file exactly. No unchanged contract was redeployed.

The active source is already present at immutable GitHub commit [fb5cb92254428c5be2cc9f2ceda9d075c5ebd51b](https://github.com/amzar1st/SponsorProof-Sponsorship-Deliverable-Settlement/blob/fb5cb92254428c5be2cc9f2ceda9d075c5ebd51b/contracts/sponsorproof.py). Later commits update frontend integration and verification documentation; the active contract hash above remains the identity check.

## Website

- Public URL: https://sponsorproof.wirymink515.chatgpt.site/
- Project identity: SponsorProof.
- Hosting project: `appgprj_6b18cfdf0e5c8191b272c9199d3ffa2e`.
- Frontend deployment identity is in `src/config.ts` and public `deployment.json`.
- Site source synchronization and GitHub use separate commit histories; contract byte hash and deployment receipt establish their common contract identity.
- Studio wallet signing is an explicit handoff. Studio has no supported cross-origin wallet bridge. The app never reads Studio private storage.

## Superseded development candidate

`0xfB0564228b9c85fD31309fc5c774cC9e949f4617` was deployed in transaction `0xc856bc1097e2b9e09ce11913fb2337aa4236f062e6813d425e9d77454fd29811` before live evidence tests exposed malformed-model-response handling. It is not the contract configured in the final app. The changed response schema and normalization justified one new deployment. Its historical tests are retained as development evidence, not relabeled as success of the active deployment.

An unverified 1 test GEN campaign on that candidate becomes permissionlessly refundable at its recorded expiry, Unix `1796875261` (10 December 2026 04:01:01 UTC). It is separate from the fully settled active deployment and uses simulated funds.
