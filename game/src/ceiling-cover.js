// ceiling-cover: beams are safe, chandeliers swing cover, waiting cools SEEN.
export function onBeam(thief, hall){ return thief.surface==="ceiling" && hall.beams.some(b=>Math.abs(b-thief.x)<70); }
export function coolSeen(seen, seconds, onCeiling){
  // The priced wait: 82% -> 24% in 6s on a beam (about 9.7%/s).
  return onCeiling ? Math.max(0, seen - 9.7*seconds) : seen;
}
export function chandelierCoverAt(hall, x, t){
  return hall.chandeliers.some(c=>{
    const cx = c.x + Math.sin(t/c.swing)*46; // swinging glare = moving cover
    return Math.abs(cx-x) < 64;
  });
}
export function flipCost(){ return 35; }
export function flipSurface(thief){ return thief.surface==="ceiling" ? "floor" : "ceiling"; }
