"use strict";
/* ================= controls and HUD (v0.75.0) =================
   · the monster card in the middle is off by default (monsters show their own HP bar; Settings brings it back);
     duels and the arena still show it for the other player. On phones, press and hold a monster for its info.
   · buff icons live in a column on the right, under the minimap
   · minimap: tap to walk there (worldmap.js); a small ⤢ button switches its size
   · phone controls: round icon buttons with gold rings; a pad behind the cluster swallows taps that miss a
     button, so a near-miss never walks your hero off */
// ---- the target card ----
const _updateHudC=updateHud;
updateHud=function(){_updateHudC.apply(this,arguments);if(!P)return;const te=$('#target'),t=P.target&&!P.target.dead?P.target:null;
  const want=!!t&&(t.pvp||(typeof targetBoxOn==='function'?targetBoxOn():typeof SETS!=='undefined'&&SETS.targetBox===true));if(te.hidden===want)te.hidden=!want;};
// press and hold a monster (phones) for its info. Listens on window (before the joystick holds the tap back);
// when the hold fires, the release is not turned into a tap
(()=>{let hold=null,x0=0,y0=0;const stop=()=>{clearTimeout(hold);hold=null;};
  addEventListener('pointerdown',ev=>{if(ev.target!==cv||ev.pointerType==='mouse'||ev.__joyTap||!P||!running)return;
    const r=cv.getBoundingClientRect(),k=r.width?VW/r.width:1,sc={x:(ev.clientX-r.left)*k+camX,y:(ev.clientY-r.top)*k+camY};const was=touchPick;touchPick=true;const m=mobAt(sc);touchPick=was;if(!m)return;
    x0=ev.clientX;y0=ev.clientY;stop();hold=setTimeout(()=>{hold=null;if(typeof JOY!=='undefined'){JOY.down=null;}if(MOBS[m.d.id]){P.target=m;openPanel('mob',m.d.id);}},550);},true);
  addEventListener('pointermove',ev=>{if(hold&&Math.hypot(ev.clientX-x0,ev.clientY-y0)>14)stop();},true);
  addEventListener('pointerup',stop,true);addEventListener('pointercancel',stop,true);})();
// ---- buffs: a column on the right under the minimap ----
(()=>{const b=$('#buffs');if(!b)return;document.body.appendChild(b);b.classList.add('side');
  // phones: js/quickleft.js places it with everything else so nothing overlaps
  const place=()=>{if(document.body.classList.contains('touchui'))return;const mb=$('#minibox');if(!mb)return;const r=mb.getBoundingClientRect();b.style.top=Math.round(r.bottom+8)+'px';b.style.right=Math.round(innerWidth-r.right)+'px';b.style.left='';b.style.flexDirection='';};
  place();setInterval(place,500);addEventListener('resize',place);})();
// ---- minimap size button ----
(()=>{const mb=$('#minibox');if(!mb||$('#miniSize'))return;const b=document.createElement('button');b.type='button';b.id='miniSize';b.className='btn small';
  b.addEventListener('click',ev=>{ev.stopPropagation();sfx('click');setMiniBig(!miniBig);});mb.appendChild(b);setMiniBig(miniBig);})();
// ---- phone controls: icons ----
const ICONS={
  menuBtn:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  autoBtn:'<path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
  chatBtn:'<path d="M4 6h16v10H9l-5 4z"/>',
  sitBtn:'<circle cx="9" cy="5" r="2.2"/><path d="M9 8v6h6v6M9 10l4 2M5 21h14"/>',
  emoteBtn:'<circle cx="12" cy="12" r="8"/><path d="M9 14c1.5 1.6 4.5 1.6 6 0"/><circle cx="9.5" cy="10" r=".6"/><circle cx="14.5" cy="10" r=".6"/>',
  atkBtn:'<path d="M5 19l9-9M14 4h6v6l-9 9-3-3"/><path d="M5 15l4 4M3 21l3-3"/>'};
for(const [id,path] of Object.entries(ICONS)){const b=document.getElementById(id);if(!b)continue;const label=b.textContent.trim();
  b.innerHTML=`<svg class="aic" viewBox="0 0 24 24" aria-hidden="true">${path}</svg><span class="atx">${label}</span>`;}
// ---- phones: an invisible ring around each round button catches near-misses, so a tap between buttons never
//      walks your hero off; open ground (for the joystick) stays free ----
(()=>{const box=document.createElement('div');box.id='actPads';document.body.appendChild(box);
  const fit=()=>{const on=document.body.classList.contains('touchui');box.hidden=!on;if(!on)return;
    const els=[...document.querySelectorAll('#actions>.act,#hotbar .slot')].filter(el=>{const r=el.getBoundingClientRect();return r.width&&getComputedStyle(el).display!=='none';});
    while(box.children.length<els.length){const d=document.createElement('div');d.className='actPad';['pointerdown','pointerup','click'].forEach(e=>d.addEventListener(e,ev=>ev.stopPropagation()));box.appendChild(d);}
    [...box.children].forEach((d,k)=>{const el=els[k];if(!el){d.hidden=true;return;}d.hidden=false;const r=el.getBoundingClientRect(),m=11;
      Object.assign(d.style,{left:(r.left-m)+'px',top:(r.top-m)+'px',width:(r.width+m*2)+'px',height:(r.height+m*2)+'px'});});};
  fit();setInterval(fit,700);addEventListener('resize',()=>setTimeout(fit,50));})();
// ---- a thin full-width EXP bar along the very bottom edge (classic MMO style); job EXP as a fainter line above ----
(()=>{const bar=document.createElement('div');bar.id='expEdge';bar.innerHTML='<i class="b"></i><i class="j"></i><span></span>';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
  let key='';setInterval(()=>{if(!P||!running){bar.hidden=true;return;}bar.hidden=false;const en=expNeed(P.lv),jm=P.jl>=jobMax(P.cls),bf=P.lv>=99?1:P.exp/en,jf=jm?1:P.jexp/jexpNeed(P.jl);
    const k=bf.toFixed(4)+jf.toFixed(4);if(k===key)return;key=k;bar.querySelector('.b').style.width=(bf*100).toFixed(2)+'%';bar.querySelector('.j').style.width=(jf*100).toFixed(2)+'%';
    bar.querySelector('span').textContent=`Base ${(bf*100).toFixed(1)}% · Job ${jm?'max':(jf*100).toFixed(1)+'%'}`;},250);})();
// ---- phones: a round Ride button in the main column (only once you own a mount; lit while riding) ----
(()=>{const acts=$('#actions');if(!acts||$('#rideBtn'))return;const b=document.createElement('button');b.type='button';b.className='act';b.id='rideBtn';
  b.setAttribute('aria-label','Ride your mount (R)');b.title='Ride (R)';
  b.innerHTML='<svg class="aic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 20V11a6 6 0 0 1 12 0v9"/><path d="M4 20h4M16 20h4"/><circle cx="8.5" cy="12.5" r=".7"/><circle cx="15.5" cy="12.5" r=".7"/></svg><span class="atx">Ride</span>';
  b.addEventListener('click',ev=>{ev.stopPropagation();if(!P)return;const own=Array.isArray(P.mounts)&&P.mounts.length;
    if(!own){sfx('click');floatT(P.x,P.y-50,'No mount yet','#ffe7a0',13);addLog("You don't have a mount yet. Tobin at the Waystation in Hearthvale keeps a stable (from Lv 10).",'l-sys');return;}
    if(typeof toggleRide==='function'){sfx('click');toggleRide();}});
  const auto=$('#autoBtn');if(auto&&auto.parentElement===acts)auto.insertAdjacentElement('afterend',b);else acts.insertBefore(b,$('#chatBtn'));
  setInterval(()=>{const own=!!(P&&Array.isArray(P.mounts)&&P.mounts.length),on=typeof riding==='function'&&riding();
    // always shown on phones; dimmed until you own a mount
    if(b.hidden===own)b.hidden=!own; /* (v2.3.298, user request) hidden until you own a mount, to save room */if(b.classList.contains('none')===own)b.classList.toggle('none',!own);if(b.classList.contains('on')!==on)b.classList.toggle('on',on);
    // keep it right after Auto, but only while it lives in the top row (sideways it sits in #quickL)
    const auto2=$('#autoBtn');if(b.parentElement===acts&&auto2&&auto2.parentElement===acts&&b.previousElementSibling!==auto2)auto2.insertAdjacentElement('afterend',b);},400);})();
// ---- turning Auto on asks what to pick up (one quick card), instead of a separate Loot button ----
(()=>{const card=document.createElement('div');card.id='autoPick';card.className='ring';card.hidden=true;card.setAttribute('role','dialog');card.setAttribute('aria-label','Auto-hunt: what should it pick up?');
  // two round choices spring out of the Auto button, each joined to it by a glowing line that draws itself in
  const NS='http://www.w3.org/2000/svg';
  card.innerHTML=`<svg class="apLinks" aria-hidden="true"><defs><linearGradient id="apGrad" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffcf5a"/><stop offset="1" stop-color="#ffe9b0"/></linearGradient></defs>
      <path class="apLine" data-for="1"/><path class="apLine" data-for="0"/><path class="apFlow" data-for="1"/><path class="apFlow" data-for="0"/></svg>
    <div class="apT">Pick up</div>
    <button type="button" class="apOpt" data-loot="1" aria-label="Everything: materials, tonics, gold and gear"><b class="apI">✦</b><span><b>Everything</b><i>All drops</i></span></button>
    <button type="button" class="apOpt" data-loot="0" aria-label="Only valuable: equipment, sigils, coloured items and boss drops"><b class="apI">★</b><span><b>Only valuable</b><i>Gear, sigils, rare</i></span></button>`;
  document.body.appendChild(card);
  const close=()=>{card.classList.remove('show');setTimeout(()=>{if(!card.classList.contains('show'))card.hidden=true;},180);};
  const open=()=>{const b=$('#autoBtn').getBoundingClientRect();card.hidden=false;
    for(const o of card.querySelectorAll('.apOpt'))o.classList.toggle('on',(o.dataset.loot==='1')===(P.autoLoot!==false));
    const ax=b.left+b.width/2,ay=b.top+b.height/2,dir=ax>innerWidth/2?-1:1,R=46/2,dx=Math.max(78,b.width/2+62),spread=46;
    card.classList.toggle('left',dir<0);card.style.setProperty('--ax',ax+'px');card.style.setProperty('--ay',ay+'px');
    const svg=card.querySelector('.apLinks');svg.setAttribute('width',innerWidth);svg.setAttribute('height',innerHeight);
    const g=card.querySelector('#apGrad');g.setAttribute('x1',ax);g.setAttribute('y1',ay);
    // v1.45.4 the choices never cover the skill buttons: the column (two pick-up choices, then Skills and Roam under them)
    // moves past the hotbar ring when it would land on it (phones held sideways), and up so all of it fits on screen
    const extra=card.querySelectorAll('.apSk,.apSt,.apFo').length,span=spread+58*extra;
    let colY=Math.max(R+8+spread,Math.min(ay,innerHeight-R-8-span)),colX=ax+dir*dx;
    // (v2.0.18) upright phones: the column starts under the top row of buttons, so it never covers Sit, the HP box or the quest chip
    if(innerHeight>innerWidth){const ac=$('#actions'),tb=ac?ac.getBoundingClientRect().bottom:0;if(tb>0)colY=Math.max(colY,Math.min(tb+34+R+spread,innerHeight-R-8-span));}
    else colY=Math.max(colY,Math.min(124+spread,innerHeight-R-8-span)); // sideways: under the quest banner and the daily gift chip
    const keep=[...document.querySelectorAll('#hotbar .slot, #atkBtn, #hotPage, #hbEdit.hpEdit')].map(e=>e.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0);
    const hits=x=>{for(let k=-1;k<=1+extra;k++){const y=colY+(k<0?-spread:k===0?spread:spread+58*k);if(keep.some(r=>x+R+6>r.left&&x-R-6<r.right&&y+R+6>r.top&&y-R-6<r.bottom))return true;}return false;};
    // first try lifting the column (upright phones have room above); only if that is not enough, move it past the ring
    if(keep.length&&hits(colX)){const y0=colY;for(let y=y0;y>=R+8+spread;y-=8){colY=y;if(!hits(colX))break;}
      if(hits(colX)){colY=y0;const edge=dir<0?Math.min(...keep.map(r=>r.left))-R-14:Math.max(...keep.map(r=>r.right))+R+14;colX=dir<0?Math.max(150,edge):Math.min(innerWidth-150,edge);}}
    [['1',-spread],['0',spread]].forEach(([k,dy],i)=>{const o=card.querySelector(`.apOpt[data-loot="${k}"]`);
      const ox=colX,oy=Math.max(R+8,Math.min(innerHeight-R-8,colY+dy));
      o.style.left=ox+'px';o.style.top=oy+'px';o.style.setProperty('--fx',(ax-ox)+'px');o.style.setProperty('--fy',(ay-oy)+'px');o.style.transitionDelay=(i*45)+'ms';
      if(i===1){g.setAttribute('x2',ox);g.setAttribute('y2',oy);}
      // a gentle curve from the edge of Auto to the edge of the choice
      const sx=ax+dir*(b.width/2-2),ex=ox-dir*R,cx=(sx+ex)/2,cy=(ay+oy)/2+(oy-ay)*-.35;const d=`M${sx} ${ay} Q${cx} ${cy} ${ex} ${oy}`;
      for(const p of card.querySelectorAll(`path[data-for="${k}"]`)){p.setAttribute('d',d);const L=p.getTotalLength?p.getTotalLength():120;p.style.setProperty('--len',L);}});
    // the little 'Pick up' label sits just beside Auto, between the two lines
    // (v2.0.18) the little 'Pick up' title sits just above the first choice, not beside Auto where it covered the next button
    const t=card.querySelector('.apT'),o1=card.querySelector('.apOpt[data-loot="1"]');t.style.left=o1.style.left;t.style.top=Math.max(10,parseFloat(o1.style.top)-R-13)+'px';
    requestAnimationFrame(()=>requestAnimationFrame(()=>card.classList.add('show')));};
  // start auto-hunt with the chosen pick-up rule
  card.addEventListener('click',ev=>{const o=ev.target.closest('.apOpt');if(!o)return;ev.stopPropagation();setAutoLoot(o.dataset.loot==='1',true);
    o.classList.add('picked');setTimeout(()=>o.classList.remove('picked'),300);close();
    P.auto=true;$('#autoBtn').classList.add('on');sfx('click');
    addLog(`Auto-hunt on: you fight the nearest monster and drink tonics when HP runs low. Picking up: ${P.autoLoot===false?'only valuable things':'everything'}.`,'l-good');});
  // a tap on Auto while it is off opens the choices; while it is on, it turns off as before
  addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('#autoBtn');
    if(b){if(!P||!running||P.auto)return;if(typeof adClick==='function'&&adClick(ev))return; /* computers: js/autodesk.js */ev.stopImmediatePropagation();ev.preventDefault();if(card.hidden)open();else close();return;}
    if(!card.hidden&&!ev.target.closest('#autoPick .apOpt'))close();},true);
  addEventListener('resize',()=>{if(!card.hidden)close();});
  addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!card.hidden){ev.stopImmediatePropagation();close();}},true);})();
// ---- the rest button shows what it will do: a seated person (sit) or a standing one (stand up) ----
(()=>{const b=$('#sitBtn');if(!b)return;const svg=b.querySelector('svg.aic'),tx=b.querySelector('.atx');if(!svg)return;
  const SIT='<circle cx="9" cy="5" r="2.2"/><path d="M9 8v6h6v6M9 10l4 2M5 21h14"/>',STAND='<circle cx="12" cy="4" r="2.2"/><path d="M12 7v7M12 14l-3 7M12 14l3 7M12 9l-4 3M12 9l4 3"/><path d="M18 9l2-2 2 2" />';
  let was=null;setInterval(()=>{const sit=!!(P&&P.sitting);if(sit===was)return;was=sit;svg.innerHTML=sit?STAND:SIT;const t=sit?'Stand up (X)':'Sit to rest (X)';
    b.setAttribute('aria-label',t);b.dataset.tip=t;if(tx)tx.textContent=sit?'Stand':'Sit';b.classList.toggle('on',sit);},250);})();
// phones held sideways: tap the region name over the minimap to fold the map away (remembered)
(()=>{const mb=$('#minibox'),zn=$('#zName');if(!mb||!zn)return;try{if(localStorage.getItem('embervale.miniSlim')==='1')mb.classList.add('slim');}catch(e){}
  // (v1.94.4) a phone held upright shows only the region name; tapping it opens the big minimap under it (and closes it)
  zn.addEventListener('click',ev=>{if(!document.body.classList.contains('touchui'))return;ev.stopPropagation();
    if(innerHeight>innerWidth){const on=mb.classList.toggle('pmap');sfx('click');
      if(typeof setMiniBig==='function'){if(on){mb._wasBig=typeof miniBig!=='undefined'&&miniBig;setMiniBig(true);}else setMiniBig(!!mb._wasBig);}
      // (v2.3.0) open at its final width at once (it used to show wide for a moment, then shrink to the status box)
      {const hud=$('#hud');mb.style.width=on&&hud?Math.round(hud.getBoundingClientRect().width)+'px':'';}return;}
    mb.classList.toggle('slim');sfx('click');try{localStorage.setItem('embervale.miniSlim',mb.classList.contains('slim')?'1':'0');}catch(e){}});})();
// ---- phones: quick buttons on the right for the windows used most (Stats, Skills, Items, Equip, Quests) ----
(()=>{if($('#quick'))return;const q=document.createElement('div');q.id='quick';q.setAttribute('role','toolbar');q.setAttribute('aria-label','Quick windows');
  const I={status:['Stats (C)','<path d="M5 20V12M10 20V6M15 20v-9M20 20V9"/>'],skills:['Skills (K)','<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>'],
    equip:['Equipment','<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>'],
    items:['Items (I)','<path d="M5.5 9h13l-1.2 11.5H6.7z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>']}; // v1.39.2 no Quests button here any more: J, the menu and the quest tracker open it
  for(const [k,[t,p]] of Object.entries(I)){const b=document.createElement('button');b.type='button';b.className='qk';b.dataset.open=k;b.setAttribute('aria-label',t);b.title=t;
    b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;b.addEventListener('click',ev=>{ev.stopPropagation();if(!P||!running)return;sfx('click');togglePanel(k);});q.appendChild(b);}
  document.body.appendChild(q);
  // sit just under the minimap, wherever it ends up
  // upright: a row under the minimap (the online badge moves below it); sideways: a row at the top, beside the minimap
  const place=()=>{const mb=$('#minibox');if(!mb)return;const r=mb.getBoundingClientRect(),land=innerWidth>innerHeight&&innerHeight<=520;
    const top3=(land?['#menuBtn','#rideBtn']:['#menuBtn','#rideBtn','#sitBtn']).map(s=>$(s)).filter(b=>b&&b.parentElement&&b.parentElement.id==='actions'); // Ride may live in #quickL
    if(land){q.style.top=Math.round(r.top)+'px';q.style.right=Math.round(innerWidth-r.left+8)+'px';
      // narrow sideways phones: keep the top row of round buttons (Menu, Ride, Sit) clear of the quick buttons
      for(const b of top3)b.style.left='';
      const qr=q.getBoundingClientRect(),last=top3[top3.length-1];
      if(last&&qr.width&&last.getBoundingClientRect().right>qr.left-6){const step=42,c0=qr.left-4-19-step*(top3.length-1);
        top3.forEach((b,i)=>{b.style.left=Math.round(c0+i*step)+'px';});}
      // the online badge: just under the status box on the left (the list opens under it)
      const ob=$('#onlineBadge'),hud=$('#hud');if(ob&&hud&&document.body.classList.contains('touchui')){const hr=hud.getBoundingClientRect();
        ob.style.top=Math.round(hr.bottom+6)+'px';ob.style.left=Math.round(hr.left)+'px';ob.style.right='auto';
        const wl=$('#whoList');if(wl){const br=ob.getBoundingClientRect();wl.style.top=Math.round(br.bottom+6)+'px';wl.style.left=Math.round(hr.left)+'px';wl.style.right='auto';
          wl.style.maxHeight=Math.max(120,Math.round(innerHeight-br.bottom-16))+'px';}}}
    else{for(const b of top3)b.style.left='';q.style.top=Math.round(r.bottom+8)+'px';q.style.right=Math.round(innerWidth-r.right)+'px';const ob=$('#onlineBadge');
      // upright: the stylesheet decides left/right again
      if(ob){ob.style.left=ob.style.right='';const wl=$('#whoList');if(wl){wl.style.left=wl.style.right=wl.style.maxHeight='';}}
      // (v1.94.5) the open big map is as wide as the status box
      {const hud=$('#hud');if(mb.classList.contains('pmap')&&hud){const w=Math.round(hud.getBoundingClientRect().width)+'px';if(mb.style.width!==w)mb.style.width=w;}else if(mb.style.width)mb.style.width='';}
      // (v1.94.5) the quick buttons live in the thumb column on an upright phone, so the badge sits right under the map
      // box (the same 6px gap as under the status box), lined up with its right edge
      const qUnder=!document.body.classList.contains('thumbq')&&q.getClientRects().length&&q.getBoundingClientRect().height>0;
      if(ob&&document.body.classList.contains('touchui')){const r2=mb.getBoundingClientRect();ob.style.top=Math.round(qUnder?r2.bottom+58:r2.bottom+6)+'px';if(!qUnder){ob.style.right=Math.round(innerWidth-r2.right)+'px';ob.style.left='auto';}
      // the who's-online list opens UNDER the badge, so the badge can still be tapped to close it
      const wl=$('#whoList');if(wl){const br=ob.getBoundingClientRect();if(br.height)wl.style.top=Math.round(br.bottom+6)+'px';}}}};
  place();setInterval(place,600);addEventListener('resize',place);})();
// phones: the hotbar's ✎ edit button lives in the ☰ menu (tapping an empty slot still opens the editor)
(()=>{const move=()=>{const e=$('#hbEdit'),dx=$('#dockExtra'),hb=$('#hotbar');if(!e)return;const touch=document.body.classList.contains('touchui');
    if(!e._hpStop){e._hpStop=1;['pointerdown','pointerup'].forEach(t=>e.addEventListener(t,ev=>{if(e.classList.contains('hpEdit'))ev.stopPropagation();}));}
    if(touch&&e.parentElement!==document.body){document.body.appendChild(e);e.classList.add('hpEdit');if(typeof hpPlace==='function'){hpPlace.sig=null;hpPlace();}}else if(!touch&&hb&&e.parentElement!==hb){hb.appendChild(e);e.classList.remove('hpEdit');e.style.left=e.style.top='';e.hidden=false;}};
  /* (v2.0.18) phones: the edit button sits at one fixed spot beside the shortcut-page button (placed in js/hotpage.js) */
  move();setInterval(move,1000);addEventListener('resize',()=>setTimeout(move,60));})();
// the who's-online list also closes when you tap anywhere else
addEventListener('pointerdown',e=>{const l=$('#whoList'),b=$('#onlineBadge');if(!l||l.hidden)return;if(l.contains(e.target)||(b&&b.contains(e.target)))return;l.hidden=true;},true);
// phones: a clear screen in battle. After ~1.5s of fighting the minimap, quick buttons, online badge and chat fade
// away (HP, skills and Attack stay); they come back 3s after the fight, or at once when you tap where they were.
(()=>{let since=0,calm=0,on=false;
  const fighting=()=>{if(!P||P.dead||!running)return false;const t=P.target;
    return now-(P.hurtT||-9)<2.5||mobs.some(m=>!m.dead&&now-(m.hitF||-9)<2.5&&(m.myDmg||0)>0)||(t&&!t.dead&&!t.pvp&&dist(t,P)<(S.range||60)+t.d.size+30);};
  const set=v=>{if(on===v)return;on=v;document.body.classList.toggle('fightui',v);if(v){const l=$('#whoList');if(l)l.hidden=true;}};
  setInterval(()=>{const want=document.body.classList.contains('touchui')&&(typeof SETS==='undefined'||SETS.fightUi!==false)&&!document.querySelector('.panel:not([hidden]),#panel:not([hidden])');
    if(!want){since=0;set(false);return;}
    if(fighting()){calm=0;since=since||performance.now();if(performance.now()-since>1500)set(true);}
    else{since=0;calm=calm||performance.now();if(performance.now()-calm>3000)set(false);}},250);
  // a tap on a faded piece brings everything back for a while
  addEventListener('pointerdown',e=>{if(!on)return;const r=['#quick','#log'].map(s=>$(s)).filter(Boolean);
    if(r.some(el=>{const b=el.getBoundingClientRect();return e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom;})){set(false);since=performance.now()+6000;e.stopPropagation();e.preventDefault();}},true);})();
