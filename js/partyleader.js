"use strict";
/* ================= who leads the party, plain to see (v2.3.621, user request: "make it real time so everybody in the party sees who the party leader is when it switches") =================
   The server already sends the new leader to every member at once (routes/embervale/social.js partyLead), but the
   only sign was a small ★ in the party box, which on phones is usually folded to "Party (3)". Now:
   - a gold crown sits beside the leader's name under their feet, for everyone in the party (the leader's own too);
   - the party box title names the leader, folded or not ("Party (3) · 👑 Bram");
   - when the lead changes, every member gets a big notice in the middle of the screen ("👑 Bram now leads the party"),
     and the new leader's crown pulses for a few seconds. */
const PLD={leader:null,pid:null,at:-99};
// the peer whose head wears the crown (tests read it)
function plHeadPeer(){return SOC.party?SOC.party.leader:null;}
function plLeaderName(){const p=SOC.party;if(!p)return '';const m=p.members.find(x=>x.peer===p.leader);return m?m.name:'';}
// a little crown drawn beside a name label (x, y: where the name sits)
function plCrown(peer,name,x,y){const p=SOC.party;if(!p||peer!==p.leader||!name)return;
  let w=name.length*6;try{const c=labelImg(name,'#fff',12);w=c._w-8;}catch(e){}
  const cx=x-w/2-9,cy=y-4,fresh=now-PLD.at<4,s=fresh?1.25+Math.sin((now-PLD.at)*9)*.2:1;
  ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);
  if(fresh){ctx.globalAlpha=.55*(1-(now-PLD.at)/4);ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.fill();ctx.globalAlpha=1;}
  ctx.beginPath();ctx.moveTo(-6,3.5);ctx.lineTo(-6.5,-3);ctx.lineTo(-3,0);ctx.lineTo(0,-5);ctx.lineTo(3,0);ctx.lineTo(6.5,-3);ctx.lineTo(6,3.5);ctx.closePath();
  ctx.lineJoin='round';ctx.lineWidth=2.4;ctx.strokeStyle='rgba(40,24,0,.85)';ctx.stroke();ctx.fillStyle='#ffd23a';ctx.fill();
  ctx.fillStyle='#fff6c8';ctx.fillRect(-5,1.5,10,1.4);ctx.restore();}
// the title of the party box names the leader
function plTitle(){const p=SOC.party,box=document.getElementById('partyBox');if(!p||!box)return;const t=box.querySelector('.pt');if(!t)return;const n=plLeaderName();if(!n)return;
  const me=typeof selfPeer==='function'?selfPeer():null,th=typeof LANG!=='undefined'&&LANG==='th',who=p.leader===me?(th?'คุณ':'you'):n;
  const base=t.textContent.replace(/ · 👑 .*$/,'');const want=`${base} · 👑 ${who}`;if(t.textContent!==want)t.textContent=want;}
{const _rp=renderParty;renderParty=function(){const r=_rp.apply(this,arguments);try{plTitle();plChanged();}catch(e){}return r;};}
// a change of leader: a notice for everyone in the party
function plChanged(){const p=SOC.party;if(!p){PLD.leader=null;PLD.pid=null;return;}
  if(PLD.pid!==p.id){PLD.pid=p.id;PLD.leader=p.leader;return;} // a new party: no notice, the leader is whoever made it
  if(PLD.leader===p.leader)return;PLD.leader=p.leader;PLD.at=now;
  const me=typeof selfPeer==='function'?selfPeer():null,n=plLeaderName(),th=typeof LANG!=='undefined'&&LANG==='th';
  const head=p.leader===me?(th?'👑 คุณเป็นหัวหน้าปาร์ตี้แล้ว':'👑 You lead the party now'):(th?`👑 ${n} เป็นหัวหน้าปาร์ตี้แล้ว`:`👑 ${n} now leads the party`);
  const sub=p.leader===me?(th?'ชวนคน เตะ และตั้งกติกาปาร์ตี้ได้':'You can invite, remove and set the party rules'):(th?'มงกุฎทองอยู่ข้างชื่อหัวหน้า':'The gold crown marks the leader');
  plToast(head,sub);if(typeof sfx==='function')sfx('jobup');}
function plToast(a,b){let el=document.getElementById('plToast');if(!el){el=document.createElement('div');el.id='plToast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.appendChild(el);}
  el.innerHTML=`<b></b><span></span>`;el.querySelector('b').textContent=a;el.querySelector('span').textContent=b;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');
  clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),3800);}
{const st=document.createElement('style');st.textContent=`
#plToast{position:fixed;left:50%;top:28%;transform:translate(-50%,-10px);z-index:50;pointer-events:none;opacity:0;transition:opacity .25s,transform .25s;
  background:linear-gradient(#3a2a0c,#22180a);border:1.5px solid #ffd23a;border-radius:14px;padding:10px 18px;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.55),0 0 18px rgba(255,210,58,.35);max-width:calc(100vw - 40px)}
#plToast.show{opacity:1;transform:translate(-50%,0)}
#plToast b{display:block;font:900 18px var(--ui,system-ui);color:#ffe28a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#plToast span{display:block;font:600 12.5px var(--ui,system-ui);color:#e8d8b0;margin-top:2px}`;document.head.appendChild(st);}
