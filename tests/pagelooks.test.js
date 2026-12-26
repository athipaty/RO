// (v2.3.708, owner request) every window as easy to read as the quest cards: pictures, goals, rewards; no numbers changed
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Looker', newRoom(), { server: 'http://127.0.0.1:9', mobile: true });
  try {
    await g.page.setViewport({ width: 360, height: 740, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const r = await g.ev(async () => {
      const w = ms => new Promise(r => setTimeout(r, ms)), out = {}; if (!P) { document.getElementById('nameIn').value = 'Looker'; document.getElementById('newBtn').click(); await w(2500); }
      hurtPlayer = () => {}; P.tut = 'done'; P.cls = 'ranger'; P.lv = 60; P.jl = 20; P.gold = 5000; P.pet = null; P.quest = null; for (const a of ACH) achData().got[a[0]] = 1; enterZone('town');
      const open = async k => { closePanel(); openPanel(k); await w(250); }, q = s => [...panel.querySelectorAll(s)], fits = l => l.every(c => c.scrollWidth <= c.clientWidth + 1);
      await open('today'); out.today = WK_GOALS.every(x => { const rw = wkReward(x), row = q('.row').find(e => e.textContent.includes(fmt(rw.exp))); return row && row.querySelector('.qcrew img') && row.textContent.includes(fmt(rw.gold)); }) && !!panel.querySelector('.tdic img');
      const b = bState(); b.d[0].k = 'kill'; b.d[0].have = b.d[0].n; const want = bReward(b.d[0]);
      await open('job'); const offers = contractOffers(), take = q('[data-act="qtake"]'); out.contracts = take.length === offers.length && take.every((e, i) => { const c = e.closest('.qcard'), o = offers.find(o => o.mob === e.dataset.arg); return c && c.querySelector('.qcpic img') && c.textContent.includes(fmt(o.gold)) && c.textContent.includes(fmt(o.jexp)); });
      out.bounty = q('.bty').length === 4 && q('.bty .qcpic').length === 4 && fits(q('.bty')); const g0 = P.gold; panel.querySelector('[data-act="bclaim"][data-arg="0"]').click(); out.paid = P.gold - g0 === want.gold && b.pts === want.pts;
      take[0].isConnected || await open('job'); panel.querySelector('[data-act="qtake"]').click(); await w(80); out.took = !!P.quest && !!panel.querySelector('[data-act="qdrop"]') && !!panel.querySelector('[data-act="qdrop"]').closest('.qcard');
      const s = palState(), pr = s.d.map(palReward); s.d.forEach(x => { if (x.k !== 'bring') x.have = x.n; }); await open('palace'); const pc = q('.palcard'); out.palace = pc.length === s.d.length && pc.every((c, i) => c.querySelector('.qcpic') && c.textContent.includes(fmt(pr[i].gold)) && c.querySelector('[data-act="palclaim"]').dataset.arg === '' + i) && fits(pc);
      const k = s.d.findIndex(x => x.k !== 'bring'), g1 = P.gold; panel.querySelector(`[data-act="palclaim"][data-arg="${k}"]`).click(); out.palpaid = P.gold - g1 === pr[k].gold;
      P.ach = {}; await open('ach'); out.ach = q('.ach').length === ACH.length && q('.ach .qcpic').length === ACH.length && ACH.every(a => ACH_TH[a[0]]) && fits(q('.ach'));
      await open('pet'); out.pet = q('.tmgc img.plpet').length === Object.keys(PETS).length;
      P.album = {}; await open('album'); await w(900); out.album = !q('.albq').length && q('.albsil').length > 30 && q('.albsil').slice(0, 6).every(i => i.naturalWidth > 1);
      await open('equip'); out.equip = q('.eqslot .plslot svg').length >= 5;
      await open('worldmap'); out.map = q('.wnode .plth').length > 30 && !q('.wsw').length; closePanel(); return out; });
    for (const [k, m] of Object.entries({ today: 'Today shows its rewards as pictures', contracts: 'hunting contracts are cards with the same rewards', bounty: 'bounties are cards and fit a narrow phone', paid: 'a bounty pays the same', took: 'a contract can be taken and dropped', palace: 'decrees are cards, each with its own button', palpaid: 'a decree pays the same', ach: 'every achievement has a picture and Thai words', pet: 'the pet guide shows the monsters', album: 'the album shows silhouettes', equip: 'empty slots show what goes there', map: 'the map list shows each place' })) t.ok(r[k], m + (r[k] ? '' : ' ' + JSON.stringify(r)));
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
