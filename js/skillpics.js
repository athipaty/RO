"use strict";
/* ================= skill pictures, redrawn (v2.3.668, owner request: "improve the skill icons of every job") =================
   Most skills only showed a letter or a sign (T, F, a pair of swords) on a round badge. Here every skill gets its own
   small picture of what it does, drawn by hand in code: one bold object, dark outline, light from the top left, and a glow
   in the skill's colour. Drawn at 128 px (they were 64). A skill without a picture here keeps its old one. Looks only. */
const SKART={};   // skill id -> how to draw it, in a 64 x 64 box with the middle at 32,32
const SKART_INK='#160e14';
const skart=(()=>{let g=null;const TAU=Math.PI*2;
  const K={
    use(c){g=c;},
    // run f moved to x,y, turned by r degrees and scaled
    at(x,y,r,s,f){g.save();g.translate(x,y);if(r)g.rotate(r*Math.PI/180);if(s&&s!==1)g.scale(s,s);f();g.restore();},
    glow(x,y,r,c,a){g.save();g.globalAlpha=a??.8;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,c+'00');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.restore();},
    // a solid shape from an SVG path: light to dark from the top left, dark outline, a light edge inside
    s(d,a,b,o){o=o||{};const p=new Path2D(d),R=o.r||20,q=g.createLinearGradient(-R*.6,-R,R*.6,R);q.addColorStop(0,a);q.addColorStop(1,b||a);
      g.lineJoin='round';g.lineCap='round';
      if(o.line!==0){g.strokeStyle=o.ink||SKART_INK;g.lineWidth=o.line||4;g.stroke(p);}
      g.fillStyle=q;g.fill(p);
      if(o.rim!==0){g.save();g.clip(p);g.translate(1,1.1);g.strokeStyle='rgba(255,255,255,'+(o.rim||.5)+')';g.lineWidth=1.6;g.stroke(p);g.restore();}},
    // a plain line, with a dark edge when e is given
    l(d,c,w,e){const p=new Path2D(d);g.lineCap='round';g.lineJoin='round';if(e){g.strokeStyle=SKART_INK;g.lineWidth=w+(e===1?3:e);g.stroke(p);}g.strokeStyle=c;g.lineWidth=w;g.stroke(p);},
    dot(x,y,r,c,e){g.beginPath();g.arc(x,y,r,0,TAU);if(e){g.strokeStyle=SKART_INK;g.lineWidth=2.6;g.stroke();}g.fillStyle=c;g.fill();},
    a(v,f){g.save();g.globalAlpha=v;f();g.restore();},
    // a tapering swing of light round x,y from angle a0 to a1 (degrees)
    swing(x,y,r,a0,a1,w,c,c2){const n=26,o=[],i=[];for(let k=0;k<=n;k++){const t=k/n,a=(a0+(a1-a0)*t)*Math.PI/180,h=w*Math.sin(Math.PI*Math.pow(t,.62));o.push([x+Math.cos(a)*r,y+Math.sin(a)*r]);i.push([x+Math.cos(a)*(r-h),y+Math.sin(a)*(r-h)]);}
      g.save();g.shadowColor=c;g.shadowBlur=8;g.beginPath();o.concat(i.reverse()).forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();const q=g.createRadialGradient(x,y,Math.max(0,r-w),x,y,r);q.addColorStop(0,c);q.addColorStop(1,c2||'#ffffff');g.fillStyle=q;g.fill();g.restore();},
    spark(x,y,r,c){g.save();g.shadowColor=c||'#fff';g.shadowBlur=5;g.fillStyle=c||'#fff';g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,q=k%2?r*.24:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}g.closePath();g.fill();g.restore();},
    burst(x,y,r0,r1,n,c,c2){let d='';for(let k=0;k<n*2;k++){const a=k*Math.PI/n-.3,q=k%2?r0:r1*(k%4?1:.8);d+=(k?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1);}K.s(d+'Z',c2||'#fff',c,{line:2.6,rim:0});},
    ring(x,y,rx,ry,c,w,a0,a1){g.save();g.shadowColor=c;g.shadowBlur=6;g.strokeStyle=c;g.lineWidth=w||2;g.lineCap='round';g.beginPath();g.ellipse(x,y,rx,ry,0,(a0||0)*Math.PI/180,(a1??360)*Math.PI/180);g.stroke();g.restore();},
    // ---- things (each about 40 tall, middle at 0,0, pointing up) ----
    sword(a,b,h){K.s('M-3.4 8L-3.4 -16L0 -22L3.4 -16L3.4 8Z',a||'#f6fbff',b||'#8fa3bd');K.l('M0 -17L0 6','rgba(40,60,90,.35)',1.2);K.s('M-1.8 11h3.6v8h-3.6Z','#8a5a34','#4a2c18');K.s('M-9 7.5h18v3.8h-18Z',h||'#ffe08a','#b87a24');K.s('M-2.6 19a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z',h||'#ffe08a','#b87a24',{line:3});},
    dagger(a,b,h){K.s('M-3.6 4L-3.8 -10Q-3 -17 1 -20Q4 -12 3.8 4Z',a||'#f6fbff',b||'#8596b4');K.l('M.4 -15L.2 2','rgba(40,60,90,.35)',1.1);K.s('M-1.9 7h3.8v9h-3.8Z','#5a4470','#2c1f3c');K.s('M-7 3.6Q0 7 7 3.6L7 6.6Q0 10 -7 6.6Z',h||'#d9c2ff','#7a5ab0');},
    axe(a,b){K.s('M-2 -18h4v40h-4Z','#b07a48','#5a3820');K.s('M2 -17Q12 -21 17 -14Q19 -5 14 3Q9 -3 2 -3Z',a||'#f2f6fb',b||'#7e8ea6');K.l('M15.8 -13Q17 -5 13.4 .6','#ffffff',1.6);K.s('M-2 -14L-8 -12L-8 -6L-2 -5Z',a||'#f2f6fb',b||'#7e8ea6');},
    hammer(a,b){K.s('M-2.2 -8h4.4v30h-4.4Z','#b07a48','#5a3820');K.s('M-13 -20h26q2 0 2 2v11q0 2 -2 2h-26q-2 0 -2 -2v-11q0 -2 2 -2Z',a||'#e6ebf3',b||'#74839c');K.l('M-9 -20v15M9 -20v15','rgba(20,14,20,.45)',1.6);},
    mace(a,b){K.s('M-2 -6h4v28h-4Z','#b07a48','#5a3820');K.s('M0 -23L4 -19L10 -19L10 -13L14 -9L10 -5L4 -3L-4 -3L-10 -5L-14 -9L-10 -13L-10 -19L-4 -19Z',a||'#ffe9a8',b||'#b8842c');K.dot(0,-11,3.6,'#fffbe6',1);},
    arrow(c,f){K.l('M0 18L0 -14','#f1dcae',2.6,1);K.s('M0 -23L6 -11L0 -14L-6 -11Z',c||'#f6fbff','#8ea2bc',{line:3.4});K.s('M0 9L5 13L5 21L0 17L-5 21L-5 13Z',f||'#ff6a5a','#a02a30',{line:3.2});},
    bow(){K.l('M8 -21Q-14 0 8 21','#c98a4a',4.4,1);K.l('M6 -19Q-9 0 6 19','#f0c080',1.2);K.l('M8 -21L8 21','#fff7e0',1.2);},
    shield(a,b,c){K.s('M0 -20Q9 -15 17 -16Q18 8 0 21Q-18 8 -17 -16Q-9 -15 0 -20Z',c||'#f4e2b0','#8a6430');K.s('M0 -15Q7 -11 12.6 -11.6Q12 6 0 15.6Q-12 6 -12.6 -11.6Q-7 -11 0 -15Z',a||'#7fa6e0',b||'#2c4a86',{line:2});},
    flame(a,b,c){K.s('M1 -23Q4 -14 11 -8Q17 0 13 10Q9 19 0 19Q-10 19 -13 9Q-15 0 -8 -7Q-7 -2 -4 -2Q-6 -13 1 -23Z',a||'#ffb03a',b||'#d8341c');K.s('M1 -7Q8 1 7 9Q5 16 0 16Q-6 16 -7 9Q-6 3 -3 1Q-1 4 0 3Q-1 -2 1 -7Z',c||'#fff6b8','#ffc23c',{line:0,rim:0});},
    drop(a,b){K.s('M0 -14Q10 -1 10 6Q9 14 0 14Q-9 14 -10 6Q-10 -1 0 -14Z',a,b);K.l('M-5 5Q-5 9 -1 10','rgba(255,255,255,.75)',1.8);},
    skull(a,b,e){K.s('M0 -17Q15 -17 15 -3Q15 4 9 7L9 14L-9 14L-9 7Q-15 4 -15 -3Q-15 -17 0 -17Z',a||'#fff8e6',b||'#b8a88e');K.dot(-6,-2,4.2,e||'#2a1424');K.dot(6,-2,4.2,e||'#2a1424');K.s('M0 3L2.4 7L-2.4 7Z','#2a1424','#2a1424',{line:0,rim:0});K.l('M-4 10v4M0 10v4M4 10v4','#2a1424',1.4);},
    bolt(a,b){K.s('M4 -23L-11 3L-2 3L-6 23L12 -5L3 -5L9 -23Z',a||'#fffce0',b||'#ffc42e');},
    cross(a,b){K.s('M-4.6 -16h9.2v11.4h11.4v9.2h-11.4v11.4h-9.2v-11.4h-11.4v-9.2h11.4Z',a||'#ffffff',b||'#ffd766');},
    heart(a,b){K.s('M0 17Q-19 4 -17 -6Q-14 -16 -5 -13Q-1 -11 0 -7Q1 -11 5 -13Q14 -16 17 -6Q19 4 0 17Z',a,b);K.l('M-12 -5Q-11 -9 -7 -9','rgba(255,255,255,.85)',2.4);},
    fist(a,b){K.s('M-12 -4Q-12 -13 -7 -13Q-5 -16 -1 -14Q2 -17 6 -14Q11 -15 12 -10L13 2Q13 11 6 13L6 19L-8 19L-8 12Q-14 8 -12 -4Z',a||'#ffdcb8',b||'#d08a58');K.l('M-6 -12v9M0 -13v10M6 -13v10','rgba(70,30,20,.6)',1.6);K.l('M-11 2Q-2 -2 3 2Q3 7 -4 7','rgba(70,30,20,.6)',1.8);},
    boot(a,b){K.s('M-8 -17L4 -17L4 2Q14 4 16 10L16 15L-9 15Z',a||'#c98a52',b||'#6a3f22');K.s('M-10 -19h16v6h-16Z','#ffe3b0','#b98a4a',{line:3});K.l('M-9 12h24','rgba(30,16,10,.6)',1.8);},
    wing(a,b){K.s('M-14 12Q-13 -8 14 -16Q12 -9 7 -6Q12 -6 11 -4Q8 1 3 2Q7 3 5 5Q0 9 -5 9Q-9 13 -14 12Z',a||'#ffffff',b||'#b9c8e8');K.l('M-9 7Q-2 -3 7 -8M-7 9Q0 3 5 0','rgba(60,80,130,.4)',1.3);},
    coin(a,b){K.s('M-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0Z',a||'#fff0a0',b||'#d18a1a');K.ring(0,0,9.6,9.6,'#a86a10',1.6);},
    eye(c,c2){K.s('M-23 0Q0 -21 23 0Q0 21 -23 0Z','#fffaf0','#cfc4b0');K.s('M-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z',c,c2,{line:2.4});K.dot(0,0,4,'#1a0e14');K.dot(-3,-3.4,2.2,'#fff');},
    star(r,a,b){let d='';for(let k=0;k<10;k++){const t=k*Math.PI/5-Math.PI/2,q=k%2?r*.46:r;d+=(k?'L':'M')+(Math.cos(t)*q).toFixed(1)+' '+(Math.sin(t)*q).toFixed(1);}K.s(d+'Z',a||'#fffbd0',b||'#ffb52e');},
    rock(a,b){K.s('M-10 10L-12 -3L-5 -16L5 -14L11 -2L10 10Z',a||'#d8c8ae',b||'#6e5a46');K.l('M-5 -16L-2 -4L-12 -3M-2 -4L4 10M-2 -4L5 -14','rgba(50,32,24,.45)',1.4);},
    puff(x,y,r,a,b){K.at(x,y,0,r/10,()=>K.s('M-13 6Q-18 -1 -11 -5Q-10 -13 -2 -11Q5 -16 9 -8Q17 -7 15 1Q16 8 8 8L-8 8Q-11 9 -13 6Z',a,b,{line:3}));},
    gem(a,b){K.s('M0 -16L9 -6L0 16L-9 -6Z',a,b);K.l('M-8 -6L8 -6M0 -15L-3 -6L0 13','rgba(255,255,255,.5)',1.2);},
    falcon(a,b){K.s('M0 -8Q-8 -19 -25 -17Q-22 -9 -17 -6Q-20 -5 -19 -3Q-14 2 -8 2Q-6 8 -5 14L0 20L5 14Q6 8 8 2Q14 2 19 -3Q20 -5 17 -6Q22 -9 25 -17Q8 -19 0 -8Z',a||'#e8b878',b||'#7a4622');K.s('M-4 -7Q-5 -15 0 -16Q5 -15 4 -7Q2 -2 0 -1Q-2 -2 -4 -7Z','#fff6e6','#dcc09a',{line:2.6});K.s('M-1.6 -9L1.6 -9L0 -4.6Z','#ffb52e','#d87a10',{line:1.6,rim:0});K.dot(-2,-11.4,1,'#1a0e14');K.dot(2,-11.4,1,'#1a0e14');},
    claws(c,n){for(let i=0;i<(n||3);i++)K.at((i-((n||3)-1)/2)*11,0,14,1,()=>K.s('M0 -21Q6 0 -1 21Q-4 0 0 -21Z',c?c[0]:'#fff',c?c[1]:'#ff5a4a',{line:3}));},
    lance(a,b){K.s('M0 -28L6 -8L2.6 -5L2.6 24L-2.6 24L-2.6 -5L-6 -8Z',a,b);K.l('M0 -22V-8','rgba(255,255,255,.7)',1.4);},
    scythe(a,b){K.l('M-9 23L7 -17','#8a5a78',4,1);K.s('M9 -20Q-10 -25 -21 -5Q-8 -14 7 -11Z',a||'#f6f0ff',b||'#8a7ab0');},
    crown(a,b){K.s('M-17 11L-19 -9L-9 0L0 -15L9 0L19 -9L17 11Z',a||'#fff0a0',b||'#d18a1a');K.dot(0,5,2.8,'#ff4a5a',1);K.dot(-10,6,2,'#5ac8ff',1);K.dot(10,6,2,'#5ac8ff',1);},
    castle(a,b){K.s('M-18 19L-18 -13L-12 -13L-12 -8L-7 -8L-7 -17L-2.5 -17L-2.5 -13L2.5 -13L2.5 -17L7 -17L7 -8L12 -8L12 -13L18 -13L18 19Z',a||'#eef2f8',b||'#7484a0');K.s('M-5 19L-5 8Q-5 2 0 2Q5 2 5 8L5 19Z','#6a4630','#2e1a12',{line:2.4,rim:0});K.l('M-14 0h4M10 0h4M-14 9h4M10 9h4','rgba(40,50,80,.45)',1.6);},
    clock(a){K.s('M-17 0a17 17 0 1 0 34 0a17 17 0 1 0 -34 0Z','#ffe9b0','#b07a2a');K.dot(0,0,12.6,a||'#fffdf4');for(let i=0;i<12;i++)K.at(0,0,i*30,1,()=>K.l('M0 -11v1.6','#5a3a20',1.4));K.l('M0 0V-8M0 0L6 3.4','#3a1e2a',2.4);K.dot(0,0,1.9,'#c83a3a');},
    glass(a,b){K.l('M-11 -19h22M-11 19h22','#ffe08a',4,1);K.s('M-9 -17h18Q9 -7 2 0Q9 7 9 17h-18Q-9 7 -2 0Q-9 -7 -9 -17Z','#eefaff','#9ccbe8',{line:3});K.s('M-6 -9h12Q4 -4 0 -1Q-4 -4 -6 -9Z',a||'#ffd060',b||'#d88a20',{line:0,rim:0});K.s('M-7 15Q0 4 7 15Z',a||'#ffd060',b||'#d88a20',{line:0,rim:0});},
    flask(a,b){K.s('M-4 -18h8v11Q14 2 13 11Q12 18 0 18Q-12 18 -13 11Q-14 2 -4 -7Z','#f4fff8','#a8c8c0');K.s('M-10.6 6Q-4 3 0 6T10.6 6Q12 16 0 16Q-12 16 -10.6 6Z',a||'#c8ff6a',b||'#3a9a2a',{line:0,rim:0});K.s('M-6 -21h12v5h-12Z','#c98a52','#6a3f22',{line:3});K.dot(-3,10,2,'rgba(255,255,255,.7)');K.dot(4,8,1.4,'rgba(255,255,255,.7)');},
    rune(m,c){K.s('M-13 -15Q0 -23 13 -15L15 14Q0 22 -15 14Z','#cfd6e6','#59627c');K.g.save();K.g.shadowColor=c;K.g.shadowBlur=7;K.l(m,c,3.4);K.l(m,'#ffffff',1.2);K.g.restore();},
    moon(a,b){K.s('M7 -19Q-15 -15 -15 2Q-14 19 5 19Q12 19 17 13Q0 14 -2 0Q-2 -12 7 -19Z',a||'#fff6d8',b||'#c8b0f0');},
    sun(r,a,b,n){n=n||10;for(let i=0;i<n;i++)K.at(0,0,i*360/n,1,()=>K.s(`M-${(r*.26).toFixed(1)} -${(r*1.15).toFixed(1)}L0 -${(r*1.75).toFixed(1)}L${(r*.26).toFixed(1)} -${(r*1.15).toFixed(1)}Z`,'#fff2a8',b||'#ff9a2a',{line:2.4,rim:0}));K.s(`M-${r} 0a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 -${2*r} 0Z`,a||'#fffbd8',b||'#ffab2e');},
    target(){K.dot(0,0,18,'#fff6e8',1);K.dot(0,0,13.4,'#e8483e');K.dot(0,0,8.8,'#fff6e8');K.dot(0,0,4.4,'#e8483e');},
    paw(a,b){K.s('M0 -1Q10 0 12 9Q12 17 4 15Q0 13 -4 15Q-12 17 -12 9Q-10 0 0 -1Z',a,b);for(const [x,y,r] of [[-13,-3,-24],[-5,-11,-8],[5,-11,8],[13,-3,24]])K.at(x,y,r,1,()=>K.s('M0 -6.4Q4 -5 4 0Q3 5.4 0 5.4Q-3 5.4 -4 0Q-4 -5 0 -6.4Z',a,b));},
    hood(a,b,e){K.s('M-16 22Q-18 -4 -9 -14Q0 -25 9 -14Q18 -4 16 22Z',a||'#6a5a8c',b||'#231838');K.s('M-9 -3Q0 -15 9 -3Q8 8 0 9Q-8 8 -9 -3Z','#1a1028','#0c0716',{line:0,rim:0});for(const x of [-4,4])K.s(`M${x-3} -2.6L${x+3} ${x<0?-1:-4}L${x+(x<0?2:-2)} 1.4Z`,e||'#ff5a7a',e||'#ff5a7a',{line:0,rim:0});},
    vortex(c,c2){for(let j=0;j<3;j++)K.at(0,0,j*120,1,()=>{let d='M0 0';for(let a=0;a<4.4;a+=.25)d+=`L${(Math.cos(a)*a*5.6).toFixed(1)} ${(Math.sin(a)*a*5.6).toFixed(1)}`;K.l(d,j%2?c2:c,3.4);});},
    speed(l,c){for(const [x,y,n] of l)K.l(`M${x} ${y}h${n}`,c||'rgba(255,255,255,.75)',2);},
    get g(){return g;}
  };return K;})();
// the badge behind the picture: a deep colour, brighter behind the object, no rays
function skartBack(g,col){g.save();g.beginPath();g.arc(32,32,29.2,0,7);g.clip();
  const q=g.createRadialGradient(27,23,2,32,34,34);q.addColorStop(0,shade(col,-.12));q.addColorStop(.5,shade(col,-.5));q.addColorStop(1,shade(col,-.84));g.fillStyle=q;g.fillRect(0,0,64,64);
  const f=g.createLinearGradient(0,40,0,64);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=f;g.fillRect(0,0,64,64);g.restore();}
function skartDraw(g,id){const sk=SKILLS[id],col=sk.col||'#c8c2b4';skartBack(g,col);
  g.save();g.beginPath();g.arc(32,32,28,0,7);g.clip();skart.use(g);SKART[id](skart,col);g.restore();
  g.save();g.scale(2,2);skFrame(g,id,col);g.restore();}
{const _url=skillIconURL;skillIconURL=function(id){if(SKILL_ICON_URL[id])return SKILL_ICON_URL[id];if(!SKART[id]||!SKILLS[id])return _url.apply(this,arguments);
  try{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d',{willReadFrequently:true});g.scale(2,2);skartDraw(g,id);return SKILL_ICON_URL[id]=c.toDataURL();}
  catch(e){return _url.apply(this,arguments);}};}
