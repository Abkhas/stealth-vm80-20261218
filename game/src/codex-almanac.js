// codex-almanac: medals, warden kinds, chandelier kinds, feedback sentences.
export const MEDALS = ["Unseen","Beam-Walker","Dustless","Crown-Carrier","Patient","Wrong-Floor"];
export const CHANDELIER_KINDS = Array.from({length:24},(_,i)=>`chandelier-${i+1}`);
export const FEEDBACK = {
  ceilingSafe:"CEILING = SAFE — they never look up",
  dust:"dust falls — HEARD, NOT SEEN",
  wrongFloor:"she searches the floor — you are above her",
  cools:"the beam cools you: 82% → 24%",
  flip:"gravity flips — the ceiling is your floor now",
};
export function medalFor(peak, carried){ return peak<=31 ? (carried?"Crown-Carrier":"Unseen") : "Patient"; }
