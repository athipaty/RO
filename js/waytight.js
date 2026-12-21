"use strict";
/* ================= the Waystation map packed tighter (v2.3.637, user request: "too much space between each map") =================
   Tobin's Waystation and the Waystone Shard draw the same picture map as the World map (M), where v2.3.571 set the tiles
   92 px apart. In the travel windows that left long empty roads between places, so only a few fit on a phone. Here the
   step is 62 px and the tiles are drawn at scale .8 instead of .58, so they stay about the same size on screen, the
   squares nearly touch and far more of the world shows at once. The World map (M) keeps its wider spacing.
   Loaded after js/worldmap3.js. */
(()=>{const st=document.createElement('style'),K=['warp','waystone'].map(k=>`#panel[data-kind="${k}"] .wsmscroll.big`);st.textContent=`
${K.map(k=>k+' .wsm').join(',')}{width:calc(var(--U) * 62px);margin:30px 30px 34px 30px}
${K.map(k=>k+' .wsmt').join(',')}{scale:.8}`;
document.head.appendChild(st);})();
