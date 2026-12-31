"use strict";
/* ================= the Google Play launch event (v2.3.119, user request) =================
   Sigilheart launches on Google Play on 9 January 2027 (Thailand time, like the other events in js/events.js).
   1. Launch Week, 9-15 January: +100% EXP for everyone (double EXP), shown under the minimap like EXP Weekend and
      stacking with it and with Golden Hour.
   2. The launch gift: (v2.3.468, user request) from 16 December 2026 until the end of 31 January 2027 (v2.3.818, owner request; it was 9 January), every hero finds a 🎉 pill
      at the top. Tapping it gives the Sigilheart Crown (a launch-only hat: a gold crown with a ruby heart, all stats +3, one sigil slot; its look is
      unlocked at the Dye & Wardrobe too), 10 tonics for your level and 2 hours of the Daily Blessing (+25% EXP).
      One gift per hero (P.launchGift).
   3. The arch and the notice board: the pinned launch post says "coming soon" with the week and the gift, and
      "We're live on Google Play!" once LP_OUT is true.
   (v2.3.749) The app's launch day moved, so players see "Celebration Week"; the dates of the week and the gift stay. */
const LE_START=Date.UTC(2027,0,9)-EV_TZ;      // 9 Jan 2027 00:00, Thailand time
const LE_WEEK_END=Date.UTC(2027,0,16)-EV_TZ;  // Launch Week: 9-15 January
const LE_GIFT_START=Date.UTC(2026,11,16)-EV_TZ; // (v2.3.468) log in from today to get the launch gift...
const LE_GIFT_END=Date.UTC(2027,1,1)-EV_TZ;      // ...until the end of 31 January (Thailand time)
const LE={now:()=>Date.now()};                // the clock (tests move it)
const leTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const leLive=()=>LP_OUT; // (v2.3.749) the app is public on Google Play (js/launchposter.js), no longer a date
const leWeek=(t=LE.now())=>t>=LE_START&&t<LE_WEEK_END;
const leGiftOpen=(t=LE.now())=>t>=LE_GIFT_START&&t<LE_GIFT_END;
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('launchGift');

/* ---- 1. Launch Week: double EXP ---- */
{const _aeLE=activeEvents;activeEvents=function(t){const out=_aeLE.apply(this,arguments);
  if(leWeek(t==null?LE.now():t))out.unshift({id:'launch',name:'Celebration Week',bonus:1,ends:LE_WEEK_END});return out;};}

/* ---- 2. the launch gift ---- */
ITEMS.sigilcrown={name:'Sigilheart Crown',type:'head',def:3,b:{str:3,agi:3,vit:3,int:3,dex:3,luk:3},price:500,lv:1,slots:1,col:'#e0213f',g:'^',keep:true,
  desc:leTh()?'ของขวัญล็อกอินฉลองเปิดตัว (รับได้ถึง 31 ม.ค. 2570): ขอบคุณที่อยู่กับเราตั้งแต่วันแรก! ค่าสถานะทั้งหมด +3 และปลดล็อกรูปลักษณ์ที่ร้านย้อมสีและตู้เสื้อผ้าด้วย':'Launch log-in gift (until 31 January 2027): thank you for being here from day one! All stats +3. Its look is also unlocked at the Dye & Wardrobe.'};
if(typeof HAT_ART!=='undefined')HAT_ART.sigilcrown=function(c,x,hy,f){
  // (v2.3.468) a richer crown: red velvet inside, five gold points with pearls, a curved band set with sapphires,
  // a faceted ruby heart in a gold setting, and a twinkle that hops from point to point
  const t=typeof now!=='undefined'?now:0;c.save();const lw=c.lineWidth||1;
  c.fillStyle='#8a1430';c.beginPath();c.ellipse(x,hy-9.5,10.5,6.5,0,Math.PI,0);c.fill();
  const g=c.createLinearGradient(0,hy-20,0,hy-4);g.addColorStop(0,'#fff2b0');g.addColorStop(.45,'#f6c04a');g.addColorStop(1,'#b8761c');
  const tips=[[-12.5,-14.5],[-5.6,-16.8],[0,-20.5],[5.6,-16.8],[12.5,-14.5]];
  c.fillStyle=g;c.beginPath();c.moveTo(x-11,hy-6);c.lineTo(x-12.5,hy-14.5);c.lineTo(x-8,hy-10.2);c.lineTo(x-5.6,hy-16.8);c.lineTo(x-2.6,hy-11.6);
  c.lineTo(x,hy-20.5);c.lineTo(x+2.6,hy-11.6);c.lineTo(x+5.6,hy-16.8);c.lineTo(x+8,hy-10.2);c.lineTo(x+12.5,hy-14.5);c.lineTo(x+11,hy-6);c.closePath();c.fill();c.lineWidth=lw;c.stroke();
  // a bright edge down each point
  c.strokeStyle='rgba(255,250,215,.85)';c.lineWidth=.7;c.beginPath();for(const [k,y] of tips){c.moveTo(x+k*.86,hy+y+2.6);c.lineTo(x+k*.7,hy-8.5);}c.stroke();
  // the band
  const bg=c.createLinearGradient(0,hy-9,0,hy-2.5);bg.addColorStop(0,'#ffe07a');bg.addColorStop(.5,'#e6a22e');bg.addColorStop(1,'#9a5e14');
  c.fillStyle=bg;c.strokeStyle='#2a1a10';c.beginPath();c.moveTo(x-11.6,hy-8.6);c.quadraticCurveTo(x,hy-6,x+11.6,hy-8.6);c.lineTo(x+11.2,hy-4);c.quadraticCurveTo(x,hy-1.2,x-11.2,hy-4);c.closePath();c.fill();c.lineWidth=lw;c.stroke();
  c.strokeStyle='rgba(255,246,200,.9)';c.lineWidth=.6;c.beginPath();c.moveTo(x-10.6,hy-7.4);c.quadraticCurveTo(x,hy-4.9,x+10.6,hy-7.4);c.stroke();
  // sapphires on the band
  for(const k of [-7.6,7.6]){const gy=hy-5.4+Math.abs(k)*-.08;c.fillStyle='#2a63d8';c.strokeStyle='#14204a';c.lineWidth=.6;c.beginPath();c.ellipse(x+k,gy,1.9,1.5,0,0,7);c.fill();c.stroke();
    c.fillStyle='#9fd0ff';c.beginPath();c.arc(x+k-.6,gy-.5,.55,0,7);c.fill();}
  // pearls on the points
  for(const [k,y] of tips){const r=k===0?1.9:1.5,px=x+k,py=hy+y;const pg=c.createRadialGradient(px-.5,py-.6,.2,px,py,r);pg.addColorStop(0,'#ffffff');pg.addColorStop(1,'#f0d9a0');
    c.fillStyle=pg;c.strokeStyle='#2a1a10';c.lineWidth=.7;c.beginPath();c.arc(px,py,r,0,7);c.fill();c.stroke();}
  // the ruby heart in a gold setting
  const hx=x,hc=hy-11.2,heart=(s)=>{c.beginPath();c.moveTo(hx,hc+4.6*s);c.bezierCurveTo(hx-6.8*s,hc,hx-5*s,hc-5.2*s,hx,hc-2.4*s);c.bezierCurveTo(hx+5*s,hc-5.2*s,hx+6.8*s,hc,hx,hc+4.6*s);};
  c.fillStyle='#ffd24a';c.strokeStyle='#2a1a10';c.lineWidth=.8;heart(1.28);c.fill();c.stroke();
  c.shadowColor='#ff3a5a';c.shadowBlur=5+3*Math.sin(t*3);
  const rg=c.createRadialGradient(hx-1.6,hc-1.8,.3,hx,hc,5.5);rg.addColorStop(0,'#ff8a9a');rg.addColorStop(.45,'#e0213f');rg.addColorStop(1,'#78061c');
  c.fillStyle=rg;heart(1);c.fill();c.shadowBlur=0;c.lineWidth=.6;c.stroke();
  c.strokeStyle='rgba(255,200,210,.55)';c.lineWidth=.45;c.beginPath();c.moveTo(hx,hc-2.2);c.lineTo(hx,hc+4.2);c.moveTo(hx-3.6,hc-.6);c.lineTo(hx,hc+1);c.lineTo(hx+3.6,hc-.6);c.stroke();
  c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.ellipse(hx-2.1,hc-1.7,1.1,.7,-.6,0,7);c.fill();
  // a twinkle that hops between the points
  const ph=(t*.55)%1,tip=tips[Math.floor(t*.55)%tips.length];
  if(ph<.3){const s=Math.sin(ph/.3*Math.PI)*3.6,px=x+tip[0],py=hy+tip[1];c.fillStyle='#fffbe0';c.shadowColor='#fff3a0';c.shadowBlur=4;
    c.beginPath();c.moveTo(px,py-s);c.lineTo(px+s*.25,py-s*.25);c.lineTo(px+s,py);c.lineTo(px+s*.25,py+s*.25);c.lineTo(px,py+s);c.lineTo(px-s*.25,py+s*.25);c.lineTo(px-s,py);c.lineTo(px-s*.25,py-s*.25);c.closePath();c.fill();c.shadowBlur=0;}
  c.restore();};

function leClaim(){if(!P||P.launchGift||!leGiftOpen())return;P.launchGift=1;
  giveItem('sigilcrown',1,true);
  const pot=P.lv>=60?'crimson':P.lv>=25?'orange':'red';giveItem(pot,10,true);
  if(typeof dgBless==='function')dgBless(120);
  if(P.ward&&Array.isArray(P.ward.hats)&&!P.ward.hats.includes('sigilcrown'))P.ward.hats.push('sigilcrown');
  sfx('fanfare');fx.push({k:'lvpillar',x:P.x,y:P.y,t0:now,dur:1.6});
  if(typeof showBanner==='function')showBanner(leTh()?'ของขวัญฉลองเปิดตัว!':'Launch gift!',leTh()?'Sigilheart Crown อยู่ในกระเป๋าแล้ว':'The Sigilheart Crown is in your bag');
  addLog(leTh()?`ของขวัญฉลองเปิดตัว: Sigilheart Crown, ${ITEMS[pot].name} ×10 และพรรายวัน EXP +25% 2 ชั่วโมง ขอบคุณที่มาเล่นตั้งแต่วันแรก!`:
    `Launch gift: the Sigilheart Crown, ${ITEMS[pot].name} ×10 and the Daily Blessing (+25% EXP) for 2 hours. Thank you for playing from day one!`,'l-rare');
  save();lePill();if(typeof refreshPanel==='function'&&typeof panelKind!=='undefined'&&panelKind)refreshPanel();}
PANEL_ACTS.leclaim=()=>leClaim();
function lePill(){let el=document.getElementById('launchPill');
  const on=!!(P&&typeof running!=='undefined'&&running&&!P.launchGift&&leGiftOpen()&&!document.body.classList.contains('wbgift'));
  document.body.classList.toggle('lgift',on);
  if(!on){if(el)el.hidden=true;return;}
  if(!el){el=document.createElement('button');el.id='launchPill';el.type='button';document.body.appendChild(el);el.addEventListener('click',ev=>{ev.stopPropagation();leClaim();});}
  const small=document.body.classList.contains('touchui'),txt=leTh()?(small?'🎁 รับของขวัญ':'🎉 ของขวัญฉลองเปิดตัว · แตะเพื่อรับ'):small?'🎁 Claim gift':'🎉 Launch gift! Tap to claim';{const ui=typeof UIC!=='undefined'&&UIC.on,v=ui?txt.replace(/^(🎁|🎉) /,''):txt;if(el.classList.contains('uig')!==ui)el.classList.toggle('uig',ui);if(el.textContent!==v)el.textContent=v;}el.hidden=false;
  let top='';if(innerHeight>innerWidth&&document.body.classList.contains('touchui')){let b=0;for(const id of ['hud','minibox','goalChip']){const e=document.getElementById(id);if(e&&e.getClientRects().length)b=Math.max(b,e.getBoundingClientRect().bottom);}top=Math.round(b+8)+'px';}
  if(el.style.top!==top)el.style.top=top;}
setInterval(()=>{try{lePill();}catch(e){}},1000);
{const st=document.createElement('style');st.textContent=`
#launchPill{position:fixed;left:50%;transform:translateX(-50%);top:max(56px,calc(env(safe-area-inset-top) + 50px));z-index:8;padding:5px 14px;border-radius:999px;border:1px solid #ff8a8a;
  background:linear-gradient(180deg,#4a1420,#2a0a12);color:#ffe2d0;font:700 13px var(--ui,sans-serif);cursor:pointer;animation:giftBob 2s ease-in-out infinite;box-shadow:0 0 14px rgba(255,90,90,.35)}
#launchPill[hidden]{display:none}body.lgift #giftPill{display:none!important}body.npcopen #launchPill,body.newbie #launchPill{display:none}`;document.head.appendChild(st);}

/* ---- 3. the launch post: coming soon, then "We're live!" ---- */
// (v2.3.749) the double EXP week and the gift are told by their own dates, whether the app is out yet or not
function lePost(){const wk=LE.now()<LE_START?[' Celebration Week, 9-15 January: double EXP for everyone!',' สัปดาห์ฉลอง 9-15 มกราคม EXP x2 สำหรับทุกคน!']:
    leWeek()?[' Celebration Week is on until 15 January: double EXP for everyone!',' สัปดาห์ฉลองถึง 15 มกราคม EXP x2 สำหรับทุกคน!']:['',''],
  gf=leGiftOpen()?[' Tap 🎉 at the top of the screen for a free gift, the Sigilheart Crown (all stats +3), until 31 January.',' แตะ 🎉 ด้านบนจอ รับฟรี Sigilheart Crown ค่าสถานะทั้งหมด +3 ถึง 31 มกราคมนี้']:['',''];
  const p=leLive()?{...LP_POST,title:"We're live on Google Play!",titleTh:'เปิดให้เล่นบน Google Play แล้ว!',
    text:'Sigilheart is out now on Google Play! Thank you for playing!',textTh:'Sigilheart เปิดให้เล่นบน Google Play แล้ว! ขอบคุณที่มาเล่นนะ!'}:LP_POST;
  return {...p,text:p.text+wk[0]+gf[0],textTh:p.textTh+wk[1]+gf[1]};}
{const _glLE=gnList;gnList=function(){const l=_glLE.apply(this,arguments)||[];return [lePost(),...l.filter(n=>n.id!=='launch')];};}
