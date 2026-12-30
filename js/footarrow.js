"use strict";
/* ================= the arrow at a new player's feet (v2.3.816, owner request) =================
   "I like the way you show the direction in the guild war": the same arrow on the ground round the hero's feet
   (js/warfloors.js), in gold, for the first steps (js/tutorial.js) and after them until the first job is chosen.
   It follows the way one can really walk, round houses and water, to what the step needs: a monster, the loot, the gate,
   Elder Hollis; then to whatever the goal line says. While it shows, the hand at the edge of the screen (js/tutpoint.js)
   and the small round arrow (js/goal.js) stay away, so only one thing points. Settings: "Goal arrow" turns it off after
   the first steps. */
const FA={on:false,t:0,path:null,k:'',an:null,at:0};
// the shape: a circle on the ground squeezed to half its height; wider behind the hero, so it never covers the face
function faShape(px,py,an,c,b){ctx.save();ctx.translate(px,py);ctx.scale(1,.5);ctx.rotate(an);ctx.translate(74+b+Math.max(0,-Math.sin(an))*72,0);ctx.lineJoin='round';
  for(const [w,s] of [[7,'rgba(12,10,20,.75)'],[0,c]]){ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(-6,-17);ctx.lineTo(0,0);ctx.lineTo(-6,17);ctx.closePath();if(w){ctx.strokeStyle=s;ctx.lineWidth=w;ctx.stroke();}else{ctx.fillStyle=s;ctx.fill();}}ctx.restore();}
// where to: {x,y,near} or null
function faGoal(){if(!running||!P||P.dead||!Z||ctx!==CTX_MAIN||typeof panelKind!=='undefined'&&panelKind&&!panel.hidden)return null;
  if(typeof P.tut==='number'){const w=TP.w;return w&&!w.walk?{x:w.x,y:w.y,near:100}:null;}
  if(P.cls!=='novice'||!goalOn()||P.target&&!P.target.dead||typeof bossNow==='function'&&bossNow())return null;
  const p=GOAL.t&&GOAL.pt;return p?{x:p.x,y:p.y,near:100}:null;}
// the first spot of the way that is a few steps ahead; the way is looked up again only when you or the goal changed tile
function faAim(g){const f=v=>Math.floor(v/TILE),k=zoneId+f(P.x)+','+f(P.y)+','+f(g.x)+','+f(g.y);
  if(k!==FA.k&&(now-FA.t>.5||now<FA.t||!FA.path)){FA.k=k;FA.t=now;FA.path=findPath(f(P.x),f(P.y),f(g.x),f(g.y))||[];}
  if(FA.path)for(const q of FA.path)if(Math.hypot(q.x-P.x,q.y-P.y)>110)return q;return g;}
function faDraw(){FA.on=false;const g=faGoal();if(!g||Math.hypot(g.x-P.x,g.y-P.y)<g.near){FA.an=null;return;}
  const a=faAim(g),p=proj(P.x,P.y),q=proj(a.x,a.y),to=Math.atan2((q.y-p.y)*2,q.x-p.x);
  // it turns smoothly at a corner
  if(FA.an==null)FA.an=to;else{const d=Math.atan2(Math.sin(to-FA.an),Math.cos(to-FA.an));FA.an+=d*Math.min(1,Math.max(0,now-FA.at)*9);}
  FA.at=now;FA.on=true;faShape(p.x,p.y,FA.an,'#ffd24a',Math.sin(now*5)*3);}
{const _df=drawFx;drawFx=function(){const r=_df.apply(this,arguments);try{faDraw();}catch(e){}return r;};}
