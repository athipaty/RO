"use strict";
/* ================= a tidier "online" list (v2.3.617, user request: "it looks too much") =================
   Every player had a row of five or six buttons (Whisper, + Friend, Mute, Report, Bond, Follow...), so the list was a
   wall of buttons. Now each player is one line: name and what they are doing, a 💬 button to whisper, and a ⋯ button
   that opens the other choices for that player only (one at a time; it stays open while the list refreshes).
   The buttons themselves and what they do are unchanged (js/net.js updateWho, js/bond.js). */
const WHOC={open:null};
function whoCompact(){const l=document.getElementById('whoList');if(!l)return;const th=typeof LANG!=='undefined'&&LANG==='th';
  for(const row of l.querySelectorAll('.who:not(.me)')){const wb=row.querySelector('.wb'),nm=row.querySelector(':scope>b');if(!wb||!nm||row.querySelector('.whoq'))continue;
    const name=nm.textContent;
    const btns=[...wb.querySelectorAll('button')],wh=btns.find(b=>/^(Whisper|กระซิบ)$/.test(b.textContent.trim()));
    const q=document.createElement('div');q.className='whoq';
    if(wh){const w=document.createElement('button');w.type='button';w.className='whow';w.textContent='💬';const lb=th?`กระซิบ ${name}`:`Whisper to ${name}`;w.title=lb;w.setAttribute('aria-label',lb);
      w.addEventListener('click',ev=>{ev.stopPropagation();wh.click();});q.appendChild(w);wh.remove();}
    if(wb.querySelector('button')){const m=document.createElement('button');m.type='button';m.className='whom';m.textContent='⋯';
      const lb=th?`ตัวเลือกสำหรับ ${name}`:`More for ${name}`;m.title=lb;m.setAttribute('aria-label',lb);m.setAttribute('aria-expanded',String(WHOC.open===name));
      m.addEventListener('click',ev=>{ev.stopPropagation();WHOC.open=WHOC.open===name?null:name;
        for(const r of l.querySelectorAll('.who.whoopen'))if(r!==row){r.classList.remove('whoopen');const mm=r.querySelector('.whom');if(mm)mm.setAttribute('aria-expanded','false');}
        row.classList.toggle('whoopen',WHOC.open===name);m.setAttribute('aria-expanded',String(WHOC.open===name));if(typeof sfx==='function')sfx('click');});
      q.appendChild(m);}else wb.remove();
    row.classList.add('whoc');row.classList.toggle('whoopen',WHOC.open===name);row.insertBefore(q,row.firstChild);}}
if(typeof updateWho==='function'){const _uwC=updateWho;updateWho=function(){const r=_uwC.apply(this,arguments);try{whoCompact();}catch(e){}return r;};}
{const st=document.createElement('style');st.textContent=`
#whoList .who.whoc{display:grid;grid-template-columns:1fr auto;column-gap:8px;align-items:center}
#whoList .who.whoc>b{grid-column:1;grid-row:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#whoList .who.whoc>span{grid-column:1;grid-row:2;min-width:0;font-size:12px;opacity:.75;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#whoList .who.whoc>.whoq{grid-column:2;grid-row:1/3;display:flex;gap:6px}
#whoList .whoq button{width:40px;height:40px;border-radius:50%;border:1px solid rgba(232,194,90,.4);background:rgba(255,255,255,.06);color:#f3e6c8;font-size:17px;line-height:1;cursor:pointer;padding:0}
#whoList .whoq .whom{font-size:20px;font-weight:900;letter-spacing:1px}
#whoList .who.whoopen .whom{background:#e8c25a;color:#2a1a04;border-color:#e8c25a}
#whoList .who.whoc>.wb{display:none;grid-column:1/3;grid-row:3;flex-wrap:wrap;gap:6px;margin-top:8px}
#whoList .who.whoc.whoopen>.wb{display:flex}
#whoList .who.whoc>.wb .btn{min-height:36px}`;document.head.appendChild(st);}
if(typeof TH!=='undefined')Object.assign(TH,{'+ Friend':'+ เพื่อน','Mute':'ปิดเสียง','Unmute':'เลิกปิดเสียง','Follow':'ติดตาม','Stop':'หยุด','Invite':'ชวนปาร์ตี้','Duel':'ดวล','Bond':'ผูกพัน'});
