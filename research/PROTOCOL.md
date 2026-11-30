# IMP-002 — Prospective independent evaluation protocol

**Status: draft, NOT FROZEN / NOT RUN.** The illustrative deterministic benchmark included in the repository is a separate executed demonstration, not a confirmatory evaluation. Do not tune this protocol against an intended independent holdout.

## Question
Does an auditable, independently contestable policy improve error correction under matched resources and independent evidence? Does it remain useful under common-mode failure, noisy feedback, capture, delay and strategic obstruction?

## Design before holdout
Freeze actual task family, admissible decisions, authority and reversal rules, independent reviewer eligibility, evidence provenance, missingness, harm-weighted endpoints, budget and seed splits. Use independently authored labels or verified outcomes. Match data, observation access, latency, compute and human-review budget where possible. A four-arm factorial among traced policies must separate feedback adaptation from reviewer information and authority. Include a same-information reviewer, independent-information reviewer, non-authorized reviewer, and randomized sham reviewer as explicit comparators. Test false actions and missed actions separately, with a prespecified absolute ceiling on unauthorized action and a meaningful operational correction target. Freeze uncertainty and multiplicity procedures and stopping rule before execution.

## Negative controls
1. Same evidence and score, trace toggled: outputs must match.
2. Same reviewer and evidence, authority disabled: reviewer cannot reverse.
3. No feedback: adaptive state must not learn.
4. Shared-source evidence: a second role is not independent corroboration.
5. Captured reviewer: review may degrade outcomes.
6. Tampered record, post-hoc basis, unauthorized reversal: checker rejects.
7. Ground-truth substitution without observation change: policy output must be unchanged.
8. Publication of a correction must identify downstream dependencies, not silently overwrite historical evidence.

## Evaluation
Primary outcomes: predeclared decision loss under explicit costs, false actions and missed actions with denominators, unauthorized actions, appropriate vs inappropriate reversals, latency, resource consumption and disagreement. Compare paired case outcomes, report uncertainty at the independent case/family level. Assess trace integrity separately against independent records. Record reviewer common-mode failure and capture indicators. Require independent execution from a pinned commit with complete input provenance.

## Disposition
PASS only for a frozen test's declared estimand with all mandatory gates satisfied. FAIL if the predeclared endpoint or safety condition fails. UNRESOLVED if the design, evidence, execution or custody is inadequate. A successful synthetic simulation cannot validate legal authority, real-world safety, AGI, or physical EFMW. Publish failed tests as readily as positive ones.
