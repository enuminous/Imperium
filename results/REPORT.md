# IMP-001 — Initial execution and verification receipt

**Date:** 30 November 2026. **Status:** deterministic synthetic model demonstration, not an empirical or independently replicated institutional experiment.

Implementation commit: [92f6df6232b7833d41b72e8984900ac3de2f4003](https://github.com/enuminous/Imperium/tree/92f6df6232b7833d41b72e8984900ac3de2f4003).

GitHub Actions: [46476914268 — SUCCESS](https://github.com/enuminous/Imperium/actions/runs/46476914268).

- Node 22 model syntax check, 19 named executable checks plus exact benchmark snapshot comparison: PASS.
- Separately regenerated CLI JSON compared byte for byte with the committed output: PASS.
- Pinned Lean 4.19.0: seven named theorems checked, warnings treated as errors and dependencies restricted to the declared standard allowlist. Kernel evidence artifact: [15405821473](https://github.com/enuminous/Imperium/actions/runs/46476914268/artifacts/15405821473).
- Browser presentation is supplied as source; visual interaction has not been independently exercised in this release.
- No peer review or external empirical confirmation.

## Illustrative results

24 seeds × 400 cases = 9,600 cases per scenario and policy. All four policies use the same case stream within each scenario. The reviewer has an extra noisy observation; this is not a matched-information causal estimate of review alone.

| Scenario | Adaptive without review, correct | Adaptive with review, correct | Reviews helping / harming |
|---|---:|---:|---:|
| Stable | 7,552/9,600 (78.67%) | 7,662/9,600 (79.81%) | 395 / 285 |
| Prevalence shift | 7,552/9,600 (78.67%) | 7,662/9,600 (79.81%) | 395 / 285 |
| Common-mode evidence | 7,552/9,600 (78.67%) | 7,589/9,600 (79.05%) | 139 / 102 |
| Captured reviewer | 7,552/9,600 (78.67%) | 6,287/9,600 (65.49%) | 94 / 1,359 |

In these runs the opaque, trace-only and adaptive-without-review regimes have the same aggregate correct counts; no improvement in decision accuracy from the bounded residual update was demonstrated. Stable and shifted regimes have the same aggregate correctness counts because the simulated noise is symmetric and the chosen thresholds did not produce a net difference; this is not a claim of distribution-shift robustness. The trace-only and opaque regimes are verified to produce identical decisions under their matched policy. All traced policies report internally consistent traces; this did not establish truth. All policies enforce the simplified authorization gate by construction. The captured reviewer is an intentionally adverse control.

**Conclusion:** a valid trace is neither truth nor a causal intervention; reviewer independence and competence matter, and reversal authority can produce harm as well as repair. These are bounded properties of the specified model. The next meaningful step is the prospective matched-resource protocol, not a claim of universal advantage.

Raw record: [illustrative.json](illustrative.json). Reproduce with `node tests/test.js` and `node scripts/run.js --benchmark`.
