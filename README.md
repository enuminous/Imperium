# IMPERIUM
### The Butlerian Inconvenience · EFMW and the governance of delegated judgment

> **The question is not whether a machine can think. It is whether anyone may delegate judgment without retaining the means to correct it.**

Monolithic LLC / eNuminous · November 30, 2026. Unofficial literary and technical research project inspired by the supplied essay and EFMW's evidence-bounded verification program. No affiliation with the Dune rights holders.

[Founding essay](essays/THE_BUTLERIAN_INCONVENIENCE.md) · [Interactive laboratory](index.html) · [Research specification](research/MODEL.md) · [Charter](docs/CHARTER.md) · [Evidence ledger](research/CLAIMS.md)

## What is Imperium?

Imperium makes the institutional problem of delegated judgment inspectable. It distinguishes a decision, the evidence that supports it, the actor authorized to make it, the route to challenge it, and the person or institution able to reverse it. A perfectly reproducible decision can still be wrong. An independent reviewer can still be wrong. A permission to object without reversal authority is not an effective challenge route.

This is not a physical EFMW field theory, an AGI test, or proof of a new universal law. It is an executable, falsifiable toy model and literary research program.

## The four institutional regimes

| Regime | Trace | Residual update | Reviewer |
|---|---|---|---|
| Opaque delegation | No | No | No |
| Trace without challenge | Yes | No | No |
| Residual correction | Yes | Yes | No |
| Independent challenge | Yes | Yes | Sampled, may reverse with authority |

Each regime receives the same primary case sequence. The final regime has an additional noisy reviewer observation; it is not an equal-information causal test of review alone. Review can help or harm; common-mode errors and captured reviewers are explicit controls. The source of truth is the simulation evaluator, never a decision input.

## Explore

Open `index.html` locally in a browser. No server, packages or external assets are needed. The browser and Node use the same model. The laboratory lets readers change the scenario, seed, review rate, authority and feedback availability, compare outcome errors and trace validity, examine individual records and export JSON. The displayed record checker tests internal consistency, not authenticity or factual accuracy.

## Reproduce

```sh
node tests/test.js
node scripts/run.js stable 1701 400
node scripts/run.js --benchmark
lean Imperium.lean
```

Node 22 is the CI target; Lean v4.19.0 is pinned, with no Mathlib dependency. The [initial verification run](https://github.com/enuminous/Imperium/actions/runs/46476914268) succeeded on the [pinned implementation](https://github.com/enuminous/Imperium/tree/92f6df6232b7833d41b72e8984900ac3de2f4003): 20 JavaScript checks, byte-identical benchmark regeneration and seven Lean theorem axiom checks. See [verification and results](results/REPORT.md). The sample results in [results/illustrative.json](results/illustrative.json) are deterministic synthetic outputs, not independent confirmation or a preregistered empirical benchmark.

## Research layers

- [Charter of non-abdication](docs/CHARTER.md): rights, boundaries, independent review and governance failure.
- [Formal model](research/MODEL.md): observation, decision, residual, authorization, challenge, error accounting and exact counterexamples.
- [Protocol](research/PROTOCOL.md): prospective independent evaluation and release gates.
- [Claims ledger](research/CLAIMS.md): what is established, what is merely constructed, and what remains unknown.
- [Literary program](essays/IMPERIAL_ARCHIVES.md): the Ixian allegory as a sequence of research questions.
- [Executed benchmark and verification receipt](results/REPORT.md), [source code](src/imperium.js), [tests](tests/test.js), [Lean kernel](Imperium.lean), [workflow](.github/workflows/verify.yml).

## Connections and attribution

[EFMW](https://github.com/enuminous/EFMW) · [Error-propagation corrigendum](https://github.com/enuminous/EFMW/blob/main/review/ERROR_PROPAGATION_CORRIGENDUM_2026-11-30.md) · [Autonomy](https://github.com/enuminous/Autonomy) · [Coordination / Orion](https://github.com/enuminous/Coordination) · [Devs 2.0](https://github.com/enuminous/Devs2.0) · [Monolithic Zoo](https://github.com/enuminous/Monolithic-Zoo-Lean4) · [Journal of Mathematical Shitposting](https://github.com/enuminous/Mathematics-and-Elite-Squad-Dynamics).

The links express conceptual and review relationships, not proven equivalence. Orion and TriSphere originate in A. Beth Jones's research; no assignment or license of her work is asserted or implied. The founding essay is supplied text; model, code and extensions are AI-assisted Monolithic research materials. No new license for the essay or third-party material is selected here. Frank Herbert's fictional setting and names are used for commentary and literary criticism, not presented as Monolithic property.

**The proofs must flow. The authority to challenge them must flow too.**
