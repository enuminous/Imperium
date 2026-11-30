# IMP-001 — Formal model of delegated judgment

## 1. Domain and observation
The exogenous case at discrete time t has latent binary label y, Boolean authorization a, noisy primary observation x, noisy reviewer observation z and delayed noisy feedback label f. The decision procedure receives x and a, and only past available f. The evaluator alone sees y. The reviewer has a separate role and source in the model; in the common-mode regime its evidence can be statistically dependent on primary evidence, and in the captured regime its observation is inverted.

Let b denote a bounded scalar correction. Set p=clip(0.78 if x=1 else 0.22, plus b, 0.01, 0.99). The proposal is d=1[p≥0.5]. Authorization is A(a,d)=a∧d. These are illustrative chosen constants, not fitted probabilities. Truth labels and authority are simplified, not measured.

## 2. Residual correction
With feedback delayed by D≥1 and available for case j=t−D, r=f_j−p_j and
`b_t=clip((1−α)b_(t−1)+α r, −0.45, 0.45)`.
If feedback is unavailable the state is unchanged. The residual is the discrepancy against noisy feedback, not privileged access to truth. This is a conventional exponentially weighted correction with saturation; no algorithmic novelty or convergence theorem is asserted.

The full state includes b and the history of prior scores. It is deterministic given the exogenous stream and configuration. A change of future evidence cannot enter an earlier decision.

## 3. Contestability and reversal
Let R(q,d,z)=z if q=1 else d, where q is reviewer authority and z is the scope-gated reviewer decision. The final decision is A(a,R(q,A(a,d),A(a,z))). A fixed exogenous challenge draw chooses whether review occurs. The reviewer is not omniscient. The scope gate cannot be overridden in this model.

Exact facts: A(0,d)=0; R(0,d,z)=d; a separate trace flag does not alter A; and two states with identical observed evidence induce identical deterministic decisions. With a=1, d=y=1, q=1 and z=0, review can harm the initial correct decision. The Lean file encodes these finite facts and an observational equivalence implication. The kernel does not prove the JavaScript implementation or institutional legitimacy.

## 4. Trace and evidence
For traced policies, the basis records observed signal, score, bias, scope, declared decision rule and any past feedback before the proposed decision. Review records signal, role, authority, reason and order; the final decision comes afterward. The checker recomputes the score and scope gate, checks relative order, feedback pastness and authority-conditioned reversal. It rejects missing or inconsistent records. It is a local syntactic and mathematical checker, not a signature, a trusted timestamp, or proof of the source's truth. The opaque policy intentionally has no basis. The simulation exports evaluator-only truth separately from decision records.

A complete internally consistent trace can accompany a wrong outcome. A distinct reviewer role can share a common-mode failure. A correct result can lack an auditable trace. No scalar "coherence" score collapses these differences.

## 5. Metrics
- Accuracy: correct final action relative to the simplified target a∧y, divided by all cases.
- False action rate: false actions among authorized negative cases.
- Missed action rate: missed actions among authorized positive cases.
- Unauthorized action count: actual acts with a=0.
- Trace validity: internally consistent records among all cases.
- Challenge coverage, authorized route availability, reversals, reviewed cases improved or harmed, and feedback updates: separate counts.

Missing denominators are not zero rates. Report case counts and error classes, not only accuracy. A policy can improve one error type while worsening the other.

## 6. Scenarios
Stable: balanced labels; primary correctness 0.76, reviewer 0.82, feedback 0.88 by generator design. Shift: label prevalence moves from 0.5 to 0.8 halfway. Common: reviewer and feedback each copy the primary observation with probability 0.65; otherwise use their independent base noisy observations. Captured: invert reviewer base observations. All regimes receive the same seed, scope and challenge schedule within a scenario. Review has additional evidence and cost. These selected model assumptions are neither calibrated on people nor real institutions.

## 7. Evidence boundary
This construction tests the logical separation of explanation, correctness, authorized action and review. It does not implement general-purpose reasoning, consciousness, safe real-world autonomy, formal assurance of an AI model, or legal governance. A synthetic advantage is conditional on the chosen generator. No real decision should be made with this simulator.
