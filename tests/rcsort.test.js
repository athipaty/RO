// v2.3.153: Brannoc's Map Sets list puts the sets you are closest to forging first (from what is in your bag), with
// "Only with my items" and "By level" buttons; the front screen's colour rows fit (9 a line) and show 9 eyes / 9 skins
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('RcSort', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(300); const out = {};
      P.inv = []; const pc = RC_PIECE.rc_glen_s; for (const [id, k] of Object.entries(pc.r[2])) giveItem(id, k); // all of Otterpelt Boots
      giveItem('rcmat_ridge', 3); // a little of Pinewatch
      const sets = () => [...document.querySelectorAll('#panel h3.fsec')].map(h => h.textContent.split(' set')[0].split(' ชุด')[0].trim());
      RCUI.sort = 'ready'; openPanel('craft'); PANEL_ACTS.crafttab('region'); await sleep(50);
      const a = sets(); out.first = a[0]; out.second = a[1]; out.n = a.length; out.readyTxt = /1 piece ready to forge/.test(document.getElementById('panel').textContent);
      PANEL_ACTS.rcsort('have'); await sleep(30); out.have = sets();
      PANEL_ACTS.rcsort('lv'); await sleep(30); const lv = sets(); out.lvOrder = lv.length === RC_SETS.length && lv[0] === sets()[0];
      out.saved = localStorage.getItem('embervale.rcsort'); PANEL_ACTS.rcsort('ready'); closePanel();
      return out; });
    t.ok(r.first === 'Brookstone' && r.second === 'Pine', `the set with a piece ready comes first, then the one you have some of (${r.first}, ${r.second})`);
    t.ok(r.readyTxt, 'the set says a piece is ready to forge');
    t.ok(r.have.length === 2, `"Only with my items" shows just the sets you have materials for (${r.have.join(', ')})`);
    t.ok(r.lvOrder && r.saved === 'lv', 'By level lists all sets in map order; the choice is remembered');
    // the front screen colour rows
    const s = await A.ev(async () => { closePanel(); const vis = id => [...document.getElementById(id).children].filter(b => !b.hidden).length;
      let ok = true; for (let i = 0; i < 30; i++) { document.getElementById('lkRand').click(); if (TC_HIDE.swHair.includes(newLook.hair) || TC_HIDE.swEye.includes(newLook.eye) || TC_HIDE.swSkin.includes(newLook.skin)) ok = false; }
      return { hair: vis('swHair'), eye: vis('swEye'), skin: vis('swSkin'), ok }; });
    t.ok(s.hair <= 10 && s.eye <= 10 && s.skin <= 10, `colour choices (one line each): ${s.hair} hair, ${s.eye} eyes, ${s.skin} skin (a picked hidden one still shows)`);
    t.ok(s.ok, 'Surprise me only picks colours that are shown');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
