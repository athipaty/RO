// (v2.3.614) chat goes where the open tab says: Whisper whispers to the last person, and Party, Guild or Room while you
// are not in one sends nothing to the public (a note in that tab says why and the text stays in the box)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Tabber', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {}, sent = [];
      const _soc = soc; soc = (k, d) => { sent.push([k, d && d.text, d && d.to]); };
      const tab = k => document.querySelector(`#logTabs [data-tab="${k}"]`).click();
      const say = async txt => { openChat(); $('#chatIn').value = txt; $('#chatbar').requestSubmit(); await sleep(60); };
      const pub = () => NET.myChat.length;
      // Party tab, no party: nothing public, a note in the Party tab, text kept
      SOC.party = null; tab('party'); let n0 = pub(); await say('hello party');
      out.partyKept = pub() === n0 && $('#chatIn').value === 'hello party' && [...document.querySelectorAll('#log .l-party')].some(d => /not in a party/.test(d.textContent));
      // Guild and Room tabs, not in one: nothing public either
      tab('guild'); n0 = pub(); await say('hi guild'); out.guildKept = pub() === n0 && $('#chatIn').value === 'hi guild';
      tab('room'); n0 = pub(); await say('hi room'); out.roomKept = pub() === n0 && $('#chatIn').value === 'hi room';
      // Whisper tab: nobody yet, nothing sent; after a whisper from Mira, plain text whispers to her
      tab('whisper'); n0 = pub(); await say('psst'); out.wNobody = pub() === n0 && !sent.some(s => s[0] === 'whisper');
      logLine('whisper', '[From Mira] ', 'hi'); await say('hey Mira');
      out.whispered = sent.some(s => s[0] === 'whisper' && s[2] === 'Mira' && s[1] === 'hey Mira') && pub() === n0;
      out.hint = /Mira/.test($('#chatIn').getAttribute('placeholder'));
      // Party tab with a party: party chat
      SOC.party = { id: '1', leader: 'x', members: [] }; tab('party'); await say('go go'); out.party = sent.some(s => s[0] === 'partyChat' && s[1] === 'go go');
      // Chat tab: everyone, as before
      tab('chat'); n0 = pub(); await say('hello all'); out.pub = pub() === n0 + 1 || NET.myChat.some(c => c.s === 'hello all');
      SOC.party = null; soc = _soc; closeChat();
      return out; });
    t.ok(r.partyKept, 'Party tab without a party: nothing goes public, a note says why, the text stays');
    t.ok(r.guildKept && r.roomKept, 'Guild and Room tabs without one: nothing goes public');
    t.ok(r.wNobody, 'Whisper tab with nobody yet: nothing is sent');
    t.ok(r.whispered, 'Whisper tab whispers to the last person');
    t.ok(r.hint, 'the box says who the whisper goes to');
    t.ok(r.party, 'Party tab with a party: party chat');
    t.ok(r.pub, 'Chat tab: everyone, as before');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
