// warden-sight: floor cones, ceiling immunity, dust heard-not-seen, memory.
export function coneSees(warden, thief){
  if (thief.surface === "ceiling") return false; // they never look up
  const dx = thief.x - warden.x;
  return Math.sign(dx) === warden.dir && Math.abs(dx) < 230 && thief.surface === "floor";
}
export function seenRate(warden, thief, chandelierCover){
  if (!coneSees(warden, thief)) return 0;
  return chandelierCover ? 9 : 46; // %/s on the floor; chandelier glare halves it
}
export function dustHeard(thief, warden){
  // Fast ceiling steps shake dust down: heard within 180px, never seen.
  return thief.surface === "ceiling" && thief.fast && Math.abs(thief.x-warden.x) < 180;
}
export function nearMiss(seen){ return seen >= 70 && seen < 100; }
export function memorySearch(warden, lastFloorX){
  return {state:"SEARCHING", targetX:lastFloorX, forget:warden.forget,
    line:`${warden.name} SEARCHES THE FLOOR · forgets ${warden.forget}s`};
}
export function alarmStep(alarm, seen){ return Math.min(100, alarm + (seen>70?6:seen>40?2:-1)); }
