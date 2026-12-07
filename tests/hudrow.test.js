// (v2.3.108, user report) Thai 'อาชีพ' made the job bar sit lower than the level bar on phones
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('HudRow', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    await A.page.setViewport({ width: 390, height: 844, deviceScaleFactor: 3 });
    await A.ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut='done';P.lv=99;P.jlv=50;try{updateHud&&updateHud();}catch(e){} await sleep(800);
      document.getElementById('jlT').textContent='อาชีพ 50';document.getElementById('lvT').textContent='Lv 99';});
    const r=await A.ev(()=>{const a=document.querySelector('.exb').getBoundingClientRect(),b=document.querySelector('.jxb').getBoundingClientRect();return [a.top,b.top];});
    console.log('bars top',JSON.stringify(r));
    t.ok(Math.abs(r[0]-r[1])<1,'bars line up '+r);
  } finally { await A.close(); }
};
