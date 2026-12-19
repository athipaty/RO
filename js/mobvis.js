// Small normal monsters drawn a little bigger so they read clearly next to the hero.
// LOOK only: stats, size class (s/m/l), hit area and the HP bar stay as they were.
// Only monsters out in the world are scaled; icons and pictures keep their usual size.
const MOB_VIS={orchardbee:1.60,applesprite:1.55,pebblet:1.35,shardling:1.45,marshleech:1.30,pinesprite:1.35,driftwisp:1.45,fluffwool:1.20,fieldvole:1.25,pebblecrab:1.25,rustmite:1.30,briarling:1.30,burrowmole:1.20,turnipsprite:1.20,reedfrog:1.20,cropweevil:1.20,thistlehog:1.20,relicrat:1.20,tidecrab:1.30,ashcrawler:1.25,screebeetle:1.15,inkcrawler:1.30,abysswisp:1.35,bumblewing:1.15,dewdrop:1.15,sheafling:1.15,vineviper:1.20,pearlclam:1.35,cidertoad:1.15,hollowowl:1.20,glowworm:1.10,amberbeetle:1.10,gravecrawler:1.25,sirenwisp:1.10,duskweaver:1.10,nightdryad:1.10,gallowsraven:1.10,barrowshade:1.15,coralsiren:1.10,starshard:1.10};
if(typeof drawMob==='function'){const _dmVis=drawMob;drawMob=function(m){
  const k=m&&m.d&&MOB_VIS[m.d.id];if(!k||typeof mobs==='undefined'||(mobs[m.idx]!==m&&mobs.indexOf(m)<0))return _dmVis.apply(this,arguments);
  ctx.save();ctx.translate(m.x,m.y);ctx.scale(k,k);ctx.translate(-m.x,-m.y);try{return _dmVis.apply(this,arguments);}finally{ctx.restore();}};}
