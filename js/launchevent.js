"use strict";
/* ================= the Google Play launch event (v2.3.119, user request) =================
   Sigilheart launches on Google Play on 9 January 2027 (Thailand time, like the other events in js/events.js).
   1. Launch Week, 9-15 January: +100% EXP for everyone (double EXP), shown under the minimap like EXP Weekend and
      stacking with it and with Golden Hour.
   2. The launch gift: from 9 January to the end of February, every hero finds a 🎉 pill at the top. Tapping it gives
      the Sigilheart Crown (a launch-only hat: a gold crown with a ruby heart, all stats +2, one sigil slot; its look is
      unlocked at the Dye & Wardrobe too), 10 tonics for your level and 2 hours of the Daily Blessing (+25% EXP).
      One gift per hero (P.launchGift).
   3. The arch and the notice board: before the day, the pinned launch post tells players about Launch Week and the
      gift; from 9 January it says "We're live on Google Play!" (the poster's countdown already turns to "Out now!"). */
const LE_START=Date.UTC(2027,0,9)-EV_TZ;      // 9 Jan 2027 00:00, Thailand time
const LE_WEEK_END=Date.UTC(2027,0,16)-EV_TZ;  // Launch Week: 9-15 January
const LE_GIFT_END=Date.UTC(2027,2,1)-EV_TZ;   // the gift waits until the end of February
const LE={now:()=>Date.now()};                // the clock (tests move it)
const leTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const leLive=(t=LE.now())=>t>=LE_START;
const leWeek=(t=LE.now())=>t>=LE_START&&t<LE_WEEK_END;
const leGiftOpen=(t=LE.now())=>t>=LE_START&&t<LE_GIFT_END;
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('launchGift');

/* ---- 1. Launch Week: double EXP ---- */
{const _aeLE=activeEvents;activeEvents=function(t){const out=_aeLE.apply(this,arguments);
  if(leWeek(t==null?LE.now():t))out.unshift({id:'launch',name:'Launch Week',bonus:1,ends:LE_WEEK_END});return out;};}

/* ---- 2. the launch gift ---- */
ITEMS.sigilcrown={name:'Sigilheart Crown',type:'head',def:3,b:{str:2,agi:2,vit:2,int:2,dex:2,luk:2},price:500,lv:1,slots:1,col:'#e0213f',g:'^',keep:true,
  desc:leTh()?'ของขวัญฉลองเปิดตัว มกราคม 2027: ขอบคุณที่อยู่กับเราตั้งแต่วันแรก! ค่าสถานะทั้งหมด +2 และปลดล็อกรูปลักษณ์ที่ร้านย้อมสีและตู้เสื้อผ้าด้วย':'Launch gift, January 2027: thank you for being here from day one! All stats +2. Its look is also unlocked at the Dye & Wardrobe.'};
if(typeof HAT_ART!=='undefined')HAT_ART.sigilcrown=function(c,x,hy,f){
  // gold crown with three points
  c.fillStyle='#f2b443';c.beginPath();c.moveTo(x-10,hy-5);c.lineTo(x-11.5,hy-15);c.lineTo(x-5.5,hy-10.5);c.lineTo(x,hy-18);c.lineTo(x+5.5,hy-10.5);c.lineTo(x+11.5,hy-15);c.lineTo(x+10,hy-5);c.closePath();c.fill();c.stroke();
  c.fillStyle='#ffe08a';c.fillRect(x-9.5,hy-7.6,19,1.8);
  c.fillStyle='#fff3c4';for(const [k,y] of [[-11.5,-15],[0,-18],[11.5,-15]]){c.beginPath();c.arc(x+k,hy+y,1.5,0,7);c.fill();c.lineWidth=.7;c.stroke();}
  // the ruby heart, with a soft glow
  const t=typeof now!=='undefined'?now:0,hx=x,hc=hy-10.5;
  c.shadowColor='#ff5a5a';c.shadowBlur=4+2*Math.sin(t*3);
  c.fillStyle='#e0213f';c.beginPath();c.moveTo(hx,hc+4);c.bezierCurveTo(hx-6,hc,hx-4.5,hc-4.6,hx,hc-2.2);c.bezierCurveTo(hx+4.5,hc-4.6,hx+6,hc,hx,hc+4);c.fill();
  c.shadowBlur=0;c.lineWidth=.8;c.stroke();
  c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(hx-1.7,hc-1.4,.9,0,7);c.fill();};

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
  const txt=leTh()?'🎉 ของขวัญฉลองเปิดตัว · แตะเพื่อรับ':'🎉 Launch gift! Tap to claim';if(el.textContent!==txt)el.textContent=txt;el.hidden=false;
  let top='';if(innerHeight>innerWidth&&document.body.classList.contains('touchui')){let b=0;for(const id of ['hud','minibox','goalChip']){const e=document.getElementById(id);if(e&&e.getClientRects().length)b=Math.max(b,e.getBoundingClientRect().bottom);}top=Math.round(b+8)+'px';}
  if(el.style.top!==top)el.style.top=top;}
setInterval(()=>{try{lePill();}catch(e){}},1000);
{const st=document.createElement('style');st.textContent=`
#launchPill{position:fixed;left:50%;transform:translateX(-50%);top:max(56px,calc(env(safe-area-inset-top) + 50px));z-index:8;padding:5px 14px;border-radius:999px;border:1px solid #ff8a8a;
  background:linear-gradient(180deg,#4a1420,#2a0a12);color:#ffe2d0;font:700 13px var(--ui,sans-serif);cursor:pointer;animation:giftBob 2s ease-in-out infinite;box-shadow:0 0 14px rgba(255,90,90,.35)}
#launchPill[hidden]{display:none}body.lgift #giftPill{display:none!important}body.npcopen #launchPill,body.newbie #launchPill{display:none}`;document.head.appendChild(st);}

/* ---- 3. the launch post: what is coming, then "We're live!" ---- */
function lePost(){
  if(leLive())return {id:'launch',pin:true,title:"We're live on Google Play!",titleTh:'เปิดให้เล่นบน Google Play แล้ว!',
    text:`Sigilheart is out now on Google Play! ${leWeek()?'Launch Week runs until 15 January: double EXP for everyone. ':''}Tap 🎉 at the top of the screen for your launch gift, the Sigilheart Crown (until the end of February). Thank you for playing!`,
    textTh:`Sigilheart เปิดให้เล่นบน Google Play แล้ว! ${leWeek()?'สัปดาห์เปิดตัวถึง 15 มกราคม EXP x2 สำหรับทุกคน ':''}แตะ 🎉 ด้านบนจอเพื่อรับของขวัญฉลองเปิดตัว Sigilheart Crown (ถึงสิ้นเดือนกุมภาพันธ์) ขอบคุณที่มาเล่นนะ!`};
  return {...LP_POST,
    text:LP_POST.text+' Launch Week, 9-15 January: double EXP for everyone, and every hero gets a launch gift, the Sigilheart Crown.',
    textTh:LP_POST.textTh+' สัปดาห์เปิดตัว 9-15 มกราคม: EXP x2 สำหรับทุกคน และฮีโร่ทุกคนได้ของขวัญ Sigilheart Crown'};}
{const _glLE=gnList;gnList=function(){const l=_glLE.apply(this,arguments)||[];return [lePost(),...l.filter(n=>n.id!=='launch')];};}
