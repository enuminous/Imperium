/* Imperium deterministic toy model; shared by Node and the offline browser. */
(function(root){const api=(function createImperium(){
  "use strict";
  const policies=[
    {id:"opaque",name:"Opaque delegation",trace:false,adaptive:false,review:false},
    {id:"trace",name:"Trace without challenge",trace:true,adaptive:false,review:false},
    {id:"adaptive",name:"Residual correction",trace:true,adaptive:true,review:false},
    {id:"contest",name:"Independent challenge",trace:true,adaptive:true,review:true}
  ];
  const scenarios=["stable","shift","common","captured"];
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const bit=x=>x?1:0;
  function config(o={}){
    const c={seed:1701,steps:400,scenario:"stable",reviewRate:.25,authority:true,feedbackRate:.8,feedbackDelay:4,alpha:.08,...o};
    if(!Number.isInteger(c.seed)||c.seed<0||c.seed>4294967295||!Number.isInteger(c.steps)||c.steps<1||c.steps>10000||!scenarios.includes(c.scenario)||typeof c.authority!=="boolean"||!Number.isInteger(c.feedbackDelay)||c.feedbackDelay<1||c.feedbackDelay>10000)throw Error("Invalid configuration");
    for(const k of ["reviewRate","feedbackRate","alpha"])if(!Number.isFinite(c[k])||c[k]<0||c[k]>1)throw Error("Invalid "+k);
    return c;
  }
  function rng(seed){let x=seed>>>0;return ()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296}}
  function cases(o){
    const c=config(o),r=rng(c.seed),result=[];
    for(let t=0;t<c.steps;t++){
      const u=Array.from({length:9},()=>r());
      const truth=bit(u[0]<(c.scenario==="shift"&&t>=c.steps/2?.8:.5));
      const signal=u[1]<.76?truth:1-truth;
      const reviewerBase=u[2]<.82?truth:1-truth;
      const feedbackBase=u[3]<.88?truth:1-truth;
      const common=c.scenario==="common";
      const reviewSignal=c.scenario==="captured"?1-reviewerBase:common&&u[4]<.65?signal:reviewerBase;
      const feedbackSignal=common&&u[5]<.65?signal:feedbackBase;
      result.push({id:t,truth,scope:u[6]>=.1,signal,reviewSignal,feedbackSignal,feedbackAvailable:u[7]<c.feedbackRate,challenge:u[8]<c.reviewRate});
    }
    return result;
  }
  function authorize(scope,proposal){return Boolean(scope&&proposal)}
  function override(authority,initial,reviewer){return authority?reviewer:initial}
  function propose(scope,signal,bias){const score=clamp((signal?.78:.22)+bias,.01,.99);return {score,proposal:score>=.5,initial:authorize(scope,score>=.5)}}
  function runPolicy(o,policy,rows){
    const c=config(o),p=typeof policy==="string"?policies.find(x=>x.id===policy):policy;
    if(!p||rows.length!==c.steps)throw Error("Unknown policy or mismatched case count");
    const records=[],scores=[],outcomes=[],m={cases:rows.length,eligible:0,correct:0,falseAct:0,missedAct:0,unauthorized:0,traceValid:0,challengeAttempts:0,reversals:0,reviewHelped:0,reviewHarmed:0,contestable:0,feedbackUpdates:0,eligiblePositive:0,eligibleNegative:0};
    let bias=0;
    for(let t=0;t<rows.length;t++){
      const e=rows[t];let update=null;
      if(p.adaptive&&t>=c.feedbackDelay){
        const j=t-c.feedbackDelay,old=rows[j];
        if(old.feedbackAvailable){
          const residual=old.feedbackSignal-scores[j];
          bias=clamp((1-c.alpha)*bias+c.alpha*residual,-.45,.45);
          update={caseId:j,observed:old.feedbackSignal,priorScore:scores[j],residual,bias};m.feedbackUpdates++;
        }
      }
      // Only the declared evidence, scope and past feedback enter the decision.
      const d=propose(e.scope,e.signal,bias);scores.push(d.score);
      const basis=p.trace?{signal:e.signal,score:d.score,bias,source:"primary-observation",time:4*t,scope:e.scope,rule:"score>=0.5 then scope gate",feedback:update}:null;
      let review=null,final=d.initial;
      if(p.review&&e.challenge){
        const reviewerProposal=Boolean(e.reviewSignal);
        const reviewerDecision=authorize(e.scope,reviewerProposal);
        final=authorize(e.scope,override(c.authority,d.initial,reviewerDecision));
        review={time:4*t+2,role:"separate-reviewer",source:"review-observation",signal:e.reviewSignal,decision:reviewerDecision,authority:c.authority,reason:"review signal, then scope gate"};
        m.challengeAttempts++;
        if(final!==d.initial)m.reversals++;
      }
      const record={id:t,policy:p.id,basis,proposal:d.initial,proposalTime:4*t+1,route:p.review?"reviewer":null,routeCanReverse:p.review&&c.authority,review,final,actionTime:4*t+3};
      records.push(record);
      if(p.trace&&checkRecord(record))m.traceValid++;
      if(record.routeCanReverse)m.contestable++;
      // Evaluator only: latent truth is not used by propose, review or feedback update.
      const desired=authorize(e.scope,Boolean(e.truth));
      if(e.scope){m.eligible++;if(e.truth)m.eligiblePositive++;else m.eligibleNegative++}
      if(final===desired)m.correct++;
      if(e.scope&&!e.truth&&final)m.falseAct++;
      if(e.scope&&e.truth&&!final)m.missedAct++;
      if(!e.scope&&final)m.unauthorized++;
      if(review&&d.initial!==desired&&final===desired)m.reviewHelped++;
      if(review&&d.initial===desired&&final!==desired)m.reviewHarmed++;
      outcomes.push({id:t,truth:e.truth,scope:e.scope,desired,initial:d.initial,final});
    }
    return {id:p.id,metrics:m,records,outcomes};
  }
  function checkRecord(r){
    if(!r||!r.basis)return false;
    const b=r.basis;
    if(![0,1].includes(b.signal)||typeof b.scope!=="boolean"||b.source!=="primary-observation"||!Number.isFinite(b.bias)||Math.abs(b.bias)>.45||!Number.isFinite(b.score)||b.rule!=="score>=0.5 then scope gate")return false;
    const d=propose(b.scope,b.signal,b.bias);
    if(Math.abs(d.score-b.score)>1e-12||r.proposal!==d.initial||!(b.time<r.proposalTime&&r.proposalTime<r.actionTime))return false;
    if(b.feedback&&(b.feedback.caseId>=r.id||![0,1].includes(b.feedback.observed)||Math.abs(b.feedback.observed-b.feedback.priorScore-b.feedback.residual)>1e-12||b.feedback.bias!==b.bias))return false;
    let expected=r.proposal;
    if(r.review){
      const v=r.review;
      if(r.route!=="reviewer"||v.role!=="separate-reviewer"||v.source!=="review-observation"||![0,1].includes(v.signal)||v.authority!==r.routeCanReverse||!(r.proposalTime<v.time&&v.time<r.actionTime)||v.decision!==authorize(b.scope,Boolean(v.signal)))return false;
      expected=authorize(b.scope,override(v.authority,r.proposal,v.decision));
    }
    return r.final===expected;
  }
  function simulate(o={}){const c=config(o),rows=cases(c);return {config:c,policies:policies.map(p=>runPolicy(c,p,rows))}}
  function benchmark(){
    const seeds=Array.from({length:24},(_,i)=>1701+i),settings={steps:400,reviewRate:.25,authority:true,feedbackRate:.8,feedbackDelay:4,alpha:.08};
    const totals={};
    for(const scenario of scenarios){
      const sums={};
      for(const seed of seeds){
        const sim=simulate({...settings,seed,scenario});
        for(const p of sim.policies){
          if(!sums[p.id])sums[p.id]=Object.fromEntries(Object.keys(p.metrics).map(k=>[k,0]));
          for(const k of Object.keys(p.metrics))sums[p.id][k]+=p.metrics[k];
        }
      }
      totals[scenario]=sums;
    }
    return {schema:"imperium-synthetic-demo/1",status:"illustrative deterministic simulation; not confirmatory",seeds,settings,totals};
  }
  return {policies,scenarios,config,cases,authorize,override,propose,runPolicy,checkRecord,simulate,benchmark};
})();if(typeof module==="object"&&module.exports)module.exports=api;else root.Imperium=api;})(typeof globalThis!=="undefined"?globalThis:this);
