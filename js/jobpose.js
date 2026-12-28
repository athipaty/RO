"use strict";
/* ================= each first job stands in its own style (v2.3.763, owner request) =================
   The job cards at Guildmaster Corvin were six heroes in one and the same pose, drawn so big that they ran out of their
   cards. Here every first job has a pose of its own, wears its headpiece and holds a finer weapon, on a small stage in
   the job's colour. The headpiece switch is on for one drawing only: heroes in the world stay without (owner's rule).
   A pose uses the skill motions' machinery (js/skillact.js): hx/hy the weapon hand, ox/oy the free hand, ang the weapon
   (0 upright, + forward), lean, hop; feet = how far apart they stand, sink = how low the body goes. */
const JOB_POSE={
  // the sword planted at his side, a fist on the hip
  warden:t=>({hx:15.5,hy:-8.5+Math.sin(t*1.5)*.25,ox:-11,oy:-2.5,ang:Math.PI-.07,lean:-.03,feet:2.2,sink:0}),
  // off the ground a little, staff held out, a star turning over the open hand
  arcanist:t=>({hx:15.5,hy:-6+Math.sin(t*1.8)*.6,ox:-14.5,oy:-13+Math.sin(t*1.8+1)*.7,ang:.42+Math.sin(t*1.3)*.03,lean:-.04,hop:2.4+Math.sin(t*1.8)*.9,feet:0,sink:0}),
  // bow forward, the other hand going to the quiver on her back
  ranger:t=>({hx:14,hy:-7+Math.sin(t*1.4)*.3,ox:-10.5,oy:-17+Math.sin(t*1.4)*.5,ang:.1,lean:.03,feet:3,sink:.6}),
  // mace low at the side, a hand raised with holy light
  cleric:t=>({hx:12,hy:-3+Math.sin(t*1.4)*.3,ox:-15,oy:-13.5+Math.sin(t*1.4)*.6,ang:.85,lean:-.02,feet:.6,sink:0}),
  // low and ready to spring, the blade held back-handed across the front
  shade:t=>({hx:13,hy:-8+Math.sin(t*2.2)*.5,ox:-13,oy:-7+Math.sin(t*2.2+1)*.6,ang:2.05,lean:.13,feet:5.2,sink:3.2+Math.sin(t*2.2)*.35}),
  // the axe raised at the shoulder, a fist on the hip
  forgehand:t=>({hx:14.5,hy:-7+Math.sin(t*1.3)*.4,ox:-11,oy:-2,ang:.5+Math.sin(t*1.3)*.04,lean:-.04,feet:2.8,sink:0})};
const JP_W=74,JP_H=72;let JP_CUR=null;
const jposeOf=p=>{const f=p&&p.stand&&JOB_POSE[p.stand];return f?{...ACT_R,...f(now)}:null;};
{const _ap=actPose;actPose=function(p){return jposeOf(p)||_ap.apply(this,arguments);};}
{const _sp=swingPhase;swingPhase=function(p){return p&&p.stand?.12:_sp.apply(this,arguments);};}
{const _dh=drawHuman;drawHuman=function(x,y,body,hair,face,walk,opt){const o=JP_CUR;if(!o||!opt)return _dh.apply(this,arguments);
  const at=HW_ATK;HW_ATK={crouch:o.sink||0,stance:0};try{return _dh.call(this,x,y,body,hair,face,walk,{...opt,stance:o.feet||0});}finally{HW_ATK=at;}};}
// the stage: light in the job's colour, a disc to stand on
function jposeStage(g,c,o){const x=JP_W/2,y=JP_H-9;let l=g.createRadialGradient(x,y-26,2,x,y-24,38);l.addColorStop(0,actRGBA(c,.5));l.addColorStop(.55,actRGBA(c,.2));l.addColorStop(1,actRGBA(c,0));g.fillStyle=l;g.fillRect(0,0,JP_W,JP_H);
  g.fillStyle=actRGBA(c,.3);g.beginPath();g.ellipse(x,y,25,6.6,0,0,7);g.fill();g.strokeStyle=actRGBA(c,.75);g.lineWidth=1;g.stroke();
  g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(x,y,o.hop>1?10:15,o.hop>1?2.6:4,0,0,7);g.fill();}
function jposeGlow(x,y,r,c){const l=ctx.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,'rgba(255,255,255,.95)');l.addColorStop(.3,actRGBA(c,.7));l.addColorStop(1,actRGBA(c,0));ctx.fillStyle=l;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}
function jposeAccent(cls,o){const x=JP_W/2+o.ox,y=JP_H-9-9-o.hop+o.oy;ctx.save();
  if(cls==='arcanist'){const cy=y-8;jposeGlow(x,cy,7,'#8ab0ff');ctx.fillStyle='#eaf2ff';ctx.translate(x,cy);ctx.rotate(now*.9);ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?1.3:4;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.fill();}
  else if(cls==='cleric'){jposeGlow(x,y-5,8.5+Math.sin(now*2.4)*.8,'#ffd870');ctx.strokeStyle='#fff3c0';ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(x,y-7.5,4.6,1.7,0,0,7);ctx.stroke();}
  else if(cls==='forgehand')for(let i=0;i<4;i++){const k=(now*.45+i*.27)%1;ctx.globalAlpha=1-k;ctx.fillStyle=i%2?'#ffd060':'#ff8a3a';ctx.beginPath();ctx.arc(JP_W/2-20+i*13+Math.sin(k*6+i)*2,JP_H-10-k*34,1.1,0,7);ctx.fill();}
  ctx.restore();}
const jposePic=(cls,big)=>`<canvas class="jpcv${big?' big':''}" data-jp="${cls}" width="${JP_W*4}" height="${JP_H*4}" aria-hidden="true"></canvas>`;
function jposeDraw(cv){const cls=cv.dataset.jp,C=CLASSES[cls],f=JOB_POSE[cls];if(!P||!C||!f)return;const g=cv.getContext('2d'),wid=ITEMS[JR_WP[cls]]?JR_WP[cls]:C.gift,main=ctx,on=window.JOBHEAD_ON,sh=shadow,o={...ACT_R,...f(now)};
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.scale(cv.width/JP_W,cv.width/JP_W);jposeStage(g,C.acc||C.col,o);
  ctx=g;window.JOBHEAD_ON=true;JP_CUR=o;shadow=function(){};
  try{drawPlayer({name:P.name,look:P.look,cls,stand:cls,eq:{weapon:{id:wid}},x:JP_W/2,y:JP_H-9,face:1,back:false,moving:false,sitting:false,held:true},wid);jposeAccent(cls,o);}catch(e){}finally{ctx=main;window.JOBHEAD_ON=on;JP_CUR=null;shadow=sh;}}
let jposeLast=0,jposeRun=false;
function jposeTick(t){const l=panel.hidden?[]:panel.querySelectorAll('canvas[data-jp]');if(!l.length){jposeRun=false;return;}requestAnimationFrame(jposeTick);
  if(t-jposeLast<(typeof slowDevice==='function'&&slowDevice()?250:66))return;jposeLast=t;for(const cv of l){const b=cv.getBoundingClientRect();if(b.width&&b.bottom>0&&b.top<innerHeight)jposeDraw(cv);}}
new MutationObserver(()=>{if(panel.hidden)return;const l=panel.querySelectorAll('canvas[data-jp]');if(!l.length)return;for(const cv of l)if(!cv._jp){cv._jp=1;jposeDraw(cv);}if(jposeRun)return;jposeRun=true;requestAnimationFrame(jposeTick);}).observe(panel,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
{const st=document.createElement('style');st.textContent=`
.jpcv{display:block;width:100%;max-width:88px;height:auto;aspect-ratio:${JP_W}/${JP_H}}.jpcv.big{max-width:150px}.jsjob .jpcv{width:64px;flex:none}
.jpgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0 10px}.jpgrid>.jpick{min-width:0;overflow:hidden;padding:4px 1px 9px;border:1.5px solid var(--jc,#555);border-radius:12px;background:linear-gradient(#1c1510,#120d0a)}
.jpgrid>.jpick:active{transform:scale(.97)}
.jpick .jpname,.jconfirm .jpname,.jsjob .jpname{color:var(--jc)!important;color:color-mix(in srgb,var(--jc) 82%,#fff)!important}.jpick .jpname{font-size:15px;line-height:1.35}
.jpick small{align-self:stretch;text-wrap:balance;font-size:11.5px;line-height:1.45;color:#d8ccb4}.jpick small i,.jconfirm small i,.jsjob small i{position:relative;font-style:normal;display:inline-block;margin:0 3.5px;white-space:nowrap}:is(.jpick,.jconfirm,.jsjob) small s{position:absolute;right:-5.5px;text-decoration:none}
@media (max-width:640px){#panel .say.talk.jpsay{display:none}}`;document.head.appendChild(st);}
