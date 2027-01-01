// Six more companions, shapes, things to wear, petting, auto feed (v2.3.825, js/petmore.js, js/petlook.js)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Petmore', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(async () => { const o = { miss: [], same: [], draw: [] };
      for (const k in PETS) { if (!PL_MOVE[k] || !ITEMS[PL_FAV[k]] || !PLK_HEAD[k] || !PLK_GROW[k] || !PLK_REST_OF[k] || !MFN[k]._plk || !Object.values(ZONES).some(z => (z.mobs || []).some(e => e[0] === k))) o.miss.push(k);
        const a = petPicURL(k, 1), b = petPicURL(k, 5), c = petPicURL(k, 10), d = petPicURL(k, 1, 'straw'); if (new Set([a, b, c, d]).size < 4) o.same.push(k); }
      // a bond never makes a pet with two bonuses stronger than one with a single bonus
      o.bond = [1, 2, 3, 4, 5].every(n => { const b = bondB(PETS.starshard.b, n); return b.int + b.luk <= bondB(PETS.hopper.b, n).agi; });
      const main = ctx, c = document.createElement('canvas'); c.width = c.height = 300; ctx = c.getContext('2d'); let eyes = 0; const f0 = drawMobNew; drawMobNew = function (m) { eyes += m.orn && m.orn.shut ? 1 : 0; return f0.apply(this, arguments); };
      try { for (const k in PETS) for (const ac of [null, ...Object.keys(PET_ACC)]) for (const md of ['', 'sleepy']) for (const a of [-.8, 1, 2.4, 3.9]) { const w = petBody(k, 'x', 'x'); w.x = w.y = 150; w.lv = 10; w.ac = ac; w.md = md; w._nap = md ? 1 : 0; w.hd = w._m3h = w._mfA = a; drawPet(w); if (MF.shut) o.draw.push(k); } } catch (e) { o.draw.push(e.stack.slice(0, 200)); } finally { ctx = main; drawMobNew = f0; } o.eyes = eyes;
      P.pet = { k: 'hopper', name: '', happy: 56, out: true }; P.petAuto = false; P.petAcc = []; achPetSeen = false; achCheck(); P.gold = 20000; P.inv = P.inv.filter(e => e.id !== 'petsnack'); P.inv.push({ id: 'petsnack', n: 2 }); const n = () => (invFind('petsnack') || { n: 0 }).n; S = computeStats(); const st = JSON.stringify(computeStats());
      P.pet.happy = 55; o.off = petAutoTick(); P.petAuto = true; P.pet.happy = 56; o.wait = petAutoTick(); P.pet.happy = 55; petAutoTick(); o.fed = [P.pet.happy, n()]; P.pet.happy = 50; petAutoTick(); P.pet.happy = 50; petAutoTick(); o.empty = [P.pet.happy, n()];
      openPanel('pet'); o.whole = ['petfeed', 'petauto', 'petout', 'petarm'].every(a => panel.querySelectorAll(`button[data-act="${a}"]`).length === 1) && panel.querySelectorAll('.psfree').length === 1 && !/data-act/.test(panel.textContent); o.n = panel.querySelectorAll('.pwi').length; const tap = async id => { panel.querySelector(`[data-act="petwear"][data-arg="${id}"]`).click(); await new Promise(r => setTimeout(r, 750)); };
      await tap('bow'); o.ask = [P.gold, P.pet.ac]; await tap('bow'); o.buy = [P.gold, P.pet.ac]; o.pres = petPresence().ac; o.read = [petRead({ k: 'hopper', ac: 'bow', tr: 'pat', ts: 2 }), petRead({ k: 'hopper', ac: 'constructor' })].map(x => x.ac + '/' + x.tr);
      await tap('bow'); o.offAc = [P.gold, P.pet.ac]; o.poor = panel.querySelector('[data-arg="crown"]').disabled; await tap('bow'); o.stat = JSON.stringify(computeStats()) === st; const sv = snapshot().p; o.save = [sv.petAuto, sv.petAcc.join(), sv.pet.ac].join();
      panel.querySelector('[data-arg="pat"]'); o.pat = !!panel.querySelector('[data-act="pettrick"][data-arg="pat"]'); closePanel(); return o; });
    t.ok(!r.miss.length, 'every kind has its move, treat, shapes, sleep and a home ' + r.miss); t.ok(!r.same.length, 'Lv 1, 5, 10 and a hat all look different ' + r.same);
    t.ok(r.bond, 'two bonuses are no stronger than one'); t.ok(!r.draw.length && r.eyes > 0, 'all draw in every dress, awake and asleep ' + r.draw.slice(0, 2));
    t.ok(!r.off && !r.wait && r.fed.join() === '80,1' && r.empty.join() === '50,0', 'auto feed: only when on, at 55, one snack at a time ' + r.fed + ' ' + r.empty);
    t.ok(r.whole, 'every button of the window is there once');
    t.ok(r.n === 8 && r.ask.join() === '20000,' && r.buy.join() === '18500,bow', 'a second tap buys ' + r.ask + ' ' + r.buy); t.ok(r.offAc.join() === '18500,' && r.poor, 'taking off is free; no gold, no crown');
    t.ok(r.pres === 'bow' && r.read.join() === 'bow/pat,undefined/null', 'others see it ' + r.read); t.ok(r.stat, 'clothes change no number'); t.ok(r.save === 'true,bow,bow' && r.pat, 'saved ' + r.save);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.slice(0, 2));
  } finally { await g.close(); }
};
