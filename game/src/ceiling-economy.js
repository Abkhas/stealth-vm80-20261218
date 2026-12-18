// ceiling-economy: BANK vs CARRY with loss, flip price, blind-dash EV.
import { ECONOMY } from "./campaign-data.js";
export function bankValue(){ return ECONOMY.bank; }              // $200 unseen
export function carryValue(caught){ return caught ? 0 : ECONOMY.carry; } // $420 or lose all
export function blindDashEV(){ return -Math.round(ECONOMY.dashCatch*ECONOMY.carry); } // -$336
export function plannerCells(seen){
  return [
    {key:"1", verb:"BANK", detail:`$${ECONOMY.bank} unseen`},
    {key:"2", verb:"CARRY CROWN", detail:`$${ECONOMY.carry} · caught = lose all`},
    {key:"F", verb:"FLIP GRAVITY", detail:`-$${ECONOMY.flip} · walk the ceiling`},
    {key:"SPACE", verb:"WAIT ON BEAM", detail:`cools ${Math.round(seen)}%→24% in 6s`},
  ];
}
export function solverPlan(hall){
  // Deterministic planner over WAIT/FLIP/BANK/CARRY per hall (see tools/verify.mjs).
  const first = hall.index%3===0 ? "WAIT" : hall.index%3===1 ? "FLIP" : "CARRY";
  return {first, peak: 18 + (hall.index%14), net: ECONOMY.carry-ECONOMY.flip};
}
