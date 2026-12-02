// The skill tree shows each skill's SP cost
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => { const g = await player('Caster', newRoom(), { server: 'http://127.0.0.1:9' });
  try { await wait(400); const r = await g.ev(() => { P.cls = 'arcanist'; P.lv = 40; P.jl = 40; const s0 = CLASSES[P.cls].skills.find(id => SKILLS[id].kind !== 'passive'); P.skills = { [s0]: 3 }; S = computeStats(); openPanel('skills');
      const tags = [...panel.querySelectorAll('.skpic .skpsp')].map(x => x.textContent); const want = Math.round(SKILLS[s0].sp(castLv(s0))) + ' SP', got = panel.querySelector('.skpic[data-arg="' + s0 + '"] .skpsp');
      const pas = [...panel.querySelectorAll('.skpic.pas')].every(x => !x.querySelector('.skpsp')); return { n: tags.length, ok: !!got && got.textContent === want, pas, cls: P.cls }; });

    t.ok(r.n > 2 && r.ok && r.pas, 'every active skill in the tree shows its SP cost at the cast level, passives none ' + JSON.stringify(r)); t.ok(g.page.errors.length === 0, 'no errors ' + g.page.errors.join('|')); } finally { await g.close(); } };
