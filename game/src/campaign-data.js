// campaign-data: 384 halls = 32 wings x 12 ceiling layouts, deterministic.
export const WINGS = ["Library","Chapel","Theatre","Vault","Gallery","Observatory","Archive","Ballroom"];
export const WARDENS = [
  {name:"VERA", turn:2.4, forget:6, kind:"floor-warden"},
  {name:"CASPIAN", turn:3.6, forget:9, kind:"dust-listener"},
  {name:"ODETTE", turn:2.9, forget:12, kind:"chandelier-watcher"},
  {name:"BRUNO", turn:4.1, forget:8, kind:"door-keeper"},
];
export const ECONOMY = {bank:200, carry:420, flip:35, wait:0, dashCatch:0.8};
export function hallAt(index){
  const wing = Math.floor(index/12), layout = index%12;
  let seed = (index+1)*2654435761 >>> 0;
  const rnd = () => (seed = (seed*1664525+1013904223)>>>0) / 4294967296;
  const wardens = WARDENS.map((w,i)=>({...w, x:140+Math.floor(rnd()*620), dir:rnd()<0.5?-1:1,
    phase:Math.floor(rnd()*8), speed:1+Math.floor(rnd()*2)}));
  return {index, wing, layout, place:`${WINGS[wing%8]} Wing ${wing+1}`, wardens,
    beams:[90,210,330,450,570,690].map(x=>x+layout*4),
    chandeliers:[220,470,720].map((x,i)=>({x:x+((layout+i)%3)*18, swing:2+((index+i)%5)})),
    exitX:800, jewelX:640+layout*6, medals:3, dawn:90-(index%40)};
}
export const CAMPAIGN = Array.from({length:384},(_,i)=>hallAt(i));
export const COUNTS = {halls:384, wardens:1536, medals:1152, chandelierKinds:24};
