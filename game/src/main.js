// main: playable loop — move, flip gravity, wait on beams, bank or carry the crown.
import { CAMPAIGN } from "./campaign-data.js";
import { coneSees, dustHeard, nearMiss, memorySearch, alarmStep } from "./warden-sight.js";
import { coolSeen, chandelierCoverAt, flipSurface } from "./ceiling-cover.js";
import { bankValue, carryValue } from "./ceiling-economy.js";
import { FEEDBACK } from "./codex-almanac.js";
import { drawHall } from "./ceiling-render.js";
const canvas=document.getElementById("game"), ctx=canvas.getContext("2d");
let level=16, hall=CAMPAIGN[level], thief={x:300,surface:"ceiling",fast:false};
let seen=82, alarm=22, money=0, carried=false, message=FEEDBACK.ceilingSafe, last=performance.now(), t=0;
const keys={};
addEventListener("keydown",e=>{
  keys[e.key.toLowerCase()]=true;
  if(e.key.toLowerCase()==="f"){ thief.surface=flipSurface(thief); money-=35; message=FEEDBACK.flip; }
  if(e.key==="1"){ money+=bankValue(); next("BANKED $200 unseen"); }
  if(e.key==="2"){ carried=true; message="CROWN CARRIED — caught = lose all"; }
  if(e.key.toLowerCase()==="n") next("next hall");
  if(e.key.toLowerCase()==="r") reset();
});
addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);
function reset(){ hall=CAMPAIGN[level]; thief={x:300,surface:"ceiling",fast:false}; seen=40; carried=false; }
function next(msg){ level=(level+1)%384; reset(); message=msg; }
function step(now){
  const dt=Math.min(0.05,(now-last)/1000); last=now; t+=dt;
  thief.fast = !!(keys["shift"]);
  const speed = thief.fast?300:170;
  if(keys["a"]||keys["arrowleft"]) thief.x=Math.max(40,thief.x-speed*dt);
  if(keys["d"]||keys["arrowright"]) thief.x=Math.min(850,thief.x+speed*dt);
  let spotted=false;
  for(const w of hall.wardens){
    if(coneSees(w,thief)){ spotted=true; seen+= (chandelierCoverAt(hall,thief.x,t)?9:46)*dt; }
    if(dustHeard(thief,w)){ w.state="HEARD"; message=FEEDBACK.dust; }
    if(nearMiss(seen) && thief.surface==="ceiling"){ w.state="WARY"; message=memorySearch(w,thief.x).line; }
  }
  if(!spotted) seen=coolSeen(seen,dt,thief.surface==="ceiling"||keys[" "]);
  alarm=alarmStep(alarm,seen);
  if(seen>=100){ money+=carryValue(true)-money; message="CAUGHT — lose all. R retry"; seen=100; }
  if(thief.x>790 && thief.surface==="floor"){ money+=carried?carryValue(false):bankValue(); next("EXIT unseen"); }
  drawHall(ctx,{hall,thief,seen,alarm,t,message});
  requestAnimationFrame(step);
}
requestAnimationFrame(step);
