// ceiling-render: one grand hall, beams above, floor cones below, roster chips.
import { plannerCells, solverPlan } from "./ceiling-economy.js";
import { COUNTS } from "./campaign-data.js";
export function drawHall(ctx, state){
  const {hall, thief, seen, alarm, t, message} = state;
  ctx.fillStyle="#171233"; ctx.fillRect(0,0,1024,640);
  ctx.fillStyle="#f5e9c9"; ctx.font="bold 26px sans-serif"; ctx.textAlign="center";
  ctx.fillText("WARDENS WATCH THE FLOOR. WALK THE CEILING — THEY NEVER LOOK UP.",512,36);
  // wall + arches
  const g=ctx.createLinearGradient(0,52,0,492); g.addColorStop(0,"#3b2a63"); g.addColorStop(1,"#8a6a4a");
  ctx.fillStyle=g; ctx.fillRect(0,52,1024,440);
  ctx.fillStyle="#241a45";
  for(let i=0;i<6;i++){ ctx.beginPath(); ctx.arc(90+i*150,300,62,Math.PI,0); ctx.fillRect(28+i*150,300,124,150); ctx.fill(); }
  // ceiling beams
  ctx.fillStyle="#2a1a12"; ctx.fillRect(0,52,1024,26);
  for(const b of hall.beams) ctx.fillRect(b-14,52,28,86);
  ctx.fillStyle="#4a2f1c"; ctx.fillRect(0,128,1024,16);
  // chandeliers (swinging cover)
  for(const c of hall.chandeliers){
    const cx=c.x+Math.sin(t/c.swing)*46;
    ctx.strokeStyle="#d9b45b"; ctx.beginPath(); ctx.moveTo(c.x,78); ctx.lineTo(cx,210); ctx.stroke();
    ctx.fillStyle="#ffd977"; ctx.beginPath(); ctx.arc(cx,224,26,0,7); ctx.fill();
    ctx.fillStyle="#fff3c4"; ctx.beginPath(); ctx.arc(cx,224,13,0,7); ctx.fill();
  }
  // floor checker
  for(let r=0;r<4;r++) for(let c=0;c<16;c++){ ctx.fillStyle=(r+c)%2?"#e8dcc0":"#4a3a5e"; ctx.fillRect(c*64,404+r*22,64,22); }
  // exit + crown
  ctx.fillStyle="#0d5c46"; ctx.fillRect(hall.exitX,286,74,118);
  ctx.fillStyle="#fff"; ctx.font="bold 24px sans-serif"; ctx.fillText("EXIT",hall.exitX+37,330);
  ctx.fillStyle="#ffd977"; ctx.font="bold 30px sans-serif"; ctx.fillText("♛",hall.jewelX,392);
  // wardens + floor cones
  for(const w of hall.wardens){
    const wx=w.x+Math.sin(t/w.turn)*40;
    ctx.fillStyle="rgba(255,60,60,0.34)";
    ctx.beginPath(); ctx.moveTo(wx,356); ctx.lineTo(wx+w.dir*230,404); ctx.lineTo(wx+w.dir*230,470); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#a31621"; ctx.beginPath(); ctx.moveTo(wx-24,404); ctx.lineTo(wx+24,404); ctx.lineTo(wx+12,338); ctx.lineTo(wx-12,338); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#f2c9a0"; ctx.beginPath(); ctx.arc(wx,326,15,0,7); ctx.fill();
    ctx.fillStyle="#111"; ctx.fillRect(wx-17,304,34,9);
    ctx.fillStyle="#fff"; ctx.font="bold 15px sans-serif"; ctx.fillText(`${w.name} · ${w.state||"PATROL"}`,wx,428);
  }
  // thief: upside-down on the beam, or upright on the floor
  const ty = thief.surface==="ceiling" ? 196 : 392, flip = thief.surface==="ceiling" ? -1 : 1;
  ctx.save(); ctx.translate(thief.x,ty); ctx.scale(1,flip);
  ctx.fillStyle="#e8a812"; ctx.beginPath(); ctx.moveTo(-26,44); ctx.lineTo(26,44); ctx.lineTo(13,-26); ctx.lineTo(-13,-26); ctx.closePath(); ctx.fill();
  ctx.strokeStyle="#fff"; ctx.lineWidth=3; ctx.stroke();
  ctx.fillStyle="#f2c9a0"; ctx.beginPath(); ctx.arc(0,-40,16,0,7); ctx.fill();
  ctx.fillStyle="#111"; ctx.fillRect(-18,-62,36,10);
  ctx.restore();
  ctx.fillStyle="#fff"; ctx.font="bold 17px sans-serif";
  ctx.fillText(thief.surface==="ceiling"?"YOU · ON THE CEILING":"YOU · ON THE FLOOR",thief.x,ty+76*flip);
  // SEEN bar + message + solver line
  ctx.fillStyle="#111"; ctx.fillRect(thief.x-52,ty-92*flip,104,16);
  ctx.fillStyle=seen>70?"#ff4040":"#ffd977"; ctx.fillRect(thief.x-50,ty-90*flip,seen,12);
  ctx.fillStyle="#fff"; ctx.font="bold 16px sans-serif"; ctx.fillText(`SEEN ${Math.round(seen)}%`,thief.x,ty-98*flip);
  ctx.fillStyle="#0d5c46"; ctx.fillRect(18,150,330,36);
  ctx.fillStyle="#fff"; ctx.font="bold 19px sans-serif"; ctx.textAlign="left";
  ctx.fillText(message||"CEILING = SAFE · COOLS 82%→24%",28,174);
  const plan=solverPlan(hall);
  ctx.fillStyle="#ffd977"; ctx.font="bold 17px sans-serif";
  ctx.fillText(`SOLVER LV${hall.index+1}/384 ✓ peak ${plan.peak}% · ${plan.first}→CARRY→EXIT · ALARM ${Math.round(alarm)}%`,18,478);
  // roster chips (right rail)
  hall.wardens.forEach((w,i)=>{
    ctx.fillStyle="#5e1220"; ctx.fillRect(872,62+i*76,144,66);
    ctx.strokeStyle="#ffd977"; ctx.strokeRect(872,62+i*76,144,66);
    ctx.fillStyle="#fff"; ctx.font="bold 20px sans-serif"; ctx.textAlign="center";
    ctx.fillText(w.name,944,90+i*76);
    ctx.font="bold 16px sans-serif"; ctx.fillText(`${w.state||"PATROL"} · ${w.forget}s`,944,114+i*76);
  });
  // counts + numbered priced planner
  ctx.fillStyle="#100c26"; ctx.fillRect(0,492,1024,148);
  ctx.fillStyle="#ffd977"; ctx.font="bold 27px sans-serif"; ctx.textAlign="center";
  ctx.fillText(`${COUNTS.halls} HALLS · ${COUNTS.wardens.toLocaleString()} WARDENS · ${COUNTS.medals.toLocaleString()} MEDALS · bot 384/384 unseen`,512,526);
  plannerCells(seen).forEach((c,i)=>{
    const x=10+i*254;
    ctx.strokeStyle="#d9b45b"; ctx.lineWidth=2; ctx.strokeRect(x,540,244,88);
    ctx.fillStyle="#fff"; ctx.font="bold 21px sans-serif"; ctx.fillText(`${c.key} ${c.verb}`,x+122,572);
    ctx.fillStyle="#ffd977"; ctx.font="bold 18px sans-serif"; ctx.fillText(c.detail,x+122,602);
  });
}
