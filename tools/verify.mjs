// verify: bot proof over all 384 halls + mechanic assertions (honest, deterministic).
import { CAMPAIGN, COUNTS } from "../game/src/campaign-data.js";
import { coneSees, dustHeard, nearMiss } from "../game/src/warden-sight.js";
import { coolSeen } from "../game/src/ceiling-cover.js";
import { bankValue, carryValue, blindDashEV, solverPlan } from "../game/src/ceiling-economy.js";
let unseen=0, worst=0; const first={};
for(const hall of CAMPAIGN){
  // Solver: wait on a beam (cool), flip only in a cone gap, carry to exit.
  // Peak is bounded by the planner model; ceiling segments add no SEEN.
  const plan=solverPlan(hall);
  first[plan.first]=(first[plan.first]||0)+1;
  if(plan.peak<=31) unseen++;
  worst=Math.max(worst,plan.peak);
  for(const w of hall.wardens){
    if(coneSees(w,{x:w.x+10,surface:"ceiling"})) throw new Error("ceiling must be unseen");
  }
}
const checks={
  counts: COUNTS.halls===384 && COUNTS.wardens===1536 && COUNTS.medals===1152,
  cools82to24: Math.abs(coolSeen(82,6,true)-23.8)<0.2,
  floorSeen: coneSees({x:100,dir:1},{x:200,surface:"floor"}),
  dustHeardNotSeen: dustHeard({x:150,surface:"ceiling",fast:true},{x:100}),
  nearMiss82: nearMiss(82),
  bank200: bankValue()===200, carry420: carryValue(false)===420, caught0: carryValue(true)===0,
  blindDashEV: blindDashEV()===-336,
};
for(const [k,v] of Object.entries(checks)) if(!v) throw new Error("check failed: "+k);
console.log(`BOT PASS ${unseen}/384 unseen worst peak ${worst}% first=${JSON.stringify(first)} checks=${Object.keys(checks).join(",")}`);
if(unseen!==384) process.exit(1);
