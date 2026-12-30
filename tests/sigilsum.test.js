// v2.3.803: the Equipment window's box of everything your sigils give (js/sigilsum.js): true numbers, all in Thai, nothing changed
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Summed', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.ev(() => save(true)); const u = g.page.url(); await g.page.goto(u + (u.includes('?') ? '&' : '?') + 'lang=th'); await wait(1500);
    for (let i = 0; i < 40 && !await g.ev(() => { if (running && P) return true; const b = [...document.querySelectorAll('button')].find(b => /เล่นต่อ|เริ่มการผจญภัยใหม่/.test(b.textContent) && b.offsetParent); if (b) b.click(); return false; }).catch(() => false); i++) await wait(300);
    await g.page.setViewport({ width: 360, height: 740, deviceScaleFactor: 1 });
    const at = await g.ev(() => running && P ? '' : [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => b.textContent.trim()).join('|')); if (at) t.ok(false, 'not in the game: ' + at);
    const r = await g.ev(async () => { const o = {}; P.tut = 'done'; P.lv = 90; P.pet = null; P.buffs = {}; const any = k => Object.keys(ITEMS).find(i => ITEMS[i].type === k), W = 'warlord_sig', Q = 'scarabqueen_sig';
      const wear = s => { P.eq = { weapon: { id: any('weapon'), uid: 1, r: 0, s }, armor: null, accessory: null, acc2: null, head: null, face: null, mouth: null, shoes: null }; S = computeStats(); };
      const box = () => { openPanel('equip'); refreshPanel(); return panel.querySelector('.sgsum'); };
      wear([null]); const e = box(); o.empty = !!e && !e.querySelector('.sgp,.sgb') && !!e.querySelector('.sgn');
      wear([W, W, W, Q]); o.pow = sgsRead().pow.map(p => [p.id, p.n, p.k, BCW[p.id]].join()).join(' '); const b = box(); o.rows = b.querySelectorAll('.sgp').length; o.full = b.querySelectorAll('em.full').length; o.txt = b.textContent;
      // past a limit: what the box says is what the hero loses without these sigils
      o.bad = []; o.n = 0; const sigs = Object.values(ITEMS).filter(i => i.type === 'sigil'); for (const k in SFX_CAP) { const it = sigs.filter(i => (i.b || {})[k] > 0).sort((x, y) => y.b[k] - x.b[k])[0]; if (!it) continue; wear(Array(Math.ceil(SFX_CAP[k] / it.b[k]) + 3).fill(it.id)); const s = sgsRead().stats.find(x => x.k === k), all = SFX[k]; wear([]); o.n++; if (Math.abs(s.real - (all - (SFX[k] || 0))) > .1 || !(s.real < s.v)) o.bad.push(k + s.real + '/' + all); }
      // every bonus there is reads in Thai
      o.en = []; for (const k of new Set(sigs.flatMap(i => Object.keys(i.b || {})))) { const s = sgsLabel(k, '5').replace(/\b(STR|AGI|VIT|INT|DEX|LUK|ATK|MATK|DEF|HIT|FLEE|CRIT|HP|SP|EXP|Max)\b/g, ''); if (/[a-z]{3}/i.test(s)) o.en.push(k + ':' + s); }
      wear(sigs.filter(i => i.bc).slice(0, 14).map(i => i.id).concat(sigs.filter(i => i.b.leech || i.b.vs_beast).map(i => i.id))); const before = JSON.stringify([P, S]), c = box(); o.same = before === JSON.stringify([P, S]); const pr = c.getBoundingClientRect(); o.out = [...c.querySelectorAll('*')].filter(x => { const q = x.getBoundingClientRect(); return q.right > pr.right + 1 || q.left < pr.left - 1; }).length; o.inside = pr.right <= innerWidth; const t0 = performance.now(); for (let i = 0; i < 50; i++) sgsHtml(); o.ms = (performance.now() - t0) / 50;
      o.vs = ['beast', 'insect', 'plant', 'spirit', 'undead', 'fiend', 'construct'].map(k => sgsLabel('vs_' + k, 5)).join(' '); o.word = !/ซิจิล/.test(panel.textContent); return o; });
    t.ok(r.empty, 'no sigils: a short hint');
    t.ok(r.pow === 'warlord,3,2,2 scarabqueen,1,1,1' && r.rows === 2 && r.full === 1, 'the ★ powers with how far they really stack: ' + r.pow);
    t.ok(/พลังจากซิกิลที่ใส่อยู่/.test(r.txt) && /2 เท่า · เต็มแล้ว/.test(r.txt) && /1 เท่า \(สูงสุด 1.5\)/.test(r.txt), 'said in Thai');
    t.ok(r.n >= 12 && !r.bad.length, `${r.n} bonuses past their limit show what they really add ${r.bad}`);
    t.ok(!r.en.length, 'every bonus has a Thai name ' + r.en.join(' | ') + r.vs);
    t.ok(r.same, 'looking changes nothing about the hero');
    t.ok(!r.out && r.inside, 'fits a small phone');
    t.ok(r.ms < 8 && r.word, `light to make (${r.ms.toFixed(2)} ms), spelled ซิกิล`);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors);
  } finally { await g.close(); }
};
