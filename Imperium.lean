/- Imperium: small exact decision-gate facts, not a proof of societal validity. -/
namespace Imperium
def authorize (scope proposed : Bool) : Bool := scope && proposed
def decideWithTrace (scope proposal _trace : Bool) : Bool := authorize scope proposal
def override (authority initial reviewer : Bool) : Bool :=
  if authority then reviewer else initial
def decideWithReview (scope authority initial reviewer : Bool) : Bool :=
  authorize scope (override authority initial reviewer)

theorem unauthorized_never_acts (proposal : Bool) :
    authorize false proposal = false := by rfl

theorem trace_inert (scope proposal trace : Bool) :
    decideWithTrace scope proposal trace = authorize scope proposal := by rfl

theorem unauthorized_reviewer_inert (initial reviewer : Bool) :
    override false initial reviewer = initial := by rfl

theorem scope_survives_review (authority initial reviewer : Bool) :
    decideWithReview false authority initial reviewer = false := by rfl

theorem observational_equivalence {X Y A : Type} (obs : X → Y)
    (decide : Y → A) (x y : X) (h : obs x = obs y) :
    decide (obs x) = decide (obs y) := congrArg decide h

theorem same_signal_different_states :
    (fun _ : Bool => true) false = (fun _ : Bool => true) true ∧
      false ≠ true := by decide

theorem reviewer_can_harm :
    authorize true true = true ∧ decideWithReview true true true false = false := by decide

end Imperium

#print axioms Imperium.unauthorized_never_acts
#print axioms Imperium.trace_inert
#print axioms Imperium.unauthorized_reviewer_inert
#print axioms Imperium.scope_survives_review
#print axioms Imperium.observational_equivalence
#print axioms Imperium.same_signal_different_states
#print axioms Imperium.reviewer_can_harm
