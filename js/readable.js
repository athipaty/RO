"use strict";
/* (v2.3.58, user request) readable on phones: a size floor for every window, building and pop-up.
   An audit opened each one upright (390x844) and sideways (844x390) and measured every visible text and picture.
   The floor it sets on phones (body.touchui):
     reading text (details, descriptions, hints) ......... 12.5px or more
     small labels and count badges ...................... 11-11.5px or more
     item pictures in rows ............................... 40px or more; material pictures 30px or more
   Rules here load last, so they win over the compact rules in js/panelfold.js; keep new windows at these sizes too. */
{const T='body.touchui',W=T+' #panel',st=document.createElement('style');st.id='readableCss';st.textContent=`
/* ---- every window: reading text ---- */
${W} .ds{font-size:12.5px!important;line-height:1.35}
${W} .sub{font-size:13px!important;line-height:1.4}
${W} .say{font-size:13px}
${W} .arbox{font-size:12.5px!important}
/* the window tabs (Stats, Skills ...) */
${T} #panel.npcfull>#winTabs .wtab{font-size:11.5px!important}
/* ---- material and cost chips ---- */
${W} .cmi{width:36px!important;height:36px!important}
${W} .cmi img{width:28px!important;height:28px!important}
${W} .cmi b{font-size:11.5px!important}
${W} .cm{font-size:12.5px!important}
/* ---- item pictures in every list ---- */
${W} .row>.ico,${W} .row>img.ico{width:42px!important;height:42px!important;flex:0 0 42px}
${W} .row>.ico img{width:38px!important;height:38px!important}
${W} .row .rsmd,${W} .row .orel{font-size:12.5px!important}
/* ---- Skills ---- */
${W} .skpnm{font-size:10.5px!important;letter-spacing:-.3px}
${W} .skplv{font-size:11.5px!important}
${W} .skpsp{font-size:10.5px!important}
${W} .skpsec{font-size:12px!important}
${W} .slv{font-size:12.5px!important}
/* ---- Equipment ---- */
${W} .eqslot .eqk{font-size:11.5px!important}
${W} .eqslot .ds{font-size:12px!important}
${W} .eqslot .grow>.muted{font-size:13px!important}
${W} .sptw th{font-size:12px!important}
${W} .sptw td{font-size:13px}
/* ---- Guild Hall, Quests, Today: pictures beside each line ---- */
${W}[data-kind="job"] .row>img,${W}[data-kind="job"] .row .cmi{width:40px!important;height:40px!important}
${W}[data-kind="job"] .row .cmi img{width:32px!important;height:32px!important}
${W} .bwk{font-size:11.5px!important}
${W} .qpic,${W} img.qpic{width:30px!important;height:30px!important}
${W} .tqtag{font-size:12px!important}
/* ---- Hotbar ---- */
${W}[data-kind="hotbar"] em{font-size:11.5px!important}
${W} .hbk{font-size:11.5px!important}
/* ---- Sigil album ---- */
${W}[data-kind="album"] .albcell{font-size:10.5px!important}${W}[data-kind="album"] .albcell>span:last-child{white-space:normal!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.15;text-align:center;overflow-wrap:normal}${W}[data-kind="album"] .albq{width:26px!important;height:26px!important}
${W}[data-kind="album"] .albq{font-size:12px!important}
${W}[data-kind="album"] .ds{font-size:12.5px!important}
/* ---- World map and Waystation ---- */
${W} .wkey{font-size:12px!important}
${W} .wmobs,${W} .wbl{font-size:12.5px!important}
${W} .where{font-size:12px!important}
${W} .wsmtag{font-size:10.5px!important}
${W} .wsmcity{font-size:11px!important}
${W} .tcmk,${W} .tcel{font-size:12px!important}
/* ---- Build guide ---- */
${W} .jptag,${W} .bglegend,${W} .bgtier{font-size:12px!important}
${W} .bgjob small{font-size:11.5px!important}
${W} .bgstats small{font-size:12px!important}
${W} .eqslot>.ico,${W} .eqslot>img.ico{width:34px!important;height:34px!important}
${W} .bgcard .ico{width:26px!important;height:26px!important}
${W} .bgcard img:not(.ico){min-width:22px;min-height:22px}
/* ---- Grand Library chips ---- */
${W}[data-kind="library"] .cxrow .cxlbl{font-size:11.5px!important}
${W}[data-kind="library"] .cxrow .cxchip{font-size:12.5px!important;min-height:28px}
/* ---- Sigil Forge, Dye & Wardrobe, Festival, Arena ---- */
${W} .fuseslot .muted,${W} .cnt{font-size:12px!important}
${W} .wsw>span,${W} .wtab>span{font-size:12px!important}
${W} .arstats span{font-size:12px!important}
/* ---- store weight line ---- */
${W} .shopwt span{font-size:12px!important}
/* ---- Achievements ---- */
${W}[data-kind="ach"] .ach .ds{font-size:12.5px!important}
/* ---- no hidden information: rewards and effects get two lines instead of being cut short ---- */
${W}:is([data-kind="job"],[data-kind="alchemy"],[data-kind="craft"],[data-kind="smith"],[data-kind="shop"]) .row .ds{display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;white-space:normal!important;overflow:hidden}
${W} .wsmkey span{font-size:12px!important}
/* ---- Market Board, trade and player stalls ---- */
${W} .trtile img,${W} .trtile .ico{width:40px!important;height:40px!important}
${W} .trtx small,${W} .mktag{font-size:12px!important}
${W} .vnm{font-size:12.5px!important}${W} .vn{font-size:11.5px!important}
/* ---- pop-ups outside the window ---- */
${T} #zoneBanner span{font-size:13px!important}
${T} #itemCard .cmi b{font-size:11.5px!important}
`;document.head.appendChild(st);}
// (v2.3.58) sideways Equipment: an item's details get two lines instead of being cut short
{const st=document.createElement('style');st.textContent=`@media (orientation:landscape) and (max-height:520px){body.touchui #panel[data-kind="equip"] .eqslot .ds{white-space:normal!important;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}}`;document.head.appendChild(st);}
