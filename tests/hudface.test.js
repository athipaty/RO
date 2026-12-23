// v2.3.299 desktop: the status card shows your hero's face in a round frame; a click opens Status; the ring turns red on
// low health and the face greys while down. Phones never show it.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Facey', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await g.page.setViewport({ width: 1536, height: 864 }); await wait(800);
    const a = await g.ev(() => { const c = document.getElementById('hudFace'), r = c && c.getBoundingClientRect(), n = document.getElementById('hName').getBoundingClientRect();
      return { has: !!c, shown: c && getComputedStyle(c).display !== 'none', w: r && Math.round(r.width), px: c && c.width, beside: r && n.left >= r.right, inHud: c && c.parentNode.id === 'hud' }; });
    t.ok(a.has && a.shown && a.w === 72 && a.px >= 70 && a.beside && a.inHud, 'on a computer the status card shows a round face beside the name ' + JSON.stringify(a));
    const m = await g.ev(async () => { hudMini(true, true); await new Promise(r => setTimeout(r, 400)); const R = id => document.getElementById(id).getBoundingClientRect(), c = document.getElementById('hudFace'), f = c.getBoundingClientRect(), h = R('hud'), n = R('hName'), b = document.querySelector('#hud .hpb').getBoundingClientRect(), lv = document.querySelector('#hud .lvrow');
      return { shown: getComputedStyle(c).display, w: Math.round(f.width), h: Math.round(h.height), inside: f.bottom <= h.bottom && f.top >= h.top, beside: n.left >= f.right && b.left >= f.right, gap: lv.getBoundingClientRect().top - f.bottom }; });
    if (process.env.SHOTS) await g.page.screenshot({ path: process.env.SHOTS + '/hudmini.png', clip: { x: 0, y: 0, width: 520, height: 230, scale: 2 } });
    t.ok(m.shown === 'block' && m.w === 58 && m.inside && m.beside && m.gap >= 3 && m.h < 135, 'the folded card keeps the face beside the name and bars ' + JSON.stringify(m));
    await g.ev(() => hudMini(false, true)); await wait(300);
    if (process.env.SHOTS) await g.page.screenshot({ path: process.env.SHOTS + '/hudfull.png', clip: { x: 0, y: 0, width: 520, height: 230, scale: 2 } });
    // drawn again straight away when the job changes
    const re = await g.ev(async () => { const s0 = HFACE.sig; P.cls = 'warden'; await new Promise(r => setTimeout(r, 400)); return { changed: HFACE.sig !== s0 && /warden/.test(HFACE.sig) }; });
    t.ok(re.changed, 'the face is drawn again when the job changes');
    const st = await g.ev(async () => { const s = ms => new Promise(r => setTimeout(r, ms)), c = document.getElementById('hudFace');
      P.hp = 1; await s(400); const low = c.classList.contains('low'); P.hp = S.maxhp; await s(400); const ok = !c.classList.contains('low');
      c.click(); await s(150); const open = panelKind === 'status' && !document.getElementById('panel').hidden; if (typeof closePanel === 'function') closePanel();
      return { low, ok, open: !!open }; });
    t.ok(st.low && st.ok, 'the ring turns red on low health and back when healed ' + JSON.stringify(st));
    t.ok(st.open, 'a click on the face opens a window ' + JSON.stringify(st));
    await g.page.setViewport({ width: 800, height: 380, isMobile: true, hasTouch: true }); await wait(800);
    const ph = await g.ev(() => ({ touch: document.body.classList.contains('touchui'), disp: getComputedStyle(document.getElementById('hudFace')).display, ml: getComputedStyle(document.getElementById('hName')).marginLeft }));
    t.ok(ph.touch && ph.disp === 'none' && ph.ml === '0px', 'a phone keeps its status box as before ' + JSON.stringify(ph));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
