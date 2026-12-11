// v2.3.287 (user request): while the first-steps tips run, a gold circle and a pointing hand sit on the thing to tap:
// the ground, the Stats button and ✨ Recommended, Elder Hollis and his Accept button, the Meadow gate, a monster, loot.
const { player, newRoom, wait } = require('./helpers');
const SHOT = process.env.TP_SHOTS;
module.exports = async t => {
  const g = await player('Pointy', newRoom(), { server: 'http://127.0.0.1:9' });
  const shot = async n => { if (SHOT) await g.page.screenshot({ path: `${SHOT}/tp_${n}.png` }); };
  const at = () => g.ev(() => { const h = document.getElementById('tpHand'), r = document.getElementById('tpRing');
    if (!h || h.hidden) return null; const hr = h.getBoundingClientRect(), rr = r.hidden ? null : r.getBoundingClientRect();
    return { hx: hr.left + hr.width / 2, hy: hr.top + hr.height / 2, ring: rr && { x: rr.left + rr.width / 2, y: rr.top + rr.height / 2, w: rr.width } }; });
  const near = (p, e) => g.ev((p, sel) => { const el = document.querySelector(sel); if (!el || !p || !p.ring) return false; const r = el.getBoundingClientRect();
    return Math.hypot(p.ring.x - (r.left + r.width / 2), p.ring.y - (r.top + r.height / 2)) < 6; }, p, e);
  try {
    await wait(1500); const out = {};
    out.walk = await at(); await shot('1walk');
    await g.ev(() => { P.x += 140; }); await wait(600);
    const statsSel = await g.ev(() => document.querySelector('.qk[data-open="status"]') && document.querySelector('.qk[data-open="status"]').getClientRects().length ? '.qk[data-open="status"]' : '#menu .dk[data-open="status"]');
    out.statsBtn = await near(await at(), statsSel); await shot('2stats');
    await g.ev(() => openPanel('status')); await wait(500);
    out.reco = await near(await at(), '#panel [data-act="statauto"]'); await shot('3reco');
    await g.ev(() => { P.statPts = 0; refreshPanel(); }); await wait(600);
    out.closeX = await near(await at(), '#panel .x'); await shot('4close');
    await g.ev(() => closePanel()); await wait(500);
    out.hollis = await at(); await shot('5hollis');
    await g.ev(() => { const n = Z.npcs.find(n => n.name === 'Elder Hollis'); P.x = n.x + 40; P.y = n.y + 40; openNpc(n); }); await wait(500);
    out.talkBtn = await g.ev(() => !!document.querySelector('#panel .tq.offer, #panel [data-act="tnext"], #panel [data-act="qaccept"]'));
    out.talkHand = !!(await at()); await shot('6talk');
    await g.ev(() => { closePanel(); const id = Object.keys(QUESTS).find(k => QUESTS[k].from === 'hollis'); QS().active[id] = { k: {} }; }); await wait(600);
    out.gate = await at(); await shot('7gate');
    await g.ev(() => enterZone('meadow')); await wait(1500); await g.ev(() => { const z = document.getElementById('zoneCard'); if (z) z.classList.remove('show'); }); await wait(300);
    out.mob = await at(); await shot('8mob');
    await g.ev(() => { const m = mobs.find(x => !x.dead); questKill(m.d.id); loot.push({ uid: 99998, id: 'red', n: 1, x: P.x + 60, y: P.y + 30, t0: now - 1, exp: now + 60 }); }); await wait(600);
    out.loot = await at(); await shot('9loot');
    await g.ev(() => { P.tut = 'done'; }); await wait(400); out.gone = !(await at());
    t.ok(out.walk && out.walk.ring, 'step 1: a circle on the ground next to you, and the hand');
    t.ok(out.statsBtn, 'step 2: the circle is on the Stats button');
    t.ok(out.reco, 'with Stats open it moves to ✨ Recommended');
    t.ok(out.closeX, 'points spent: it points at the window\'s ✕');
    t.ok(out.hollis, 'step 3: it points at Elder Hollis (or the edge of the screen toward him)');
    t.ok(out.talkBtn && out.talkHand, 'in the talk window it points at his quest');
    t.ok(out.gate && out.mob && out.loot, 'then the Meadow gate, a monster and the loot');
    t.ok(out.gone, 'it goes away when the tips end');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
