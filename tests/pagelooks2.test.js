// (v2.3.709, owner request) the remaining windows: short facts, folding help, Thai build guide, no page left without a next step
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Looker', newRoom(), { server: 'http://127.0.0.1:9', mobile: true });
  try {
    await g.page.setViewport({ width: 360, height: 740, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const r = await g.ev(async () => {
      const w = ms => new Promise(r => setTimeout(r, ms)), out = {}; if (!P) { document.getElementById('nameIn').value = 'Looker'; document.getElementById('newBtn').click(); await w(2500); }
      hurtPlayer = () => {}; P.tut = 'done'; P.cls = 'ranger'; P.lv = 60; P.jl = 40; P.gold = 5000; P.quest = null; P.cart = null; P.skills.twinshot = 3; for (const a of ACH) achData().got[a[0]] = 1; enterZone('town');
      const open = async k => { closePanel(); openPanel(k); await w(300); }, q = s => [...panel.querySelectorAll(s)], seen = e => e.getClientRects().length > 0;
      await open('job'); const n = {}; for (const b of ['Hunting contracts', 'Bounty board', 'Loadouts']) { PANEL_ACTS.ptab(b); await w(60); n[b] = q('[data-act="qtake"]').filter(seen).length; }
      out.tabs = n['Hunting contracts'] === contractOffers().length && !n['Bounty board'] && !n.Loadouts; out.n = n;
      const l = panel.querySelector('.advlist'); out.adv = !l || l.scrollWidth <= l.clientWidth + 1 && l.offsetHeight < 330;
      await open('help'); const h = q('.hph'); out.help = h.filter(e => seen(e.querySelector('span'))).length === h.length && h.every(e => e.dataset.ic && e.dataset.ic !== '•');
      h[3].querySelector('b').click(); await w(60); out.fold = !seen(h[3].querySelector('span')) && seen(h[0].querySelector('span')); h[3].querySelector('b').click(); const s = q('h3.pl2h')[0]; s.click(); out.fold2 = !seen(s.nextElementSibling) && seen(h[3].querySelector('span')); s.click();
      await open('arena'); const cap = panel.textContent.includes('' + BRW.cap); out.arena = q('.pl2facts>div').length === 4 && cap && !/An open fight/.test(panel.textContent);
      await open('keep'); out.keep = q('.pl2facts>div').length === 4 && panel.textContent.includes('' + GW.capture) && panel.textContent.includes('+10%') && !!panel.querySelector('[data-act="gwgo"]');
      out.builds = BUILDS.every(b => PL2_BUILD[b.id]); out.miss = BUILDS.filter(b => !PL2_BUILD[b.id]).map(b => b.id + ' ' + b.tag + ' ' + b.desc);
      await open('buildguide'); const hd = q('.bgskills').map(b => [...b.querySelectorAll('.bgtier')].filter(seen).map(e => e.textContent)); out.hd = hd; out.guide = hd.length > 0 && hd.every(x => x.every((v, i) => v !== x[i - 1]));
      await open('cart'); const b = panel.querySelector('[data-act="pl2smith"]'); out.cart = !!b; b.click(); out.way = panel.hidden && TODAY.over && TODAY.over.npc === 'Brannoc the Smith';
      await open('skills'); out.skill = !!panel.querySelector('.hotpick .pl2k'); const c = panel.querySelector('.skpright'), bar = document.getElementById('winTabs'); out.bar = !bar || !(+getComputedStyle(c).zIndex >= 3);
      closePanel(); return out; });
    for (const [k, m] of Object.entries({ tabs: 'contracts show under their own tab only ' + JSON.stringify(r.n), adv: 'the advanced jobs fit side by side', help: 'help can be read at once, no tap needed', fold: 'tapping a subject folds only that one', fold2: 'the lower subjects fold too', arena: 'the arena says its rules in four facts', keep: 'so does Emberkeep', builds: 'every build has a Thai text ' + r.miss, guide: 'no job title comes twice in a row ' + JSON.stringify(r.hd), cart: 'no cart yet: the window says what to do', way: 'its button points the way to the smith', skill: 'the hotbar keys are labelled', bar: 'the skill card stays under the window tabs' })) t.ok(r[k], m);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
