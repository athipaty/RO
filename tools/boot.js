// The loading screen's script: tools/build.js fills in the $NAMES$, minifies it and puts it at the top of the page.
// The game comes in two files (tools/latesplit.js). The first holds everything the first screen needs: when it is in, the
// first screen opens. The second (the inside of the monsters, bosses, maps, skills, windows...) follows while the player
// picks a name and a look. Pressing play before it is in shows the loading screen for the rest of the way.
(function () {
  var SRC = $SRC$, LATE = $LATE$, TOTAL = $TOTAL$, LTOTAL = $LTOTAL$, N = $N$, BR = $BR$, th = true, D = document;
  try { var q = new URLSearchParams(location.search).get('lang'); th = q ? q === 'th' : localStorage.getItem('embervale.lang') !== 'en'; } catch (e) {} // Thai unless English was chosen, like the game
  var L = D.getElementById('bootL'), I = D.getElementById('bootI'), T = D.getElementById('bootT'), W = th ? 'กำลังโหลด' : 'Loading', W2 = th ? 'กำลังเตรียมโลก' : 'Getting the world ready', opened = false, now = 3;
  function show(p, w) { p = Math.max(3, Math.min(100, Math.round(p))); now = p; I.style.width = p + '%'; if (press) { press.style.setProperty('--p', p + '%'); press.textContent = (th ? 'กำลังเปิดเกม' : 'Opening the game') + '… ' + p + '%'; } T.textContent = (w || W) + '… ' + p + '%'; L.setAttribute('aria-valuenow', p); }
  // ---- someone new (nothing of the game saved here): the first page is there at once; the press is kept until the game is in
  var press = null, chosen = '';
  function cover() {
    var isNew = false; try { isNew = /^https?:/.test(location.protocol); for (var i = 0; i < localStorage.length; i++) if (/^(embervale\.(save|account)|sh\.lastUser)/.test(localStorage.key(i))) isNew = false; if (sessionStorage.getItem('sh.gate.pass')) isNew = false; } catch (e) { isNew = false; }
    if (!isNew) return; if (!th) L.querySelectorAll('[data-en]').forEach(function (e) { e.textContent = e.getAttribute('data-en'); });
    L.className = 'cv'; L.querySelectorAll('#cvB button').forEach(function (b) { b.onclick = function () { if (press || chosen) return; chosen = b.id === 'cvP' ? 'gnPlay' : 'gnHave'; if (opened) { D.getElementById(chosen).click(); return; } /* pressed while the game was opening: it arrives just after (v2.3.804) */ b.className = 'w'; press = b; show(now); }; });
  }
  function parsed(fn) { if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', fn, { once: true }); else fn(); }
  function add(t) { var e = D.createElement('script'); e.text = t; D.head.appendChild(e); }
  function away() { L.className += ' gone'; setTimeout(function () { if (/gone/.test(L.className)) L.remove(); }, 400); }

  // ---- the second file: stand-ins call __L[i]; until it is in, that fetches it on the spot
  var parts = null, at = 0, binds = [], ready = false, seen = 0, wants = null, stuck = false, G = window.__L = new Array(N);
  window.__LD = function (i, f, get, set) { G[i] = window.__LREC ? function () { window.__LREC[i] = 1; return f.apply(this, arguments); } : f; if (get && !window.__LREC) { if (opened) direct([i, f, get, set]); else binds.push([i, f, get, set]); } };
  // the name still means the stand-in (nobody wrapped or replaced it): from now on it means the real function
  function direct(b) { try { var x = b[2](), t = String(x); if (t.length < 90 && t.indexOf('__L[' + b[0] + ']') > 0) { Object.assign(b[1], x); b[3](b[1]); } } catch (e) {} }
  function need(i) {
    if (!ready && !parts) { window.__LSYNC = (window.__LSYNC || 0) + 1; var x = new XMLHttpRequest(); x.open('GET', LATE, false); x.send(); if (x.status !== 200) throw new Error('game file not loaded yet'); parts = list(x.responseText); }
    lateRun(true);
  }
  function wait(i) { G[i] = function s() { need(i); if (G[i] === s) throw new Error('game function ' + i + ' missing'); return G[i].apply(this, arguments); }; }
  for (var k = 0; k < N; k++) wait(k);
  window.__LSTATE = function () { return ready; };
  // a little at a time, so the first screen stays smooth; all = the rest at once
  function lateRun(all) {
    var t = performance.now();
    while (parts && at < parts.length) { add(parts[at++]); if (!all && performance.now() - t > 8) { setTimeout(lateRun, 30); return; } }
    if (!ready) { ready = true; parts = []; if (wants) { var b = wants; wants = null; away(); b.click(); } }
  }
  function lateGet(n) {
    if (ready || parts) return;
    pull(LATE, n ? 'reload' : 'default', function (b) { seen = b; stuck = false; if (wants) show(b / LTOTAL * 100, W2); }).then(function (t) { if (parts || ready) return; parts = list(t); lateRun(!!wants); }).catch(function () {
      if (n > 14) { stuck = true; if (wants) giveUp(); return; }
      setTimeout(function () { (n > 0 ? newer() : Promise.resolve(false)).then(function (go) { if (!go) lateGet(n + 1); }); }, Math.min(1000 + n * 1000, 4000));
    });
  }
  // play pressed too early: the loading screen again, and the same press once everything is in
  window.addEventListener('click', function (e) {
    if (ready || !opened) return; var b = e.target && e.target.closest && e.target.closest('#newBtn,#contBtn'); if (!b) return;
    if (parts) { lateRun(true); return; }
    e.preventDefault(); e.stopImmediatePropagation(); wants = b; L.className = ''; D.body.appendChild(L); if (stuck) giveUp(); else show(seen / LTOTAL * 100, W2);
  }, true);

  // ---- the first file
  function after() {
    if (opened) return; opened = true; binds.forEach(direct); binds = []; show(100); try { sessionStorage.removeItem('sh.bootre'); } catch (e) {}
    try { D.dispatchEvent(new Event('DOMContentLoaded', { bubbles: true })); } catch (e) {}
    if (D.readyState === 'complete') { try { window.dispatchEvent(new Event('load')); } catch (e) {} }
    var b = chosen && D.getElementById(chosen); press = null; if (b) b.click();
    requestAnimationFrame(function () { requestAnimationFrame(away); });
  }
  function list(t) { return JSON.parse(t.slice(5, -2)); } // __LP([...]);
  function run(t) { var l = list(t); lateGet(0); parsed(function () { for (var i = 0; i < l.length; i++) add(l[i]); after(); }); }
  // (v2.3.739) for a few seconds while a new version goes live the site can answer "not found" for the game file, and the
  // browser would keep that answer for a year. So: ask again past the browser's memory, about 35 seconds long; and when
  // the page itself has moved on to a newer file, open the page again (at most 3 times)
  function giveUp() { press = null; L.className = ''; T.textContent = th ? 'โหลดไม่สำเร็จ แตะเพื่อลองใหม่' : 'Could not load. Tap to try again.'; L.onclick = function () { location.reload(); }; }
  function newer() {
    return fetch(location.pathname + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
      var m = /assets\/game-[0-9a-f]+\.js/.exec(h); if (!m || m[0] === SRC) return false;
      var k = 'sh.bootre', n = 0; try { n = +sessionStorage.getItem(k) || 0; if (n >= 3) return false; sessionStorage.setItem(k, n + 1); } catch (e) { return false; } location.reload(); return true;
    }).catch(function () { return false; });
  }
  function again(n) {
    if (n > 12) { giveUp(); return; } if (n > 2) { press = null; L.className = ''; } T.textContent = th ? 'กำลังอัปเดตเกม รอสักครู่…' : 'The game is updating, one moment…';
    setTimeout(function () { (n > 1 ? newer() : Promise.resolve(false)).then(function (go) { if (!go) get(n === 1 ? SRC : SRC + '?r=' + n, 'reload', bar).then(run, function () { again(n + 1); }); }); }, n < 3 ? n * 1000 : 3000);
  }
  function bar(b) { show(b / TOTAL * 100); }
  function get(u, c, on) {
    return fetch(u, { cache: c }).then(function (r) {
      if (!r.ok || !r.body) throw 0; var rd = r.body.getReader(), dec = new TextDecoder(), got = 0, out = '';
      function pump() { return rd.read().then(function (x) { if (x.done) { out += dec.decode(); if (out.slice(0, 5) !== '__LP(') throw 0; return out; } got += x.value.length; on(got); out += dec.decode(x.value, { stream: true }); return pump(); }); }
      return pump();
    });
  }
  // the tightly packed copy (.br, a third smaller than what the site packs itself); the plain file if that does not work out
  function pull(u, c, on) { return BR && c === 'default' ? get(u + '.br', c, on).catch(function () { return get(u, c, on); }) : get(u, c, on); }

  // from a file (the tests), or in a very old browser: plain script tags, the second file first (it only defines things)
  if (!/^https?:/.test(location.protocol) || !window.fetch || !window.TextDecoder) {
    show(30); window.__LP = function (l) { for (var i = 0; i < l.length; i++) add(l[i]); };
    parsed(function () {
      var tag = function (u, next) { var s = D.createElement('script'); s.src = u; s.onload = next; s.onerror = giveUp; D.body.appendChild(s); };
      tag(LATE, function () { ready = true; tag(SRC, after); });
    });
    return;
  }
  cover(); pull(SRC, 'default', bar).then(run, function () { again(1); }); show(3);
})();
