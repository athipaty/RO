// v2.3.471 taming on a phone: a ♥ button over the target, no accidental kills, the bag closes, a Pet button in the menu
const fs = require('fs'), JS = require('path').join(__dirname, '..', 'js') + '/';
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Tamey', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      P.pet = null; P.inv = P.inv || []; giveItem('tamecharm', 3);
      const m = mobs.find(m => !m.dead && PETS[m.d.id] && !m.d.boss && !m.d.mini) || null; if (!m) return { none: true };
      P.x = m.x - 60; P.y = m.y; m.hp = Math.ceil(m.d.hp * .3); P.target = m; m._tmHold = 0;
      const hp0 = m.hp; m._tmHold = 0; basicAttack(m); const held = m.hp === hp0;
      tmTick(); const b = document.getElementById('tameBtn'), br = b.getBoundingClientRect();
      const shown = !b.hidden && /%/.test(b.textContent) && b.classList.contains('good');
      const inView = br.left >= 0 && br.right <= innerWidth && br.top >= 0 && br.bottom <= innerHeight;
      openPanel('items');
      let closed = false; const cp = closePanel; closePanel = function () { closed = true; return cp.apply(this, arguments); };
      const rnd = Math.random; Math.random = () => 0; useItem('tamecharm'); Math.random = rnd; closePanel = cp;
      const tamed = !!(P.pet && P.pet.k === m.d.id);
      // far away: walk first, charm kept
      P.pet = null; const m2 = mobs.find(x => x !== m && !x.dead && PETS[x.d.id] && !x.d.boss && !x.d.mini);
      let walk = null; if (m2) { P.x = m2.x - 400; P.y = m2.y; P.target = m2; tmUse(); walk = TMH.walk === m2; }
      return { held, shown, inView, closed, tamed, walk, src: tmTh.toString().includes('th') };
    });
    t.ok(!r.none, 'a tameable monster is near');
    t.ok(r.held, 'a worn-down tameable target is not hit while a charm is ready');
    t.ok(r.shown && r.inView, 'the ♥ button shows the odds, on the screen ' + JSON.stringify(r));
    t.ok(r.closed && r.tamed, 'using the charm from the bag closes the bag and tames it');
    t.ok(r.walk !== false, 'a far target: the hero walks up first');
    t.ok(r.src && fs.readdirSync(JS).some(f => /tameTry/.test(fs.readFileSync(JS + f, 'utf8')) && fs.readFileSync(JS + f, 'utf8').includes('ยอมเป็นสัตว์เลี้ยงของคุณแล้ว')), 'Thai messages');
    const pet = await A.ev(async () => { closePanel(); const b = document.getElementById('mPet'); if (!b) return { b: false }; b.click(); const k1 = panelKind; closePanel(); b.click(); return { b: true, k1, k2: panelKind }; });
    t.ok(pet.b && pet.k1 === 'pet' && pet.k2 === 'pet', 'the menu Pet button opens the pet window again after closing ' + JSON.stringify(pet));
    const face = await A.ev(() => { const w = { x: 100, y: 0, face: -1, moving: false }; const out = [];
      for (const ox of [130, 60, 140, 40]) { petStep(w, ox, -16, 1, .016, false); w.glance = 0; out.push([w.face, ox > w.x ? 1 : -1, Math.round(w.x), petStep.toString().includes('glance')]); } return out; });
    t.ok(face.every(a => a[0] === a[1]), 'a pet at rest turns to look at its owner ' + JSON.stringify(face));
    const g = await A.ev(() => { P.pet = { k: 'hopper', name: '', happy: 70, out: true }; openPanel('pet'); const t = document.getElementById('panel') ? document.getElementById('panel').textContent : document.body.textContent; const n = document.querySelectorAll('.tmgc').length, me = document.querySelectorAll('.tmgc.me').length; closePanel(); return { n, me, where: /Greenmoss Meadow/.test(t) }; });
    t.ok(g.n === Object.keys({ a: 1 }).length * 0 + g.n && g.n >= 9 && g.me === 1 && g.where, 'the pet guide lists every pet, its bonus and where it lives, and marks yours ' + JSON.stringify(g));
    const th = await A.ev(() => thText0('Bonus while out and happy (50+):'));
    t.ok(/โบนัส/.test(th), 'the pet bonus line is in Thai');
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};
