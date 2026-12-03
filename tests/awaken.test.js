// Awakening (Hall of Awakening) and the Sigil Forge: awaken gear (a random build line you can keep or throw back) and fuse three sigils into one (sometimes Radiant).
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const g = await player('Awakener', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    // tabs in Sela's window
    const tabs = await g.ev(() => { P.gold = 1e6; P.lv = 60; P.inv.push({ id: 'glintstone', n: 20 }, { id: 'pelt', n: 30 }, { id: 'carapace', n: 30 }, { id: 'core', n: 20 });
      P.eq.weapon = { id: 'twinfang', uid: 701, s: [null] }; S = computeStats(); openPanel('gemcut'); const s = document.getElementById('panel').textContent;
      const sela = { slots: /Dye & Wardrobe/.test(s) && !document.querySelector('[data-act="awroll"],[data-act="fuse"],[data-act="fuseadd"]'), cut: !document.querySelector('[data-act="gemcut"]') };
      openPanel('awaken'); sela.hall = /Hall of Awakening/.test(document.getElementById('panel').textContent) && getZone('capital').npcs.some(n => n.role === 'awaken'); return sela; });
    t.ok(tabs.slots && tabs.cut && tabs.hall, 'the Dye & Wardrobe (v1.77.0, once Sela’s shop) does not cut slots, awaken or fuse; awakening has its own Hall of Awakening and fusing its own Sigil Forge');
    // awaken: costs materials + gold, rolls a line, keep-or-throw-back
    const aw = await g.ev(() => { openPanel('awaken'); const g0 = P.gold, gl0 = invFind('glintstone').n, c0 = invFind('carapace').n; const noSpendYet = !document.querySelector('[data-act="awaken"]'); document.querySelector('[data-act="awpeek"][data-arg="701"]').click(); const odds = panel.querySelector('.awodds'); const oddsOk = noSpendYet && P.gold === g0 && !!odds && /65%/.test(odds.textContent) && /30%/.test(odds.textContent) && /5%/.test(odds.textContent) && odds.querySelectorAll('.awtr:not(.awth)').length === awPool(P.eq.weapon).length;
      document.querySelector('[data-act="awaken"][data-arg="701"]').click(); const pd = AWK.pending, txt = document.getElementById('panel').textContent;
      document.querySelector('[data-act="awkeep"][data-arg="old"]').click(); const keptOld = !P.eq.weapon.aw;
      document.querySelector('[data-act="awaken"][data-arg="701"]').click(); const roll = AWK.pending.roll; document.querySelector('[data-act="awkeep"][data-arg="new"]').click();
      return { paid: g0 - P.gold, glint: gl0 - invFind('glintstone').n, mats: c0 - invFind('carapace').n, choice: /Keep the new one/.test(txt) && !!pd, keptOld, oddsOk, aw: P.eq.weapon.aw, roll }; });
    t.ok(aw.paid === 16000 && aw.glint === 4 && aw.mats === 6, `awakening a level 26 weapon costs 2 Glintstone, 3 Scarab Carapace and 8,000 gold each time (paid ${aw.paid})`);
    t.ok(aw.oddsOk, 'the first tap on Awaken spends nothing: it shows every line the piece can roll and the odds (Faint 65%, Bright 30%, Radiant 5%)');
    t.ok(aw.choice && aw.keptOld, 'after a roll you choose: keep the new line or keep the old one');
    t.ok(aw.aw && aw.aw.k === aw.roll.k && aw.aw.v === aw.roll.v, `keeping the new one awakens the gear (${aw.aw.k} ${aw.aw.v}, quality ${aw.aw.q})`);
    const st = await g.ev(() => { P.eq.weapon.aw = { k: 'critdmg', v: 16, q: 2 }; S = computeStats(); const a = S.critdmg; P.eq.weapon.aw = null; S = computeStats();
      return { a, b: S.critdmg, desc: itemDesc({ id: 'twinfang', s: [null], aw: { k: 'aspd', v: 8, q: 2 } }) }; });
    t.ok(st.a === st.b + 16, `the awakened line counts in your stats (crit damage +${st.a - st.b}%)`);
    t.ok(/Radiant: Attack speed \+8%/.test(st.desc), 'and shows on the item: ' + st.desc);
    // the rolls: lines fit the slot, Radiant is rare and always the top value
    const rolls = await g.ev(() => { const w = { id: 'twinfang' }, a = { id: 'stonewall' }; let rad = 0, bad = 0; const n = 4000;
      for (let i = 0; i < n; i++) { const r = awRoll(i % 2 ? w : a), pool = awPool(i % 2 ? w : a), p = pool.find(x => x[0] === r.k); if (!p || r.v < p[1] || r.v > p[2]) bad++; if (r.q === 2) { rad++; if (r.v !== p[2]) bad++; } }
      return { rad: rad / n, bad }; });
    t.ok(rolls.bad === 0 && rolls.rad > .03 && rolls.rad < .08, `rolls stay inside each slot's ranges; Radiant comes up ${(rolls.rad * 100).toFixed(1)}% of the time at the top value`);
    // (v2.3.47) bad-luck reward: 10 Faint in a row and the next try is Bright or better; any Bright or Radiant resets it
    const pity = await g.ev(() => { const w = { id: 'twinfang' }; let ok = true; for (let i = 0; i < 300; i++) { P.awPity = 10; if (awRoll(w).q < 1) ok = false; }
      P.awPity = 0; let faint = 0; for (let i = 0; i < 2000; i++) if (awRoll(w).q === 0) faint++;
      P.gold = 1e6; for (const id of ['glintstone', 'carapace']) { const e = invFind(id); if (e) e.n += 50; else P.inv.push({ id, n: 50 }); }
      P.awPity = 10; openPanel('awaken'); AWK.peek = 701; refreshPanel(); const due = /Bad-luck reward ready/.test(panel.textContent);
      PANEL_ACTS.awaken(701); const got = AWK.pending.roll.q >= 1 && AWK.pending.pity && P.awPity === 0 && /as promised/.test(panel.textContent); PANEL_ACTS.awkeep('old');
      let streak = true; P.awPity = 3; for (let i = 0; i < 20; i++) { const before = P.awPity; PANEL_ACTS.awaken(701); const q = AWK.pending.roll.q; PANEL_ACTS.awkeep('old'); if (P.awPity !== (q ? 0 : Math.min(before, 10) + 1) && !(before >= 10 && q)) streak = false; }
      return { ok, faint: faint / 2000, due, got, streak, saved: snapshot().p.awPity !== undefined }; });
    t.ok(pity.ok && pity.faint > .58 && pity.faint < .72, `after 10 Faint in a row the next try is always Bright or better; otherwise Faint stays ~65% (${(pity.faint * 100).toFixed(1)}%)`);
    t.ok(pity.due && pity.got && pity.streak && pity.saved, 'the Hall shows the Faint streak and the ready reward, counts each Faint, resets on Bright or Radiant, and saves it ' + JSON.stringify(pity));

    // radiant sigils exist for every sigil, stronger, with their own picture
    const rs = await g.ev(() => ({ n: Object.keys(ITEMS).filter(id => ITEMS[id].radiant).length, base: Object.values(MOBS).filter(m => m.sig && ITEMS[m.id + '_sig']).length,
      hop: ITEMS.hopper_sigr, stronger: Object.keys(ITEMS).filter(id => ITEMS[id].radiant).every(id => Object.keys(ITEMS[ITEMS[id].base].b).every(k => ITEMS[id].b[k] > ITEMS[ITEMS[id].base].b[k])),
      icon: !!itemIconURL && itemIconURL('hopper_sigr') !== itemIconURL('hopper_sig') }));
    t.ok(rs.n === rs.base && rs.stronger, `every sigil has a Radiant twin that is stronger (${rs.n})`);
    t.ok(rs.hop.txt && /Move speed/.test(rs.hop.txt) && rs.icon, // the Hopper sigil's ability since v1.51.0
      'Radiant sigils describe themselves and have their own picture: ' + rs.hop.txt);
    // fusion
    const fu = await g.ev(() => { P.inv.push({ id: 'hopper_sig', n: 2 }, { id: 'greylupe_sig', n: 1 }); openPanel('fuse');
      const before = looseSigils().reduce((a, e) => a + e.n, 0), g0 = P.gold;
      document.querySelector('[data-act="fusein"][data-arg="hopper_sig"]').click(); document.querySelector('[data-act="fusein"][data-arg="hopper_sig"]').click();
      const third = document.querySelector('[data-act="fusein"][data-arg="hopper_sig"]').disabled; document.querySelector('[data-act="fusein"][data-arg="greylupe_sig"]').click();
      document.querySelector('[data-act="fusego"]').click(); const after = looseSigils().reduce((a, e) => a + e.n, 0);
      let rad = 0; for (let i = 0; i < 3000; i++) if (ITEMS[fuseResult(['hopper_sig', 'hopper_sig', 'greylupe_sig'])].radiant) rad++;
      let rad2 = 0; for (let i = 0; i < 3000; i++) if (ITEMS[fuseResult(['hopper_sigr', 'hopper_sigr', 'greylupe_sig'])].radiant) rad2++;
      const lv = []; for (let i = 0; i < 300; i++) lv.push(sigMob(fuseResult(['snowhulk_sig', 'frostwisp_sig', 'rimestalker_sig'])).lv);
      return { used: before - after, paid: g0 - P.gold, third, rad: rad / 3000, rad2: rad2 / 3000, minLv: Math.min(...lv) }; });
    t.ok(fu.used === 2 && fu.paid === 2000 && fu.third, 'three sigils (you cannot add more than you own) and 2,000 gold become one new sigil');
    t.ok(fu.rad > .08 && fu.rad < .16 && fu.rad2 > fu.rad + .1, `Radiant about 12% of the time (${(fu.rad * 100).toFixed(1)}%), more with Radiant sigils put in (${(fu.rad2 * 100).toFixed(1)}%)`);
    // (v2.3.48) bad-luck reward at the Sigil Forge: 15 fusions without a Radiant and the next one is Radiant
    const fp = await g.ev(() => { let ok = true; for (let i = 0; i < 200; i++) { P.fusePity = 15; if (!ITEMS[fuseResult(['hopper_sig', 'hopper_sig', 'greylupe_sig'])].radiant) ok = false; }
      P.fusePity = 15; P.gold = 1e6; for (const id of ['hopper_sig', 'greylupe_sig']) { const e = invFind(id); if (e) e.n += 30; else P.inv.push({ id, n: 30 }); }
      openPanel('fuse'); const due = /next fusion is Radiant/.test(panel.textContent);
      AWK.tray = ['hopper_sig', 'hopper_sig', 'greylupe_sig']; refreshPanel(); const shows100 = /100%/.test(panel.querySelector('.fuseprev').textContent);
      PANEL_ACTS.fusego(); const reset = P.fusePity === 0 && P.inv.some(e => ITEMS[e.id] && ITEMS[e.id].radiant);
      let count = true; for (let i = 0; i < 10; i++) { const b = P.fusePity; const before = P.inv.filter(e => ITEMS[e.id] && ITEMS[e.id].radiant).reduce((a, e) => a + e.n, 0);
        AWK.tray = ['hopper_sig', 'hopper_sig', 'greylupe_sig']; PANEL_ACTS.fusego(); const got = P.inv.filter(e => ITEMS[e.id] && ITEMS[e.id].radiant).reduce((a, e) => a + e.n, 0) > before; if (P.fusePity !== (got ? 0 : b + 1)) count = false; }
      closePanel(); return { ok, due, shows100, reset, count, saved: snapshot().p.fusePity !== undefined }; });
    t.ok(fp.ok && fp.due && fp.shows100 && fp.reset && fp.count && fp.saved, 'Sigil Forge bad-luck reward: after 15 fusions without a Radiant the next is Radiant (shown as 100%), the count resets and is saved ' + JSON.stringify(fp));
    t.ok(fu.minLv >= 36, `high-level sigils fuse into high-level ones (lowest result level ${fu.minLv})`);
    // radiant sigil socketing shows its own text
    const sock = await g.ev(() => { P.inv.push({ id: 'hopper_sigr', n: 1 }); P.eq.accessory = { id: 'quickgrip', uid: 702, s: [null] }; SIGPICK.sig = 'hopper_sigr'; openPanel('socket');
      return document.getElementById('panel').textContent; });
    t.ok(/Attack speed \+5%/.test(sock) || /AGI \+3/.test(sock), 'the socket window shows the Radiant sigil\'s own numbers');
    // saved and loaded
    await g.ev(() => { P.eq.weapon.aw = { k: 'dbl', v: 6, q: 2 }; save(true); }); await g.page.reload(); await wait(900);
    await g.ev(() => document.getElementById('contBtn').click()); await wait(800);
    t.ok(await g.ev(() => P.eq.weapon && P.eq.weapon.aw && P.eq.weapon.aw.k === 'dbl' && S.dbl >= 6), 'an awakened line survives a reload');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
