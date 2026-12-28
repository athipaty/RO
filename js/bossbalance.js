"use strict";
/* ================= sizes and outlines of the newly drawn bosses, balanced (owner request) =================
   The new pictures came out up to 2.4 times as big as the old ones, some of them and not others, under thick outlines.
     BK_SIZE  how much each picture is shrunk (js/boss3d.js, round the feet): measured old and new on the screen, then
              set between the old size and one size per rank (mini-boss, boss, world boss; a little more by level)
     bkLine   the share of its drawn width an outline keeps, so that every boss has the same thin line on the screen
   Looks only: hit boxes, reach and numbers are not touched. */
const BK_SIZE={
 hopperchief:0.92,hornback:1,woolhorn:1,grandscarecrow:0.68,bramblewarden:0.8,lupealpha:0.88,mistmother:0.63,
 marshhag:0.74,harvestmatron:0.66,thornmother:0.67,glenkeeper:0.83,gnarledelder:0.63,gnarlroot:0.57,scarabqueen:0.69,
 antlerking:0.75,skyclaw:0.63,dunetyrant:0.6,fallenpaladin:0.68,gloomking:0.66,canyontyrant:0.77,warlord:0.69,
 rustforeman:0.81,gatewarden:0.68,orchidra:0.55,frostmatron:0.76,ashcolossus:0.66,rimeheart:0.74,reefmatriarch:0.53,
 geodecolossus:0.68,mirematriarch:0.55,leviathan:0.57,hrimfang:0.7,hollowking:0.69,krakenmatron:0.62,barrowqueen:0.6,
 paleregent:0.71,cinderwyrm:0.72,voltaris:0.62,ignarok:0.69,astrael:0.54};
for(const id in BK_SIZE)if(B3_TOP[id])B3_TOP[id]=Math.round(B3_TOP[id]*BK_SIZE[id]+2);
function bkLine(m){const w=window.BK_LINE||.8;if(!m||!m.d)return .55;return Math.max(.3,Math.min(.8,w/(B3_K(m.d)*BM_SCALE(m.d)*(BK_SIZE[m.d.id]||1))));}
