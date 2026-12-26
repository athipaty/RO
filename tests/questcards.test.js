// (v2.3.707, owner request) Elder Hollis's dailies as cards: goal, place and rewards at a glance, one tap to take or hand in
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Carder', newRoom(), { server: 'http://127.0.0.1:9', mobile: true });
  try {
    await g.page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    await g.ev(async () => { if (!P) { document.getElementById('nameIn').value = 'Carder'; document.getElementById('newBtn').click(); await new Promise(r => setTimeout(r, 2500)); } });
    const r = await g.ev(async () => {
      const w = ms => new Promise(r => setTimeout(r, ms)), out = {}; hurtPlayer = () => {};
      P.tut = 'done'; P.cls = 'ranger'; P.lv = 60; P.jl = 20; P.qs = { done: Object.keys(QUESTS).filter(i => !QUESTS[i].daily), active: {}, daily: {} }; P.dchest = null; enterZone('town'); dqFast = null; QS();
      const ids = Object.keys(P.qs.dq.list), hollis = Z.npcs.find(n => n.name === 'Elder Hollis'), before = JSON.stringify(ids.map(id => [QUESTS[id].obj, QUESTS[id].reward]));
      openNpc(hollis); await w(400); const cards = [...panel.querySelectorAll('.qcard')];
      out.cards = cards.length; out.full = cards.every((c, i) => c.querySelector('.qcpic img').src && c.textContent.includes(ZONES[dqZoneOf(P.qs.dq.list[ids[i]].mob)].name) && c.textContent.includes(fmt(QUESTS[ids[i]].reward.gold)) && c.querySelector('[data-act="qaccept"]'));
      out.flow = cards.every(c => getComputedStyle(c).position === 'relative'); const tops = cards.map(c => c.getBoundingClientRect()); out.apart = tops.every((b, i) => !i || b.top >= tops[i - 1].bottom);
      out.wide = cards.every(c => c.scrollWidth <= c.clientWidth + 1);
      cards[0].querySelector('.qcin').click(); await w(150); out.page = !!panel.querySelector('.qcard.look') && !!panel.querySelector('.tbtns .btn.primary[data-act="qaccept"]'); PANEL_ACTS.tback();
      panel.querySelector('[data-act="qaccept"]').click(); await w(100); out.one = Object.keys(P.qs.active).length; PANEL_ACTS.qcall(); await w(100); out.all = Object.keys(P.qs.active).length;
      const id = ids[0], gold = P.gold; for (const o of QUESTS[id].obj) if (o.kill) P.qs.active[id].k[o.kill] = o.n; else giveItem(o.item, o.n); refreshPanel();
      panel.querySelector(`[data-act="qcfin"][data-arg="${id}"]`).click(); out.paid = P.gold - gold === QUESTS[id].reward.gold && P.qs.daily[id] === today(); await w(100); out.pip = panel.querySelectorAll('.qcpips .on').length;
      const go = panel.querySelector('[data-act="qcway"]'), gid = go.dataset.arg; if (P.track === gid) PANEL_ACTS.qtrack(gid); panel.querySelector(`[data-act="qcway"][data-arg="${gid}"]`).click(); await w(100); out.way = P.track === gid && panel.hidden;
      openPanel('quests'); await w(150); out.log = panel.querySelectorAll('.qcard.log [data-act="qtrack"]').length === 4 && panel.querySelectorAll('.qcard.log [data-act="qabandon"]').length === 4;
      out.same = before === JSON.stringify(ids.map(id => [QUESTS[id].obj, QUESTS[id].reward])); return out; });
    t.ok(r.cards === 5 && r.full, 'each daily is a card with its picture, place, gold and an Accept button ' + JSON.stringify(r));
    t.ok(r.flow && r.apart && r.wide, 'the cards stand one under another, none over another, nothing cut off');
    t.ok(r.page, 'a tap on a card opens its page, with Accept as the gold button');
    t.ok(r.one === 1 && r.all === 5, 'Accept takes one, Accept all takes the rest');
    t.ok(r.paid && r.pip === 1, 'Collect pays the same reward and marks one of five');
    t.ok(r.way && r.log, 'Show the way pins it and closes the window; the quest log keeps Pin and Abandon ' + JSON.stringify(r));
    t.ok(r.same, 'goals and rewards are not changed');
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
