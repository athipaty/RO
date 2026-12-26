"use strict";
/* ================= a tidier play screen (v2.3.679, user request) =================
   · a boss fight owns the top of the screen: the gift buttons and the "online" badge step aside until it is
     over, and the boss's own monster card is not shown under its big bar
   · phones: counts sit whole at the bottom of the round buttons (the ring used to cut them), empty slots and the
     edit pencil stay faint so the skills you have stand out, gift buttons are short and leave during a fight
   · computers: on a big screen the menu is two even rows (no row with one button left over), and the EXP line at the bottom is thick enough to read, with ten marks */
const ptBoss=()=>{const b=document.getElementById('bossBar');return !!(b&&!b.hidden&&b.getClientRects().length);};
setInterval(()=>{try{const on=ptBoss();if(on!==document.body.classList.contains('ptBoss'))document.body.classList.toggle('ptBoss',on);
  const t=P&&P.target,dup=!!(on&&t&&t.d&&t.d.boss);if(dup!==document.body.classList.contains('ptBossT'))document.body.classList.toggle('ptBossT',dup);}catch(e){}},300);
{const st=document.createElement('style');st.id='playTidyCss';const T='body.touchui',D='body:not(.touchui)';st.textContent=`
body #onlineBadge{cursor:default}
body.ptBossT #target{display:none!important}
body.ptBoss :is(#giftPill,#launchPill,#backPill,#onlineBadge),${T}.fightui :is(#giftPill,#launchPill,#backPill){display:none!important}
:is(#giftPill,#launchPill,#backPill){white-space:nowrap}
${T} #hotbar .slot .n{right:auto!important;left:50%!important;top:auto!important;bottom:3px!important;transform:translateX(-50%);font-size:11.5px!important;line-height:1!important;padding:1px 5px;border-radius:7px;background:rgba(8,11,18,.78)}
${T} #hotbar .slot .n:empty{display:none}
${T} #hotbar .slot.empty{opacity:.5!important}${T} #hotbar .slot.empty:active{opacity:.85!important}${T} #hbEdit.hpEdit{opacity:.55}
@media (min-width:1520px) and (min-height:640px){${D} #menu{grid-template-columns:repeat(8,48px)}${D} #menu .dk{width:48px}${D} #menu .dk span{max-width:none;overflow:visible;font-size:10px;letter-spacing:-.03em}}
@media (min-width:1041px) and (max-width:1290px){${D} #log{width:300px!important;box-sizing:border-box}}
${D} #expEdge{height:7px}${D} #expEdge .b{height:5px}${D} #expEdge .j{height:2px}${D} #expEdge:hover{height:9px}
${D} #expEdge::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),rgba(255,255,255,.28) calc(10% - 1px) 10%)}`;document.head.appendChild(st);}
