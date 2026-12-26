"use strict";
/* ================= phones sideways: character buttons on the left =================
   Holding the phone sideways, Stats, Skills, Items, Equip and Ride move into one row on the left, just under
   the status box and the online badge, where the thumb rests and the screen is free. Quests stays by the
   minimap; Menu and Sit stay in the top row. Upright (and on a computer) everything goes back where it was.
   The buttons are moved, not copied, so they keep working exactly as before. They fade in fights like the rest. */
(()=>{const ids=['status','skills','equip','items'];
  const row=document.createElement('div');row.id='quickL';row.setAttribute('role','toolbar');row.setAttribute('aria-label','Character windows');row.hidden=true;document.body.appendChild(row);
  const home=[]; // [element, original parent, original next sibling], in the order they were moved
  const sideways=()=>document.body.classList.contains('touchui')&&innerWidth>innerHeight&&innerHeight<=520;
  const wanted=()=>ids.map(k=>document.querySelector(`#quick .qk[data-open="${k}"],#quickL .qk[data-open="${k}"]`)).filter(Boolean); // (v2.3.0) Ride moved to the right (js/rideright.js)
  function sync(){
    {const pbw=document.getElementById('partyBox');if(pbw&&innerHeight<=innerWidth&&pbw.style.width)pbw.style.width='';} // the status-box width is only for upright phones
    if(sideways()){
      const list=wanted();
      if(list.some((el,i)=>row.children[i]!==el)){for(const el of list){if(el.parentElement!==row&&!home.some(h=>h[0]===el))home.push([el,el.parentElement,el.nextSibling]);row.appendChild(el);}}
      row.hidden=false;
      // just under the online badge (or the status box if the badge is not shown)
      const hud=document.getElementById('hud'),ob=document.getElementById('onlineBadge');if(!hud)return;
      const hr=hud.getBoundingClientRect(),br=ob&&getComputedStyle(ob).display!=='none'?ob.getBoundingClientRect():null;
      row.style.top=Math.round((br&&br.height?br.bottom:hr.bottom)+8)+'px';row.style.left=Math.round(hr.left)+'px';
      stackSideways(hr);}
    else if(home.length){ // put them back, last moved first, so every one lands before its old neighbour
      for(let i=home.length-1;i>=0;i--){const [el,p,n]=home[i];p.insertBefore(el,n&&n.parentElement===p?n:null);}
      home.length=0;row.hidden=true;}
    else row.hidden=true;
    if(!sideways()){placeSit(false);placeGW(false);if(document.body.classList.contains('touchui'))stackUpright();}}
  const vis=e=>e&&!e.hidden&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0;
  // (v2.3.0) Menu may sit on the right now (js/rideright.js): things placed by it keep its old top-centre spot
  const menuSpot=m=>m&&m.parentElement&&m.parentElement.id==='menuR'?{left:innerWidth*.42-21,right:innerWidth*.42+21,top:4,bottom:46,width:42,height:42}:m.getBoundingClientRect();
  // sideways: the party box goes under the left row and stops above the chat box (it scrolls if it is long);
  // the buffs become a small row at the top centre, under Menu and Sit
  // sideways: Sit goes on the right, just left of Auto (same height); upright the stylesheet places it again
  function placeSit(side){const sit=document.getElementById('sitBtn'),auto=document.getElementById('autoBtn');if(!sit)return;
    if(side&&auto&&vis(auto)){const a=auto.getBoundingClientRect(),w=sit.getBoundingClientRect().width||38;
      Object.assign(sit.style,{left:Math.round(a.left-w-10)+'px',top:Math.round(a.top+(a.height-w)/2)+'px',right:'auto',transform:'none'});sit.classList.add('sitR');}
    else if(sit.classList.contains('sitR')){sit.style.left=sit.style.top=sit.style.right=sit.style.transform='';sit.classList.remove('sitR');}}
  // sideways: the guild war banner goes in the top row, right of Menu and before the Quests button (out of the way of the hero)
  function placeGW(side){const gw=document.getElementById('gwBar');if(!gw)return;
    if(!side){if(gw.classList.contains('gwTop')){gw.classList.remove('gwTop');gw.style.left=gw.style.top=gw.style.maxWidth='';}return;}
    if(gw.hidden)return;const m=document.getElementById('menuBtn'),q=document.querySelector('#quick .qk'),mini=document.getElementById('minibox');if(!m||!vis(m))return;
    const mr=menuSpot(m),stop=(q&&vis(q)?q.getBoundingClientRect().left:mini?mini.getBoundingClientRect().left:innerWidth)-10,left=Math.round(mr.right+10);
    gw.classList.add('gwTop');
    if(stop-left>=240){gw.style.left=left+'px';gw.style.maxWidth=Math.round(stop-left)+'px';gw.style.top=Math.round(mr.top+Math.max(0,(mr.height-gw.getBoundingClientRect().height)/2))+'px';}
    else{ // narrow phones: just under the top row (and under the buff icons when there are any)
      const bf=document.getElementById('buffs'),below=bf&&vis(bf)?bf.getBoundingClientRect().bottom:mr.bottom;const L=Math.round(Math.max(8,mr.left-20));
      gw.style.left=L+'px';gw.style.maxWidth=Math.round(stop-L)+'px';gw.style.top=Math.round(below+6)+'px';}}
  function stackSideways(hr){placeSit(true);placeGW(true);
    const pb=document.getElementById('partyBox'),log=document.getElementById('log'),bf=document.getElementById('buffs');
    const obp=document.getElementById('onlineBadge'),above=vis(row)?row.getBoundingClientRect().bottom:vis(obp)?obp.getBoundingClientRect().bottom:hr.bottom; // (v2.3.692) the row may be gone (js/landplay.js): then under the badge
    if(pb){const top=Math.round(above+8),hv=document.getElementById('ldpVit'),lt=Math.min(vis(log)?log.getBoundingClientRect().top:innerHeight,vis(hv)&&hv.getBoundingClientRect().left<hr.left+pb.getBoundingClientRect().width+6?hv.getBoundingClientRect().top:innerHeight);pb.style.width='';pb.style.top=top+'px';pb.style.left=Math.round(hr.left)+'px';
      pb.style.maxHeight=Math.max(30,Math.round(lt-top-8))+'px';pb.style.overflowY='auto';}
    if(bf){const tops=['menuBtn'].map(id=>document.getElementById(id)).filter(vis).map(menuSpot);
      bf.style.flexDirection='row';bf.style.right='auto';
      if(tops.length){const l=Math.min(...tops.map(r=>r.left)),r=Math.max(...tops.map(r=>r.right)),b=Math.max(...tops.map(r=>r.bottom));
        const w=bf.getBoundingClientRect().width||0;let top=b+6,left=Math.max(8,(l+r)/2-w/2);
        // (v2.3.2, user request) with Menu on the right: level with the top of the status box, in the middle of the screen
        {const m=document.getElementById('menuBtn');if(m&&m.parentElement&&m.parentElement.id==='menuR'){top=hr.top;left=Math.max(8,innerWidth/2-w/2);}}
        // (v1.53.2) a boss HP bar across the top: the buff row goes under it instead of over it
        const bb=document.getElementById('bossBar');if(vis(bb)){const br=bb.getBoundingClientRect();if(left<br.right&&left+w>br.left&&top<br.bottom+6)top=br.bottom+6;} // (v2.3.374) also when it is above the bar: the quest line then took the top strip, pushed the bar down onto the row, the row jumped back up, the quest line hid... a flicker every second
        bf.style.top=Math.round(top)+'px';bf.style.left=Math.round(left)+'px';}}}
  // upright: the party box goes below the quick buttons if they would meet; buffs start under the online badge
  function stackUpright(){
    const pb=document.getElementById('partyBox'),hud=document.getElementById('hud'),q=document.getElementById('quick'),ob=document.getElementById('onlineBadge'),bf=document.getElementById('buffs'),mb=document.getElementById('minibox');
    // (v1.94.1) as wide as the status box, open or folded: it always fits beside the map, so opening it no longer
    // pushes it down under the map (it used to be wider than the status box when open)
    if(pb&&hud){const hr=hud.getBoundingClientRect();let top=hr.bottom+6;pb.style.left='';pb.style.maxHeight='';pb.style.overflowY='';pb.style.width=Math.round(hr.width)+'px';
      const qTop=vis(q)&&!document.body.classList.contains('thumbq'); // in the thumb column (js/phoneui.js) they are not up here
      if(qTop){const qr=q.getBoundingClientRect(),w=pb.getBoundingClientRect().width||175;if(qr.left<hr.left+w+6&&qr.bottom>top)top=qr.bottom+8;}
      if(mb&&vis(mb)){const mr=mb.getBoundingClientRect(),w=pb.getBoundingClientRect().width||175;if(hr.left+w+6>mr.left&&mr.bottom>top)top=Math.max(top,mr.bottom+8);} // too wide to sit beside the map
      pb.style.top=Math.round(top)+'px';}
    if(bf&&mb){const mr=mb.getBoundingClientRect();let top=mr.bottom+8;for(const e of [document.body.classList.contains('thumbq')?null:q,ob])if(e&&vis(e))top=Math.max(top,e.getBoundingClientRect().bottom+8);
      bf.style.flexDirection='';bf.style.left='';bf.style.top=Math.round(top)+'px';bf.style.right=Math.round(innerWidth-mr.right)+'px';bf.style.marginTop='0';}}
  window.phoneLayout=sync;
  sync();setInterval(sync,300);addEventListener('resize',()=>setTimeout(sync,60));
  addEventListener('orientationchange',()=>setTimeout(sync,200));})();
