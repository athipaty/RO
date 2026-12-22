"use strict";
/* ================= each calling known by its head (v2.3.642, user request: "I want the player to see and recognise
   at once: oh, this is ... that is cool. Some jobs look the same") =================
   The head is about half of the hero, so each calling gets its own headpiece there, drawn in the new art's style.
   A cosmetic hat the player wears always wins (the headpiece is hidden under it). Archers (v2.3.642), swordsmen (v2.3.643):
     Warden      a steel half-helm with a nose guard; Bulwark a white helm with a red plume; Aegislord a gold helm with a white plume
     Ravager     a horned helm; Warbringer a black helm with dark gold-tipped horns
     Runeguard   a rune circlet with a glowing crystal over the brow; Runelord three crystals
     Ranger      a green archer's cap with a long red feather
     Sharpshooter a leather headband with a brass scope lens over the near eye; Deadeye (its master) a gold, glowing lens
     Wildstalker a wolf-pelt hood with ears and a fang trim; Beastlord (its master) a dark pelt with glowing eyes
     Falconer    a leather falconer's cap with flaps and a fan of feathers; Skywarden (its master) a white, gold-winged cap
   jobHead(cls,x,hy,f,bk) is called by js/hero2.js where hats are drawn (x,hy = the head's centre, f = facing).
   window.JOBHEAD_OFF = true hides them all (for comparing). Looks only. */
const JH_OL='#2a1c14';
const jhFS=()=>{ctx.fill();ctx.stroke();};
const JOB_HEAD={
  // ---- a steel helm: dome, brow band with rivets, cheek guards; a nasal bar, a plume, horns or wings as asked ----
  helm(x,hy,f,bk,o){ctx.save();ctx.strokeStyle=JH_OL;ctx.lineWidth=1.4;const sw=Math.sin(now*2.4)*.6;
    if(o.plume){ctx.fillStyle=o.plume;ctx.beginPath();ctx.moveTo(x+f*3,hy-17);ctx.quadraticCurveTo(x-f*2,hy-30+sw,x-f*16,hy-26+sw);ctx.quadraticCurveTo(x-f*24,hy-20+sw,x-f*23,hy-8+sw);
      ctx.quadraticCurveTo(x-f*18,hy-17,x-f*7,hy-14);ctx.closePath();jhFS();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.8;
      for(const k of [0,1,2]){ctx.beginPath();ctx.moveTo(x-f*(2+k*4),hy-17-k*.5);ctx.quadraticCurveTo(x-f*(10+k*3),hy-26+k*2+sw,x-f*(18+k*1.5),hy-20+k*4+sw);ctx.stroke();}ctx.strokeStyle=JH_OL;ctx.lineWidth=1.4;}
    if(o.horns)for(const k of [-1,1]){ctx.fillStyle=o.horns;ctx.beginPath();ctx.moveTo(x+k*10,hy-8);ctx.quadraticCurveTo(x+k*25,hy-10,x+k*23,hy-29);ctx.quadraticCurveTo(x+k*19,hy-16,x+k*8,hy-15);ctx.closePath();jhFS();
      ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=.9;for(const u of [.35,.55,.72]){ctx.beginPath();ctx.moveTo(x+k*(10+12*u),hy-9-6*u);ctx.lineTo(x+k*(9+10*u),hy-15-4*u);ctx.stroke();}
      if(o.hornTip){ctx.fillStyle=o.hornTip;ctx.beginPath();ctx.moveTo(x+k*23,hy-29);ctx.quadraticCurveTo(x+k*23.5,hy-23,x+k*22,hy-20);ctx.quadraticCurveTo(x+k*21,hy-23,x+k*23,hy-29);ctx.fill();}
      ctx.strokeStyle=JH_OL;ctx.lineWidth=1.4;}
    if(o.wings)for(const k of [-1,1]){ctx.fillStyle=o.wings;ctx.beginPath();ctx.moveTo(x+k*12,hy-8);ctx.quadraticCurveTo(x+k*24,hy-14,x+k*26,hy-27);ctx.quadraticCurveTo(x+k*22,hy-21,x+k*19,hy-21);
      ctx.quadraticCurveTo(x+k*23,hy-15,x+k*17,hy-13);ctx.quadraticCurveTo(x+k*20,hy-10,x+k*13,hy-4);ctx.closePath();jhFS();}
    // cheek guards
    for(const k of [-1,1]){ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x+k*14.6,hy-2);ctx.quadraticCurveTo(x+k*15.4,hy+4,x+k*13,hy+8.5);ctx.lineTo(x+k*10.2,hy+7);ctx.lineTo(x+k*10.6,hy-1);ctx.closePath();jhFS();}
    // the dome over the hair
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-15,hy+.5);ctx.quadraticCurveTo(x-15.6,hy-17.5,x,hy-18);ctx.quadraticCurveTo(x+15.6,hy-17.5,x+15,hy+.5);ctx.quadraticCurveTo(x,hy-4.8,x-15,hy+.5);ctx.closePath();jhFS();
    ctx.fillStyle=o.c2||'rgba(0,0,0,.14)';ctx.beginPath();ctx.moveTo(x+f*4,hy-17.4);ctx.quadraticCurveTo(x+f*15,hy-15,x+f*14.6,hy-.6);ctx.quadraticCurveTo(x+f*9,hy-3.2,x+f*6,hy-3.6);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-f*1,hy-17.8);ctx.quadraticCurveTo(x+f*1.5,hy-10,x+f*1,hy-4);ctx.stroke();ctx.strokeStyle=JH_OL;ctx.lineWidth=1.4;
    // brow band and rivets
    ctx.fillStyle=o.band;ctx.beginPath();ctx.moveTo(x-15.2,hy+.6);ctx.quadraticCurveTo(x,hy-4.8,x+15.2,hy+.6);ctx.lineTo(x+15,hy-2.6);ctx.quadraticCurveTo(x,hy-8,x-15,hy-2.6);ctx.closePath();jhFS();
    if(!bk){ctx.fillStyle=o.rivet||'#e8e0c8';for(const u of [-.75,-.4,0,.4,.75]){const rx=x+u*14,ry=hy-1.2-4.2*(1-u*u)+.2;ctx.beginPath();ctx.arc(rx,ry,.9,0,7);ctx.fill();}}
    if(o.nasal&&!bk){ctx.fillStyle=o.c;ctx.beginPath();ctx.roundRect(x+f*2.6-1.4,hy-4.5,2.8,6.6,1);jhFS();}
    if(o.crest&&!bk){ctx.fillStyle=o.crest;ctx.beginPath();ctx.moveTo(x+f*1,hy-11.5);ctx.lineTo(x+f*1+2.6,hy-8.2);ctx.lineTo(x+f*1,hy-4.9);ctx.lineTo(x+f*1-2.6,hy-8.2);ctx.closePath();jhFS();}
    ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(x-f*5,hy-12,4.6,1.8,-f*.35,0,7);ctx.fill();
    ctx.restore();},
  // ---- a rune circlet: a thin metal band and glowing crystals floating over the brow ----
  runecirclet(x,hy,f,bk,o){ctx.save();ctx.strokeStyle=JH_OL;ctx.lineWidth=1.2;
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-13.2,hy-4.5);ctx.quadraticCurveTo(x,hy-9.5,x+13.2,hy-4.5);ctx.lineTo(x+13,hy-2.3);ctx.quadraticCurveTo(x,hy-7.2,x-13,hy-2.3);ctx.closePath();jhFS();
    const bob=Math.sin(now*2.2)*1.2,g=.5+.3*Math.sin(now*3.4),cx=x+f*1.5;
    const shard=(sx,sy,w,h,r)=>{ctx.save();ctx.translate(sx,sy);ctx.rotate(r);
      ctx.globalAlpha=g*.6;ctx.fillStyle=o.glow;ctx.beginPath();ctx.ellipse(0,0,w*1.9,h*1.25,0,0,7);ctx.fill();ctx.globalAlpha=1;
      ctx.fillStyle=o.gem;ctx.strokeStyle=JH_OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(0,-h);ctx.lineTo(w,0);ctx.lineTo(0,h);ctx.lineTo(-w,0);ctx.closePath();jhFS();
      ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.moveTo(0,-h+1.5);ctx.lineTo(w*.5,-1);ctx.lineTo(0,0);ctx.closePath();ctx.fill();ctx.restore();};
    if(o.three){shard(cx-f*9,hy-16+bob*.7,2.4,4.6,-f*.35);shard(cx+f*9,hy-16-bob*.7,2.4,4.6,f*.35);shard(cx,hy-20+bob,3.4,7,0);}
    else shard(cx,hy-16+bob,3,5.6,0);
    if(!bk){ctx.fillStyle=o.gem;ctx.strokeStyle=JH_OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx,hy-9.6);ctx.lineTo(cx+2.2,hy-7.2);ctx.lineTo(cx,hy-4.8);ctx.lineTo(cx-2.2,hy-7.2);ctx.closePath();jhFS();}
    ctx.restore();},
  // ---- a pointed archer's cap, the tip falling back, a long feather ----
  archercap(x,hy,f,bk,o){ctx.save();ctx.translate(x,hy-6);ctx.rotate(-f*.08);ctx.strokeStyle=JH_OL;ctx.lineWidth=1.4;
    const fw=Math.sin(now*2.6)*.7;
    ctx.fillStyle=o.feather;ctx.beginPath();ctx.moveTo(-f*6,-8);ctx.quadraticCurveTo(-f*16,-20+fw,-f*27,-21+fw);ctx.quadraticCurveTo(-f*16,-14,-f*5,-4);ctx.closePath();jhFS();
    ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-f*6,-7);ctx.quadraticCurveTo(-f*16,-17+fw,-f*26,-20.5+fw);ctx.stroke();ctx.strokeStyle=JH_OL;ctx.lineWidth=1.4;
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(-f*3,-15);ctx.quadraticCurveTo(-f*15,-18,-f*22,-9);ctx.quadraticCurveTo(-f*15,-10,-f*10,-6);ctx.closePath();jhFS(); // the tip falling back
    ctx.beginPath();ctx.moveTo(-15,2);ctx.quadraticCurveTo(-14,-15,f*1,-17);ctx.quadraticCurveTo(15,-15,15,2);ctx.closePath();jhFS(); // the crown, over the hair
    ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(f*1,-16.5);ctx.quadraticCurveTo(-f*3,-8,-f*2,0);ctx.stroke();ctx.strokeStyle=JH_OL;ctx.lineWidth=1.4;
    ctx.fillStyle=o.band;ctx.beginPath();ctx.moveTo(-f*15.5,2.6);ctx.quadraticCurveTo(0,6.8,f*14,2.6);ctx.lineTo(f*19,-4.5);ctx.lineTo(f*12.5,-.8);ctx.quadraticCurveTo(0,2.8,-f*14.8,-.8);ctx.closePath();jhFS(); // the brim, its front turned up to a point
    ctx.fillStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.ellipse(f*4,-10,4.5,1.6,-f*.25,0,7);ctx.fill();ctx.restore();},
  // ---- a headband with a scope lens over the near eye ----
  scope(x,hy,f,bk,o){ctx.save();ctx.strokeStyle=JH_OL;ctx.lineWidth=1.2;
    ctx.fillStyle=o.band;ctx.beginPath();ctx.moveTo(x-13,hy-5);ctx.quadraticCurveTo(x,hy-9,x+13,hy-5);ctx.lineTo(x+12.6,hy-1.8);ctx.quadraticCurveTo(x,hy-5.6,x-12.6,hy-1.8);ctx.closePath();jhFS();
    if(bk){ctx.fillStyle=o.metal;ctx.beginPath();ctx.roundRect(x-2.5,hy-6.6,5,3.6,1);jhFS();ctx.restore();return;}
    const ex=x+f*2.6+f*4.8,ey=hy+2.5; // the near eye (same place js/hero2.js draws it)
    // the arm from the band down to the lens, and a little tube sticking out sideways
    ctx.fillStyle=o.metal;ctx.beginPath();ctx.roundRect(ex+f*3.2-1.2,hy-4,2.4,4.6,.8);jhFS();
    ctx.beginPath();ctx.roundRect(f>0?ex+4:ex-9,ey-2,5,4,1);jhFS();
    ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(ex,ey,4.4,0,7);ctx.fillStyle=o.metal;jhFS();
    const glow=o.glow?.55+.25*Math.sin(now*3):0;
    ctx.fillStyle=o.glass;ctx.beginPath();ctx.arc(ex,ey,3,0,7);ctx.fill();
    if(glow){ctx.globalAlpha=glow;ctx.fillStyle=o.glow;ctx.beginPath();ctx.arc(ex,ey,4.8,0,7);ctx.fill();ctx.globalAlpha=1;}
    ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.ellipse(ex-1.1,ey-1.2,1.3,.8,-.5,0,7);ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(ex-2,ey);ctx.lineTo(ex+2,ey);ctx.moveTo(ex,ey-2);ctx.lineTo(ex,ey+2);ctx.stroke();
    ctx.restore();},
  // ---- a wolf-pelt hood: ears on top, a row of fangs over the brow, the pelt down the back ----
  wolfhood(x,hy,f,bk,o){ctx.save();ctx.strokeStyle=JH_OL;ctx.lineWidth=1.4;
    // the pelt's tail hanging behind
    const sw=Math.sin(now*2.2)*.8;ctx.fillStyle=o.c2;ctx.beginPath();ctx.moveTo(x-f*9,hy+4);ctx.quadraticCurveTo(x-f*20,hy+10+sw,x-f*17,hy+22+sw);ctx.quadraticCurveTo(x-f*13,hy+14,x-f*4,hy+9);ctx.closePath();jhFS();
    // ears
    for(const k of [-1,1]){const ex=x+k*8.5;ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(ex-k*5,hy-11);ctx.lineTo(ex+k*2.5,hy-25);ctx.lineTo(ex+k*5.5,hy-8);ctx.closePath();jhFS();
      ctx.fillStyle=o.ear;ctx.beginPath();ctx.moveTo(ex-k*1.8,hy-12);ctx.lineTo(ex+k*2.2,hy-21);ctx.lineTo(ex+k*3.4,hy-11);ctx.closePath();ctx.fill();}
    // the hood round the head, open for the face
    ctx.fillStyle=o.c;ctx.beginPath();ctx.ellipse(x,hy-1.5,15.4,15,0,0,7);if(!bk){ctx.moveTo(x+f*1.2+11,hy+3.6);ctx.ellipse(x+f*1.2,hy+3.6,11,10.4,0,0,7);}ctx.fill('evenodd');ctx.stroke();
    // fur tufts on the crown
    ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.9;for(const k of [-6,-2,2,6]){ctx.beginPath();ctx.moveTo(x+k,hy-14.5);ctx.lineTo(x+k+1.5,hy-11);ctx.stroke();}
    ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.ellipse(x-f*5,hy-11,5,1.8,-f*.3,0,7);ctx.fill();
    if(!bk){// the wolf's muzzle over the brow, with fangs
      ctx.strokeStyle=JH_OL;ctx.lineWidth=1.3;ctx.fillStyle=o.c2;ctx.beginPath();ctx.moveTo(x+f*1.2-11,hy-5.5);ctx.quadraticCurveTo(x+f*1.2,hy-12,x+f*1.2+11,hy-5.5);ctx.quadraticCurveTo(x+f*1.2,hy-7.8,x+f*1.2-11,hy-5.5);ctx.closePath();jhFS();
      ctx.fillStyle='#f4ecd8';for(const k of [-7,-3.5,3.5,7]){const tx=x+f*1.2+k,ty=hy-6.6+Math.abs(k)*.12;ctx.beginPath();ctx.moveTo(tx-1.3,ty);ctx.lineTo(tx,ty+3);ctx.lineTo(tx+1.3,ty);ctx.closePath();ctx.fill();ctx.lineWidth=.7;ctx.stroke();}
      ctx.fillStyle=JH_OL;ctx.beginPath();ctx.ellipse(x+f*1.2,hy-10.6,2,1.3,0,0,7);ctx.fill();
      if(o.eyes){const g=.6+.35*Math.sin(now*3);ctx.fillStyle=o.eyes;ctx.globalAlpha=g;for(const k of [-1,1]){ctx.beginPath();ctx.ellipse(x+f*1.2+k*5,hy-9.4,1.6,1,k*.3,0,7);ctx.fill();}ctx.globalAlpha=1;}}
    ctx.restore();},
  // ---- a leather falconer's cap: ear flaps, a strap, a fan of feathers at the side ----
  falconcap(x,hy,f,bk,o){ctx.save();ctx.strokeStyle=JH_OL;ctx.lineWidth=1.4;
    // the feathers first, fanned back
    for(const [a,l] of [[-.55,17],[-.2,20],[.15,16]]){ctx.save();ctx.translate(x-f*9,hy-9);ctx.rotate(-f*(a+.9)+Math.sin(now*2.4+a)*.04);
      ctx.fillStyle=o.feather;ctx.beginPath();ctx.ellipse(0,-l/2,2.6,l/2,0,0,7);jhFS();ctx.fillStyle=o.tip;ctx.beginPath();ctx.ellipse(0,-l+3,2,3,0,0,7);ctx.fill();
      ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-l+1);ctx.stroke();ctx.restore();}
    ctx.strokeStyle=JH_OL;ctx.lineWidth=1.4;
    // ear flaps
    if(!bk)for(const k of [-1,1]){ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x+k*11.2,hy-4);ctx.quadraticCurveTo(x+k*14.5,hy+3,x+k*11.5,hy+8);ctx.quadraticCurveTo(x+k*9,hy+6,x+k*9.2,hy-2);ctx.closePath();jhFS();}
    // the cap
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-13.4,hy-2);ctx.quadraticCurveTo(x-13,hy-15,x,hy-15.6);ctx.quadraticCurveTo(x+13,hy-15,x+13.4,hy-2);ctx.quadraticCurveTo(x,hy-6,x-13.4,hy-2);ctx.closePath();jhFS();
    ctx.strokeStyle=o.seam;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,hy-15.4);ctx.quadraticCurveTo(x+f*1.5,hy-10,x+f*1,hy-5);ctx.stroke();
    // the brow band with stitches, a buckle
    ctx.strokeStyle=JH_OL;ctx.lineWidth=1.3;ctx.fillStyle=o.band;ctx.beginPath();ctx.moveTo(x-13.6,hy-2);ctx.quadraticCurveTo(x,hy-6.4,x+13.6,hy-2);ctx.lineTo(x+13.2,hy+.6);ctx.quadraticCurveTo(x,hy-3.6,x-13.2,hy+.6);ctx.closePath();jhFS();
    ctx.fillStyle=o.metal;ctx.beginPath();ctx.roundRect(x-f*9-1.6,hy-2.8,3.2,3,.6);jhFS();
    if(o.wings)for(const k of [-1,1]){ctx.fillStyle=o.wings;ctx.beginPath();ctx.moveTo(x+k*10,hy-9);ctx.quadraticCurveTo(x+k*19,hy-15,x+k*21,hy-22);ctx.quadraticCurveTo(x+k*17,hy-17,x+k*15,hy-17);ctx.quadraticCurveTo(x+k*18,hy-12,x+k*11,hy-6);ctx.closePath();jhFS();}
    ctx.fillStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.ellipse(x-f*4,hy-11.5,4.5,1.5,-f*.3,0,7);ctx.fill();
    ctx.restore();}};
const JOB_HEADS={
  warden:['helm',{c:'#b8bec8',band:'#8a5a32',rivet:'#d8c8a0',nasal:1}],
  bulwark:['helm',{c:'#eef1f6',band:'#c8202a',rivet:'#e8c25a',plume:'#c8202a',crest:'#e8c25a'}],
  aegislord:['helm',{c:'#f2cf6a',c2:'rgba(160,100,20,.25)',band:'#22408a',rivet:'#fff2b0',plume:'#ffffff',crest:'#7fc8ff'}],
  ravager:['helm',{c:'#7a828e',band:'#7a1418',rivet:'#c8a050',horns:'#e8dcc0',nasal:1}],
  warbringer:['helm',{c:'#3a3f4a',band:'#8a1a20',rivet:'#f0c040',horns:'#2a2420',hornTip:'#f0c040',nasal:1}],
  runeguard:['runecirclet',{c:'#c4d4e6',gem:'#7fd3ff',glow:'#7fd3ff'}],
  runelord:['runecirclet',{c:'#e8f4ff',gem:'#bfefff',glow:'#9fe8ff',three:1}],
  ranger:['archercap',{c:'#3f7a46',band:'#7a5432',feather:'#d8463a'}],
  sharpshooter:['scope',{band:'#6a4428',metal:'#d8b060',glass:'#8ad0e0'}],
  deadeye:['scope',{band:'#16181c',metal:'#e8c25a',glass:'#ffe08a',glow:'#ffd040'}],
  wildstalker:['wolfhood',{c:'#8a7a66',c2:'#6a5a48',ear:'#e0b8a0'}],
  beastlord:['wolfhood',{c:'#4a3e34',c2:'#2e2620',ear:'#c89080',eyes:'#b8f070'}],
  falconer:['falconcap',{c:'#7a5432',band:'#5a3a22',seam:'#4a2e1a',metal:'#c8a868',feather:'#f4efe2',tip:'#6a4a2a'}],
  skywarden:['falconcap',{c:'#f4f1ea',band:'#e8c25a',seam:'#c8b898',metal:'#e8c25a',feather:'#ffffff',tip:'#5aa8e0',wings:'#ffe08a'}]};
// (v2.3.644, owner: "don't push any head gear") off unless window.JOBHEAD_ON is set, until the owner says to show them
function jobHead(cls,x,hy,f,bk){if(window.JOBHEAD_OFF||!window.JOBHEAD_ON||!cls)return;const H=JOB_HEADS[cls];if(!H||!JOB_HEAD[H[0]])return;
  try{JOB_HEAD[H[0]](x,hy,f,bk,H[1]);}catch(e){}}
