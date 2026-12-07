// Sigilheart service worker (v2.3.120): only steps in when a page cannot load at all (no internet), and shows a
// small "you're offline" page instead of the browser's error. Everything else goes straight to the network as before,
// so game updates arrive exactly as they did without it (nothing is cached).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const OFFLINE = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sigilheart · offline</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0b0e13;color:#f3e6c8;
font:16px/1.5 system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box}h1{color:#ffd27a;font-size:26px;margin:0 0 8px}
button{margin-top:18px;padding:12px 26px;border-radius:999px;border:0;background:linear-gradient(90deg,#f0b54a,#ff7a45);color:#1a1006;font-weight:800;font-size:16px}</style></head>
<body><div><h1>You're offline</h1><p>Sigilheart needs the internet to play with everyone.<br>เกมต้องใช้อินเทอร์เน็ต กรุณาเชื่อมต่อแล้วลองใหม่</p>
<button onclick="location.reload()">Try again · ลองใหม่</button></div></body></html>`;
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return; // pictures, scripts and the server: untouched
  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
