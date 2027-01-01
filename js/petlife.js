"use strict";
/* ================= pets that help, grow and have moods (v2.3.576, user request: pet ideas 1, 2 and 3) =================
   1. A helping move for each kind of pet, used by itself while it is out and happy (50+), never stronger than you:
        Sproutling  Sap Sip       now and then gives you back a little SP when you are low
        Hopper      Fetch         hops over to loot lying near you and brings it to your bag
        Mossbug     Moss Mend     heals you a little when you are hurt
        Thornling   Thorn Jab     jabs the monster you are fighting
        Grey Lupe   Pack Howl     a short howl: a little more ATK for a few seconds
        Mushcap     Sleepy Spores puffs spores that slow the monster you are fighting
        Cave Bat    Nip           darts in and nips the monster you are fighting
        Dune Scarab Shell Up      when you are hurt and low, it braces: more DEF for a few seconds
        Frost Wisp  Frost Breath  a cold breath that slows and stings the monster you are fighting
   2. Pet levels: the pet learns from every monster you beat together (Lv 1 to 10). Each level makes it a little
      bigger, its move a little stronger and quicker; at Lv 5 it sparkles, at Lv 10 it glows gold.
   3. Moods and tricks: a hungry pet shows a biscuit bubble, a delighted one hearts and notes, and if you stand still
      a while it curls up and snoozes. Tricks (Sit, Spin, Jump) from its window or /trick: everyone nearby sees them.
      Each kind has a favourite snack (a monster material): it fills it right up and gives a Treat for 10 minutes
      (its move comes round faster).
   Its bonus, happiness and bond (js/pets.js, js/stables.js) are unchanged. */
(function(){
if(typeof PETS==='undefined')return;
const T=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
// kind -> move: name, Thai name, cooldown (s), what it does
const PL_MOVE={
  sproutling:{n:'Sap Sip',th:'จิบน้ำยาง',cd:16,kind:'sp',col:'#9ad860'},
  hopper:{n:'Fetch',th:'คาบของ',cd:3,kind:'fetch',col:'#e8c890'},
  mossbug:{n:'Moss Mend',th:'มอสรักษา',cd:18,kind:'heal',col:'#7fd38a'},
  thornling:{n:'Thorn Jab',th:'แทงหนาม',cd:9,kind:'hit',k:.14,col:'#c8e070'},
  greylupe:{n:'Pack Howl',th:'หอนเรียกฝูง',cd:28,kind:'howl',col:'#d0d8e8'},
  mushcap:{n:'Sleepy Spores',th:'สปอร์ง่วงนอน',cd:14,kind:'slow',col:'#e0b0e8'},
  cavebat:{n:'Nip',th:'งับ',cd:6,kind:'hit',k:.09,col:'#c890ff'},
  scarab:{n:'Shell Up',th:'หดในกระดอง',cd:24,kind:'shell',col:'#e8c060'},
  frostwisp:{n:'Frost Breath',th:'ลมหายใจน้ำแข็ง',cd:13,kind:'frost',k:.06,col:'#bfeeff'},
};
// favourite snacks: monster materials each kind loves
const PL_FAV={sproutling:'sap',hopper:'turnip',mossbug:'bogmoss',thornling:'riverreed',greylupe:'fang',mushcap:'mudclump',cavebat:'wispglow',scarab:'pebble',frostwisp:'wispbreath'};
const PL_MAX=10,plNeed=lv=>12+lv*8; // kills from one level to the next: 20, 28, 36 ...
const plLv=p=>Math.max(1,Math.min(PL_MAX,Math.floor(+p.lv||1)));
const PL={cd:0,tr:null,trSeq:0,idle:0,lastX:0,lastY:0,mood:'',moodT:0,fetch:null};
const pOn=()=>typeof petOut==='function'&&petOut()&&P.pet.happy>=PET_FOND;
const pow=()=>1+(plLv(P.pet)-1)*.08;              // move strength: +8% a level
const cdK=()=>(1-(plLv(P.pet)-1)*.04)*(P.pet.treat>Date.now()?.7:1); // quicker with levels and a Treat
const say=(txt,col)=>{const w=PETW.me;if(w)floatT(w.x,w.y-w.d.size*2-14,txt,col||'#ffd0ea',12);};
const mName=k=>T(PL_MOVE[k].n,PL_MOVE[k].th);
function fighting(){const t=P.target;return t&&!t.dead&&t.d&&!t.pvp&&dist(P,t)<260?t:null;}
// the pet darts to a spot and back (drawn), a ring and spark where it lands
function dash(w,m,col){w.dash={x0:w.x,y0:w.y,m,t0:now};fx.push({k:'ring',x:m.x,y:m.y,r:22,col,t0:now+.15,dur:.35});fx.push({k:'spark',x:m.x,y:m.y-m.d.size,t0:now+.15,dur:.25,r:rnd(0,6)});}
function useMove(){const k=P.pet.k,M=PL_MOVE[k],w=PETW.me;if(!M||!w)return false;const tg=fighting();
  if(M.kind==='hit'||M.kind==='frost'){if(!tg)return false;const d=Math.max(1,Math.round((S.atk||10)*M.k*pow()));dash(w,tg,M.col);
    setTimeout(()=>{try{if(!tg.dead&&P&&!P.dead){hurtMob(tg,d,false);if(M.kind==='frost')slowMob(tg,2+plLv(P.pet)*.1);}}catch(e){}},150);}
  else if(M.kind==='slow'){if(!tg)return false;dash(w,tg,M.col);slowMob(tg,2.5+plLv(P.pet)*.15);for(let i=0;i<5;i++)fx.push({k:'spark',x:tg.x+rnd(-12,12),y:tg.y-rnd(4,22),t0:now+.1+i*.05,dur:.4,r:rnd(0,6),col:M.col});}
  else if(M.kind==='heal'){if(P.hp>S.maxhp*.7)return false;healP(Math.round(S.maxhp*.04*pow()));fx.push({k:'ring',x:P.x,y:P.y,r:30,col:M.col,t0:now,dur:.5});}
  else if(M.kind==='sp'){if(P.sp>S.maxsp*.6)return false;const n=Math.round(S.maxsp*.05*pow());P.sp=Math.min(S.maxsp,P.sp+n);floatT(P.x,P.y-30,'+'+n+' SP','#7ab0f0',15);}
  else if(M.kind==='howl'){if(!tg)return false;P.buffs.__pethowl={name:mName(k),until:now+6+plLv(P.pet)*.4,b:{atkpct:Math.round(4*pow())}};S=computeStats();fx.push({k:'ring',x:w.x,y:w.y,r:46,col:M.col,t0:now,dur:.6});}
  else if(M.kind==='shell'){if(P.hp>S.maxhp*.5||!tg)return false;P.buffs.__petshell={name:mName(k),until:now+6,b:{def:Math.round(6*pow())}};S=computeStats();fx.push({k:'ring',x:P.x,y:P.y,r:34,col:M.col,t0:now,dur:.6});}
  else if(M.kind==='fetch'){if(PL.fetch)return false;let best=null,bd=170;for(const l of loot){if(l.tooHeavy||l.exp<now+1)continue;if(!l.gold&&carryWeight()+itemWeight(l.id)>maxWeight())continue;const d=Math.hypot(l.x-P.x,l.y-P.y);if(d<bd){bd=d;best=l;}}
    if(!best)return false;PL.fetch={l:best,t0:now};return true;}
  if(M.kind!=='fetch')say(mName(k),M.col);sfx(M.kind==='howl'?'jobup':'pop');w.heart=M.kind==='heal'||M.kind==='sp'?now:w.heart;return true;}
// Hopper: hop to the loot, pick it up, hop back
function fetchStep(w,dt){const F=PL.fetch;if(!F)return false;const l=F.l;
  if(loot.indexOf(l)<0||now-F.t0>6){PL.fetch=null;return false;}
  const d=Math.hypot(l.x-w.x,l.y-w.y);if(d<10){pickUp(l);PL.fetch=null;say(T('Fetch!','คาบมาแล้ว!'),'#e8c890');w.heart=now;return false;}
  const sp=230*dt;w.x+=(l.x-w.x)/d*Math.min(sp,d);w.y+=(l.y-w.y)/d*Math.min(sp,d);w.moving=true;w.face=l.x>w.x?1:-1;return true;}

/* ---- each frame: moves, growth, moods ---- */
{const _nt=netTick;netTick=function(dt){
  // keep the pet where the old step put it while it fetches
  const w0=PETW.me,fx0=w0&&PL.fetch?{x:w0.x,y:w0.y}:null;
  _nt.apply(this,arguments);if(!P)return;
  const w=PETW.me;
  if(w&&fx0&&w===w0){w.x=fx0.x;w.y=fx0.y;fetchStep(w,dt);}
  if(w){const lv=plLv(P.pet);plGrow(w,lv);
    // stood still a while: it curls up
    if(Math.hypot(P.x-PL.lastX,P.y-PL.lastY)>2||P.target){PL.idle=0;PL.lastX=P.x;PL.lastY=P.y;}else PL.idle+=dt;
    if(pOn()&&!P.dead){PL.cd-=dt;if(PL.cd<=0){if(useMove())PL.cd=PL_MOVE[P.pet.k].cd*cdK();else PL.cd=.6;}}}
  for(const [peer,ww] of PETW.them){const o=NET.others.get(peer);if(o&&o.pt){plGrow(ww,o.pt.lv||1);
    if(o.pt.ts&&o.pt.ts!==ww._ts){ww._ts=o.pt.ts;if(ww._ts0!==undefined)ww.trick={id:o.pt.tr,t0:now};ww._ts0=1;}ww.md=o.pt.md||'';ww.ac=o.pt.ac;}}};}
function plGrow(w,lv){if(!w._s0)w._s0=w.d.size;w.lv=lv;w.d.size=Math.round(w._s0*(1+(lv-1)*.04));}

/* ---- levels: every monster you beat together ---- */
{const _km=killMob;killMob=function(m){const mine=m&&!m.dead&&(m.myDmg||0)>0;const r=_km.apply(this,arguments);
  try{if(mine&&typeof petOut==='function'&&petOut()){const p=P.pet,lv=plLv(p);if(lv<PL_MAX){p.px=(+p.px||0)+(m.d.boss?10:m.d.mini?4:1);
    if(p.px>=plNeed(lv)){p.px=0;p.lv=lv+1;const w=PETW.me;sfx('jobup');if(w){fx.push({k:'lvl',x:w.x,y:w.y-24,t0:now,dur:1.8,txt:'♥ Lv '+(lv+1),col:'#ff9ad0'});w.heart=now;}
      addLog(T(`${petName(p)} grew to Lv ${lv+1}! Its ${PL_MOVE[p.k].n} is stronger now.`,`${petName(p)} โตขึ้นเป็น Lv ${lv+1}! ท่า${PL_MOVE[p.k].th}แรงขึ้นแล้ว`),'l-rare');if(lv+1===5||lv+1===10)addLog(T(`${petName(p)} has grown a new shape!`,`${petName(p)} เปลี่ยนรูปร่างใหม่แล้ว!`),'l-rare');save();}}}}catch(e){}
  return r;};}

/* ---- what others see: level, mood and the last trick ---- */
function plMood(p){if(!p)return'';if(p.happy<35)return'hungry';if(PL.idle>25)return'sleepy';if(p.happy>=80)return'happy';return'';}
{const _pp=petPresence;petPresence=function(){const o=_pp.apply(this,arguments);if(!o)return o;const p=P.pet;o.lv=plLv(p);const md=plMood(p);if(md)o.md=md;if(PL.tr){o.tr=PL.tr;o.ts=PL.trSeq;}return o;};}
{const _pr=petRead;petRead=function(v){const o=_pr.apply(this,arguments);if(!o)return o;const lv=Math.floor(+v.lv);o.lv=lv>=1&&lv<=PL_MAX?lv:1;
  o.md=['hungry','sleepy','happy'].includes(v.md)?v.md:'';o.tr=['sit','spin','jump','pat'].includes(v.tr)?v.tr:null;o.ts=Number.isInteger(v.ts)&&v.ts>0&&v.ts<1e6?v.ts:0;return o;};}

/* ---- tricks ---- */
function doTrick(id){if(!(P.pet&&petOk(P.pet)&&P.pet.out&&PETW.me)){addLog(T('Call your companion out first (/pet).','เรียกสัตว์เลี้ยงออกมาก่อน (/pet)'),'l-bad');return;}
  if(!['sit','spin','jump','pat'].includes(id))id='jump';const w=PETW.me;w.trick={id,t0:now};PL.tr=id;PL.trSeq++;PL.idle=0;sfx('pop');
  if(P.pet.happy<100&&!(PL.trickT>now-30)){P.pet.happy=Math.min(100,P.pet.happy+3);PL.trickT=now;}w.heart=now;}
const _cc=chatCommand;chatCommand=function(k,arg){if(k==='trick'){doTrick(String(arg||'jump').trim().toLowerCase());return true;}return _cc.apply(this,arguments);};
if(typeof CMD_HELP!=='undefined')CMD_HELP.push(['/trick sit|spin|jump|pat','your pet does a trick everyone can see']);

/* ---- favourite snack ---- */
function feedFav(){const p=P.pet;if(!(p&&petOk(p)))return;const id=PL_FAV[p.k];if(!invFind(id))return;
  takeItem(id);p.happy=100;p.treat=Date.now()+600000;S=computeStats();sfx('rare');const w=PETW.me;if(w){w.heart=now;fx.push({k:'ring',x:w.x,y:w.y,r:30,col:'#ff9ad0',t0:now,dur:.6});}
  addLog(T(`${petName(p)} loves ${ITEMS[id].name}! Full of joy, and its ${PL_MOVE[p.k].n} comes round faster for 10 minutes.`,`${petName(p)} ชอบ ${ITEMS[id].name} มาก! มีความสุขเต็มที่ และใช้ท่า${PL_MOVE[p.k].th}ได้ถี่ขึ้น 10 นาที`),'l-good');save();refreshPanel();}
PANEL_ACTS.petfav=feedFav;
PANEL_ACTS.pettrick=a=>doTrick(a);

/* ---- the pet window: level, its move, favourite, tricks ---- */
{const _pp=PANELS.pet;PANELS.pet=function(){let h=_pp.apply(this,arguments);const p=P.pet;if(!(p&&petOk(p)))return h;
  const lv=plLv(p),M=PL_MOVE[p.k],fav=PL_FAV[p.k],have=(invFind(fav)||{}).n||0,need=plNeed(lv),xp=Math.min(need,+p.px||0),treat=p.treat>Date.now()?Math.ceil((p.treat-Date.now())/60000):0;
  const what={sp:T('gives you back a little SP when you are low','คืน SP ให้นิดหน่อยตอน SP เหลือน้อย'),fetch:T('fetches loot lying near you','คาบของที่ตกอยู่ใกล้ๆ มาให้'),heal:T('heals you a little when you are hurt','รักษาคุณนิดหน่อยตอนบาดเจ็บ'),
    hit:T('jabs the monster you are fighting','จู่โจมมอนสเตอร์ที่คุณสู้อยู่'),howl:T('a little more ATK for a few seconds','ATK เพิ่มนิดหน่อยชั่วครู่'),slow:T('slows the monster you are fighting','ทำให้มอนสเตอร์ที่สู้อยู่ช้าลง'),
    shell:T('more DEF for a few seconds when you are low','DEF เพิ่มชั่วครู่ตอนเลือดเหลือน้อย'),frost:T('slows and stings the monster you are fighting','ทำให้มอนสเตอร์ช้าลงและเจ็บนิดหน่อย')}[M.kind];
  const add=`<h3>${T('Level','เลเวล')} ${lv}${lv>=PL_MAX?' · '+T('max','สูงสุด'):''}</h3>`+(lv<PL_MAX?`<div class="petbar plxp" role="meter" aria-valuemin="0" aria-valuemax="${need}" aria-valuenow="${xp}" aria-label="${T('Pet level','เลเวลสัตว์เลี้ยง')}"><i style="width:${Math.round(xp/need*100)}%"></i></div><div class="sub">${T(`Beat ${need-xp} more monsters together to grow.`,`สู้ชนะด้วยกันอีก ${need-xp} ตัวเพื่อโตขึ้น`)}</div>`:'')+
    `<div class="sub plmove">✦ <b>${esc(mName(p.k))}</b>: ${what}${treat?` <span class="gold">· ${T('Treat','ขนมโปรด')} ${treat}m</span>`:''}</div>`+
    `<h3>${T('Tricks','ท่าโชว์')}</h3><div class="tbtns pltricks" style="justify-content:flex-start">${['sit','spin','jump'].map(t=>`<button class="btn small" data-act="pettrick" data-arg="${t}" ${p.out?'':'disabled'}>${{sit:T('Sit','นั่ง'),spin:T('Spin','หมุนตัว'),jump:T('Jump','กระโดด')}[t]}</button>`).join('')}`+
    `<button class="btn small" data-act="petfav" ${have?'':'disabled'}>${T('Favourite','ของโปรด')}: ${esc(ITEMS[fav].name)} (${have})</button></div>`;
  const i=h.indexOf('<h3>Happiness');return i>=0?h.slice(0,i)+add+h.slice(i):h+add;};}
if(typeof TH!=='undefined')Object.assign(TH,{});

/* ---- drawing: the dash, tricks, growth glow and mood bubbles ---- */
{drawPet=function(w){const s=w.d.size;let tx=0,ty=0,sx=1,sy=1,rot=0,face0=w.face;
  if(w.dash){const u=(now-w.dash.t0)/.4;if(u>=1)w.dash=null;else{const m=w.dash.m,k=Math.sin(Math.min(1,u)*Math.PI);tx=(m.x-w.x)*k*.85;ty=(m.y-w.y)*k*.85-k*10;}}
  const tr=w.trick;if(tr){const u=(now-tr.t0)/1.2;if(u>=1)w.trick=null;else if(tr.id==='jump'){ty-=Math.abs(Math.sin(u*Math.PI*2))*16;sy=1+Math.sin(u*Math.PI*2)*.06;}
    else if(tr.id==='spin'){const h0=tr.h0??(tr.h0=w._m3h??w.hd??-.78);w.hd=w._m3h=h0+u*Math.PI*4;ty-=Math.sin(u*Math.PI)*4;}else if(tr.id==='sit'){sy=1-.22*Math.min(1,u*4);sx=1+.1*Math.min(1,u*4);}
    else if(tr.id==='pat'){const q=Math.abs(Math.sin(u*Math.PI*3));sy=1-.12*q;sx=1+.07*q;if(u<.9&&(w._pat??-9)<now-.22){w._pat=now;fx.push({k:'spark',x:w.x+rnd(-9,9),y:w.y-s*2-rnd(0,8),t0:now,dur:.35,r:rnd(0,6),col:'#ff9ad0'});}}}
  const md=w===PETW.me?plMood(P&&P.pet):w.md;const rest=md==='sleepy'&&!tr&&!w.moving&&!w.dash; // each kind sleeps its own way (js/petlook.js)
  w._nap=Math.max(0,Math.min(1,(w._nap||0)+(rest?.03:-.12)));if(w===PETW.me)w.ac=P&&P.pet?P.pet.ac:null;plkOrn(w,(w._nap>.5)||!!(w.trick&&w.trick.id==='pat'));
  // gold glow at Lv 10, sparkles from Lv 5
  const lv=w.lv||1;if(lv>=5){ctx.save();const g=ctx.createRadialGradient(w.x+tx,w.y+ty-s,1,w.x+tx,w.y+ty-s,s*1.8);g.addColorStop(0,lv>=PL_MAX?'rgba(255,220,120,.45)':'rgba(255,190,230,.28)');g.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(w.x+tx,w.y+ty-s,s*1.8,0,7);ctx.fill();ctx.restore();}
  // the body squashes and moves, the name and the heart stay steady (as js/pets.js draws them)
  ctx.save();ctx.translate(w.x+tx,w.y+ty);ctx.rotate(rot);ctx.scale(sx,sy);ctx.translate(-w.x,-w.y);try{if(w._nap>0)plkRest(w,w._nap,()=>drawMob(w));else drawMob(w);}finally{ctx.restore();w.face=face0;}
  {const hop=w.moving?Math.abs(Math.sin(now*10))*2:0;label(w.name,w.x+tx,w.y+ty-s*2.3-8-hop,'#ffb0d8',11);
   if(w.heart&&now-w.heart<1.4){const a=(now-w.heart)/1.4;ctx.globalAlpha=1-a;ctx.fillStyle='#ff6aa8';ctx.font='700 16px sans-serif';ctx.textAlign='center';ctx.fillText('♥',w.x+tx,w.y+ty-s*2.6-20-a*18);ctx.globalAlpha=1;}}
  if(lv>=5&&(now*1.3+w.x)%1<.5){const a=now*2+w.x;ctx.fillStyle=lv>=PL_MAX?'#ffe08a':'#ffd0ea';for(let i=0;i<2;i++){const an=a+i*3.1,px=w.x+tx+Math.cos(an)*s*1.2,py=w.y+ty-s-Math.sin(an)*s*.9;ctx.beginPath();ctx.moveTo(px,py-3);ctx.lineTo(px+1,py);ctx.lineTo(px,py+3);ctx.lineTo(px-1,py);ctx.closePath();ctx.fill();}}
  // mood bubbles
  const bx=w.x+tx+s*.6+14,by=w.y+ty-s*2.3-26;
  if(md==='hungry'&&now%3<2){ctx.save();ctx.fillStyle='rgba(255,255,255,.92)';ctx.strokeStyle='#5a3a28';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(bx,by,8,6.5,0,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(bx-6,by+7,1.6,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle='#e0a050';ctx.beginPath();ctx.arc(bx,by,4,0,7);ctx.fill();ctx.fillStyle='#8a5424';ctx.beginPath();ctx.arc(bx-1.3,by-1,.8,0,7);ctx.arc(bx+1.5,by+.8,.8,0,7);ctx.fill();ctx.restore();}
  else if(md==='sleepy'&&!w.moving){ctx.save();ctx.fillStyle='#e8f0ff';ctx.strokeStyle='#2a3a5a';ctx.lineWidth=2;ctx.font='700 10px sans-serif';ctx.textAlign='center';
    for(let i=0;i<2;i++){const t=(now*.5+i*.5)%1;ctx.globalAlpha=Math.sin(t*Math.PI);ctx.strokeText('z',bx+t*6,by-t*10);ctx.fillText('z',bx+t*6,by-t*10);}ctx.restore();}
  else if(md==='happy'&&(now+w.x*.01)%5<1.2){const t=((now+w.x*.01)%5)/1.2;ctx.save();ctx.globalAlpha=Math.sin(t*Math.PI);ctx.fillStyle='#ff8ac0';ctx.font='700 12px sans-serif';ctx.textAlign='center';ctx.fillText((w.x|0)%2?'♪':'♥',bx,by-t*8);ctx.restore();}};}

const st=document.createElement('style');st.textContent=`.petbar.plxp i{background:linear-gradient(90deg,#ff9ad0,#ffd76a)}.plmove{margin-top:4px}.pltricks .btn{min-width:64px}`;document.head.appendChild(st);
window.PL=PL;window.PL_MOVE=PL_MOVE;window.PL_FAV=PL_FAV;window.plNeed=plNeed;window.doTrick=doTrick;
})();
