// (v2.3.621) passing the party lead: every member sees the new leader at once (party box ★, a crown over the head,
// a notice), and only the new leader gets the leader buttons. Needs the local game server (EMBER_SERVER).
const { player, newRoom } = require('./helpers');
const wait = ms => new Promise(r => setTimeout(r, ms));
module.exports = async t => {
  if (!process.env.EMBER_SERVER) { t.ok(true, 'skipped: no local game server'); return; }
  const room = newRoom();
  const A = await player('Alba', room), B = await player('Bram', room), C = await player('Cira', room);
  try {
    const srv = await Promise.all([A, B, C].map(g => g.ev(async () => { for (let i = 0; i < 40 && !(NET.room && NET.room.server && SOCK && SOCK.connected); i++) await new Promise(r => setTimeout(r, 250)); return !!(NET.room && NET.room.server); })));
    if (!srv.every(Boolean)) { t.ok(false, 'every player reached the game server (re-run)'); return; }
    await wait(1500);
    const peerOf = (g, name) => g.ev(n => { for (const [p, o] of NET.others) if (o.n === n) return p; return null; }, name);
    const [pB, pC] = [await peerOf(A, 'Bram'), await peerOf(A, 'Cira')];
    await A.ev(p => soc('partyInvite', { peer: p }), pB); await A.ev(p => soc('partyInvite', { peer: p }), pC); await wait(600);
    const pA = await A.ev(() => selfPeer());
    await B.ev(p => soc('partyAccept', { peer: p }), pA); await C.ev(p => soc('partyAccept', { peer: p }), pA); await wait(1200);
    const lead = g => g.ev(() => SOC.party && SOC.party.leader);
    t.ok((await lead(B)) === pA && (await lead(C)) === pA, 'a party of three led by Alba');
    // Alba hands the lead to Bram: everyone sees it within a moment
    await A.ev(p => soc('partyLead', { peer: p }), pB);
    const t0 = Date.now(); let ok = false;
    for (let i = 0; i < 20 && !ok; i++) { await wait(100); ok = (await lead(A)) === pB && (await lead(B)) === pB && (await lead(C)) === pB; }
    t.ok(ok, `every member sees Bram as leader (${Date.now() - t0} ms)`);
    await wait(400);
    const view = g => g.ev(() => { const star = [...document.querySelectorAll('#partyBox .pm .pn')].find(e => /★/.test(e.textContent));
      return { star: star ? star.textContent : '', head: typeof plHeadPeer === 'function' ? plHeadPeer() : null, crown: document.querySelectorAll('#partyBox .pm .plead').length,
        note: [...document.querySelectorAll('#log div')].some(d => /Bram/.test(d.textContent) && /lead/i.test(d.textContent)), title: (document.querySelector('#partyBox .pt') || {}).textContent || '', toast: (document.getElementById('plToast') || {}).textContent || '' }; });
    const [vA, vB, vC] = [await view(A), await view(B), await view(C)];
    t.ok([vA, vB, vC].every(v => /Bram/.test(v.star)), 'the party box puts ★ by Bram for everyone: ' + [vA, vB, vC].map(v => v.star).join(' / '));
    t.ok([vA, vB, vC].every(v => v.head === pB), 'a crown floats over Bram\'s head for everyone');
    t.ok(/👑 Bram/.test(vA.title) && /👑 Bram/.test(vC.title) && /👑 you/.test(vB.title), 'the party box title names the leader ("you" for Bram): ' + [vA, vB, vC].map(v => v.title).join(' / '));
    t.ok([vA, vB, vC].every(v => v.note), 'everyone gets a line in the log that Bram leads now');
    t.ok(/Bram now leads/.test(vA.toast) && /Bram now leads/.test(vC.toast) && /You lead/.test(vB.toast), 'a big notice in the middle of the screen: ' + [vA, vB, vC].map(v => v.toast).join(' / '));
    t.ok(vB.crown === 2 && vA.crown === 0 && vC.crown === 0, `only Bram has the hand-over crowns now (A ${vA.crown}, B ${vB.crown}, C ${vC.crown})`);
  } finally { await Promise.all([A, B, C].map(g => g.close())); }
};
