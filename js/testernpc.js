"use strict";
/* ================= Scout Nova signs up Android testers (v2.3.749, owner request) =================
   She stands where heroes arrive in Hearthvale, under a big green sign on a softly lit ring, and talks about one thing:
   how to join the Google Play test, step by step, with the sign-up box of js/testers.js in the same window.
   The switches: LP_OUT=true (js/launchposter.js, the app is public) takes her away. TN_LINK_ON=true, once Google has approved the
   closed test, shows the button that opens the join page (it only works for emails the owner has added to the list). */
const TN_NPC={name:'Scout Nova',role:'testers',col:'#2e7a4e',hair:'#c8643a'};
const TN_SPOT=[3.7,24.6]; // tiles: by the west wall, up from the arrival point and off the road, so nobody taps her by accident while walking
let TN_LINK_ON=true; // Google approved the closed test on 27 Dec 2026
const TN_LINK='https://play.google.com/apps/testing/com.sigilheart.game';
{const _gzTN=getZone;getZone=function(id){const z=_gzTN.apply(this,arguments);
  try{if(id==='town'&&z&&z.npcs&&tsShow()&&!z.npcs.some(n=>n.role==='testers'))z.npcs.push({...TN_NPC,x:TN_SPOT[0]*TILE,y:TN_SPOT[1]*TILE});}catch(e){}
  return z;};}
if(typeof NPC_PANELS!=='undefined'&&!NPC_PANELS.includes('testers'))NPC_PANELS.push('testers');

// she always faces the player's side of the screen, so her face and the phone show
{const _nfTN=npcFacing;npcFacing=function(n){const f=_nfTN.apply(this,arguments);return n&&n.role==='testers'?{...f,back:false}:f;};}

// a phone in her hand, its screen lit (our own drawing)
function tnPhone(hx,hy){const c=ctx;c.save();c.translate(hx+4,hy-3);c.rotate(.14);
  const gl=c.createRadialGradient(0,-2,1,0,-2,15);gl.addColorStop(0,'rgba(140,255,190,.5)');gl.addColorStop(1,'rgba(140,255,190,0)');c.fillStyle=gl;c.beginPath();c.arc(0,-2,15,0,7);c.fill();
  c.fillStyle='#232838';ngLine(NG_OL,1.1);c.beginPath();c.roundRect(-5,-11,10,18,2);ngFs();
  c.fillStyle='#8ff0b4';c.beginPath();c.roundRect(-3.7,-9.2,7.4,13.6,.8);c.fill();
  c.fillStyle='#e0213f';c.beginPath();c.moveTo(0,1);c.bezierCurveTo(-5,-2.4,-3,-6.4,0,-4);c.bezierCurveTo(3,-6.4,5,-2.4,0,1);c.fill();c.restore();}
if(typeof NPC_GARB!=='undefined')NPC_GARB[TN_NPC.name]={body:(x,by)=>{ngSash(x,by,'#e8c25a');ngWaistSash(x,by,'#1e5a38');},head:(x,hy)=>ngBeret(x,hy,'#2e7a4e'),hand:tnPhone};

{const _dnTN=drawNpc;drawNpc=function(n){if(!n||n.role!=='testers')return _dnTN.apply(this,arguments);
  try{const p=.5+.5*Math.sin(now*2.4);ctx.save();ctx.strokeStyle=`rgba(143,240,180,${.45+.35*p})`;ctx.lineWidth=2.5;ctx.fillStyle=`rgba(143,240,180,${.12+.08*p})`;
    ctx.beginPath();ctx.ellipse(n.x,n.y,25+2*p,12.5+p,0,0,7);ctx.fill();ctx.stroke();ctx.restore();}catch(e){}
  const r=_dnTN.apply(this,arguments);
  try{const by=npcBody(n),x=n.x,H=40,y=by-104+Math.sin(now*2)*1.5,a=tsT('📱 Android testers wanted','📱รับสมัครผู้ทดสอบแอป'),b=tsT('Tap to sign up','แตะเพื่อลงทะเบียน');
    ctx.save();const f1='800 13px "Alegreya Sans",sans-serif',f2='800 11.5px "Alegreya Sans",sans-serif';ctx.font=f1;const w=ctx.measureText(a).width+18,bx=x-w/2-14;
    ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.roundRect(bx+2,y+3,w,H,10);ctx.fill();
    ctx.fillStyle='#1f7a48';ctx.strokeStyle='#fff3c0';ctx.lineWidth=2;
    ctx.beginPath();ctx.roundRect(bx,y,w,H,10);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(x-6,y+H);ctx.lineTo(x,y+H+8);ctx.lineTo(x+6,y+H);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillRect(x-5,y+H-2,10,3);
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(a,x-14,y+13.5);ctx.font=f2;ctx.fillStyle='#ffe27a';ctx.fillText(b,x-14,y+29);ctx.restore();}catch(e){}
  return r;};}

const tnStep=(n,head,text)=>`<div class="tnStep"><b class="tnNo">${n}</b><div><b>${head}</b><div class="ds">${text}</div></div></div>`;
PANELS.testers=()=>`<h2>📱 ${tsT('Android app test','ทดสอบแอป Android')}</h2>
  <div class="ds">${tsT('Google needs at least 12 testers for 14 days in a row before the app can open to everyone. It is free, and you play as usual.','Google ให้มีผู้ทดสอบอย่างน้อย 12 คน ต่อเนื่อง 14 วัน ก่อนเปิดแอปให้ทุกคน ไม่มีค่าใช้จ่าย และเล่นได้ตามปกติ')}</div>
  <h3>${tsT('Sign up now','ลงทะเบียนตรงนี้')}</h3>${tsFormHtml()}
  <h3>${tsT('How it works','วิธีเข้าร่วม')}</h3><div class="tnSteps">
  ${tnStep(1,tsT('Leave your Gmail','ใส่อีเมล Gmail'),tsT('Use the same account as the Play Store on your Android phone, then press the sign-up button above.','ใช้บัญชีเดียวกับ Play Store ในมือถือ Android แล้วกดปุ่มสมัครด้านบน'))}
  ${tnStep(2,TN_LINK_ON?tsT('Open the join page','เปิดหน้าเข้าร่วม'):tsT('Wait for the link','รอลิงก์จากทีมงาน'),TN_LINK_ON?
    tsT('Once the team has added your email, open this page on your phone:','เมื่อทีมงานเพิ่มอีเมลของคุณแล้ว เปิดหน้านี้ในมือถือ')+`<br><a class="btn small primary tnGo" href="${TN_LINK}" target="_blank" rel="noopener">${tsT('Open the join page','เปิดหน้าเข้าร่วมทดสอบ')}</a>`:
    tsT('We send it to that email when Google has approved the test.','เราจะส่งไปที่อีเมลนั้น เมื่อ Google อนุมัติการทดสอบแล้ว'))}
  ${tnStep(3,tsT('Join and install','กดเข้าร่วมแล้วติดตั้ง'),tsT('Open the link on your phone, press "Become a tester", then install Sigilheart from Google Play.','เปิดลิงก์ในมือถือ กด "เป็นผู้ทดสอบ" (Become a tester) แล้วติดตั้ง Sigilheart จาก Google Play'))}
  ${tnStep(4,tsT('Play with the same hero','เล่นต่อด้วยตัวละครเดิม'),tsT('Log in with the same game account you use here.','ล็อกอินด้วยบัญชีเกมเดียวกับที่ใช้อยู่ตอนนี้'))}
  ${tnStep(5,tsT('Stay for 14 days','อยู่ให้ครบ 14 วัน'),tsT('Keep the app installed, play now and then, and do not leave the test before the 14 days are over.','อย่าลบแอป เข้ามาเล่นบ่อยๆ และอย่ากดออกจากการทดสอบก่อนครบ 14 วัน'))}</div>
  <div class="ds tnEnd">${tsT('On iPhone or computer? The app test is for Android only, but you can keep playing in your browser. Only the game team sees your email, and it is deleted after the test.','ใช้ iPhone หรือคอมพิวเตอร์? แอปทดสอบมีเฉพาะ Android แต่เล่นผ่านเว็บได้เหมือนเดิม อีเมลของคุณมีแค่ทีมงานที่เห็น และจะลบหลังจบการทดสอบ')}</div>`;
{const st=document.createElement('style');st.textContent=`.tnSteps{display:flex;flex-direction:column;gap:7px}
.tnStep{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.22)}.tnStep>div{min-width:0;flex:1}
.tnNo{flex:none;width:26px;height:26px;border-radius:50%;background:#1f7a48;border:1px solid #fff3c0;color:#fff;display:grid;place-items:center}
#panel a.btn.tnGo{display:inline-flex!important;align-items:center;justify-content:center;box-sizing:border-box;height:auto;margin-top:6px;text-decoration:none}.tnEnd{margin-top:10px}`;document.head.appendChild(st);}
