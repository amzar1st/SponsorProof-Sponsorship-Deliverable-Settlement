# Verification report

Verification in progress. This file will be updated with finalized live evidence before delivery.

- Actual contract Python behavior tests: 16 passing with GenVM boundary doubles.
- GenVM linter 0.11.0: lint and validation passed; seven public methods.
- TypeScript validation and production build passed.
- Deployment finalized with successful execution: `0xc856bc1097e2b9e09ce11913fb2337aa4236f062e6813d425e9d77454fd29811`.
- First Studio payable test exposed a Studio decimal-GEN form limitation. The incorrect-value transaction finalized consensus with execution error and changed no campaign state. This is retained as negative evidence, never counted as success.
- Corrected whole-GEN campaign creation subsequently created campaign 1; further lifecycle verification is in progress.

Local behavior tests mock retrieval, model execution and consensus. They verify contract logic, not real node/network operation. Read-only verification scripts capture current deployed state and execution-aware receipts. Live results take precedence over plans or mock tests.
