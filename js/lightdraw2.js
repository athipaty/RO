"use strict";
/* ================= light drawing, part 2: town details (v2.3.754, owner request: smoother on phones with little memory) =================
   Same switch as js/lightdraw.js (ldOn(), only phones that struggle). In the towns many small things were painted from
   dozens of tiny shapes on every frame, though they never change. There they are now copied from a kept picture:
   stalls, benches, planters and crates; the top of the chapel tower; stones and lily pads round the ponds; snowflakes;
   the shade at the foot of buildings. Awnings hold still there. Devices that keep up draw everything as before. */
const LD2={pics:new Map(),px:0,made:0,copied:0,bld:null,on:false,flake:null};
function ld2Clear(){for(const e of LD2.pics.values())freePic(e.c);LD2.pics.clear();LD2.px=0;if(LD2.flake)freePic(LD2.flake);LD2.flake=null;}
{const _r=render;render=function(){const on=ldOn();if(on!==LD2.on){LD2.on=on;ld2Clear();if(!on&&typeof bldCacheClear==='function')bldCacheClear();}return _r.apply(this,arguments);};}
{const _ez=enterZone;enterZone=function(){ld2Clear();return _ez.apply(this,arguments);};}
// a kept picture of what draw() paints around the point (x,y): l,t,r,b = room on each side
function ld2Pic(key,x,y,l,t,r,b,draw){const PD=picDPR();key+='|'+PD;let e=LD2.pics.get(key);
  if(e&&!e.c.width){LD2.pics.delete(key);e=null;}
  if(!e){const c=document.createElement('canvas');c.width=Math.ceil((l+r)*PD);c.height=Math.ceil((t+b)*PD);const g=c.getContext('2d');if(!g)return false;
    if(LD2.px>2.5e6)ld2Clear(); // about 10 MB at most
    g.setTransform(PD,0,0,PD,(l-x)*PD,(t-y)*PD);const main=ctx;ctx=g;try{draw();}finally{ctx=main;}
    e={c,w:c.width/PD,h:c.height/PD};LD2.px+=c.width*c.height;LD2.pics.set(key,e);LD2.made++;}
  LD2.copied++;ctx.drawImage(e.c,x-l,y-t,e.w,e.h);return true;}

/* ---- stalls, benches, planters, crates ---- */
const LD2_ROOM={stall:[80,95,80,60],bench:[45,45,45,35],planter:[30,40,30,25],crate:[32,42,32,25]};
if(typeof drawObj==='function'){const _do=drawObj;drawObj=function(o){const R=LD2.on&&o.kind==='clp'&&ctx===CTX_MAIN&&LD2_ROOM[o.ck];if(!R)return _do.apply(this,arguments);
  const p=proj(o.x,o.y),a=arguments,self=this;let k=o._ld2;
  if(!k){k=o.ck+'|'+o.v+'|'+o.along+'|'+(o.sc||1);if(Z.lvd)for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const q=proj(o.x+i*TILE,o.y+j*TILE),f=projFlat2(o.x+i*TILE,o.y+j*TILE);k+=','+Math.round((q.y-f)-(p.y-projFlat2(o.x,o.y)));}o._ld2=k;}
  if(!ld2Pic(k,p.x,p.y,R[0],R[1],R[2],R[3],()=>_do.apply(self,a)))return _do.apply(this,arguments);};}
const projFlat2=(x,y)=>(x+y)*ISO/2; // the height of a spot on flat land

/* ---- the chapel tower's top (it is drawn again over the swinging bell) ---- */
if(typeof tbChapelTop==='function'){const _ct=tbChapelTop;tbChapelTop=function(G){if(!LD2.on||ctx!==CTX_MAIN)return _ct.apply(this,arguments);
  const p=TB_P((G.tx0+G.tx1)/2,(G.ty0+G.ty1)/2,G.TH+G.BH+6);if(!ld2Pic('chtop|'+G.tx0+'|'+G.ty0,p.x,p.y,60,G.SH+30,60,50,()=>_ct(G)))return _ct.apply(this,arguments);};}

/* ---- ponds: four kinds of stone, and only those on the screen ---- */
if(typeof pondLook==='function'){const _pl=pondLook,none={pads:[],stones:[]};
  // the usual drawing gets nothing to do while the switch is on; ours follows it
  pondLook=function(){const pd=_pl();if(!pd||!LD2.on)return pd;LD2.pond=pd;return none;};
  const _dg=drawGround;drawGround=function(){LD2.pond=null;const r=_dg.apply(this,arguments),pd=LD2.pond;if(!pd)return r;
    const see=p=>p.x>camX-20&&p.x<camX+VW+20&&p.y>camY-20&&p.y<camY+VH+20;
    for(const o of pd.pads){const p=proj(o.x,o.y);if(see(p))ld2Pic('pad|'+o.r.toFixed(2)+'|'+o.a.toFixed(2),p.x,p.y,10,10,10,10,()=>{ctx.fillStyle='#4f8a3a';ctx.beginPath();ctx.ellipse(p.x,p.y,o.r,o.r*.55,0,o.a,o.a+5.6);ctx.lineTo(p.x,p.y);ctx.fill();
      if(o.r>7){ctx.fillStyle='#f4c8d8';ctx.beginPath();ctx.arc(p.x+1,p.y-1,1.8,0,7);ctx.fill();}});}
    for(const s of pd.stones){const p=proj(s.x,s.y);if(!see(p))continue;const q=Math.round(s.s*12)/12,z=Math.round(s.r*2)/2;
      ld2Pic('stone|'+q+'|'+z,p.x,p.y,8,6,8,6,()=>{const v=Math.round(150*q);ctx.fillStyle=`rgb(${v},${v-4},${v-12})`;ctx.strokeStyle='rgba(60,52,44,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(p.x,p.y,z*1.1,z*.6,0,0,7);ctx.fill();ctx.stroke();});}
    return r;};}

/* ---- snow: one flake, copied ---- */
if(typeof drawSeason==='function'){const _ds=drawSeason;drawSeason=function(){if(!LD2.on||!Z||!P||zoneId!=='town'||season()!=='snow')return _ds.apply(this,arguments);
  let c=LD2.flake;if(!c||!c.width){c=LD2.flake=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(8,8,7,0,7);g.fill();}
  const S=FEST.snow,t=performance.now()/1000;while(S.length<70)S.push({x:Math.random(),y:Math.random(),v:.04+Math.random()*.06,r:1+Math.random()*1.8,p:Math.random()*7});
  for(const f of S){f.y+=f.v/60;if(f.y>1.02){f.y=-.02;f.x=Math.random();}const r=f.r*8/7;ctx.drawImage(c,f.x*VW+Math.sin(t+f.p)*10-r,f.y*VH-r,r*2,r*2);}};}

/* ---- the foot of buildings: the grime goes into the building's picture, the shade on the ground into the ground's ---- */
if(typeof bldCacheBlit==='function'&&typeof blGrime==='function'){const _bc=bldCacheBlit,_gr=blGrime;
  // (v2.3.766) switching on in the middle of a fight threw every building picture away at once: now the old pictures stay and
  // are made again with the grime in them one at a time (b._ld2g: this building's picture has it)
  bldCacheBlit=function(b,draw){if(!blReal(b))return _bc.apply(this,arguments);if(!LD2.on)return _bc.call(this,b,()=>{b._ld2g=false;draw();});
    if(!b._ld2g&&LD.f-(LD2.swap||-99)>=30){LD2.swap=LD.f;BLD_CACHE.map.delete(b.x+','+b.y+','+b.name);}
    const ok=_bc.call(this,b,()=>{b._ld2g=true;draw();_gr(b);});if(ok&&b._ld2g)LD2.bld=b;return ok;};
  blGrime=function(b){if(LD2.on&&LD2.bld===b){LD2.bld=null;return;}return _gr.apply(this,arguments);};}
