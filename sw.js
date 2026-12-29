// Keep login, reports and Apps Script traffic out of Cache Storage.
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || request.mode !== 'navigate' ||
      url.origin !== self.location.origin || !['/', '/index.html'].includes(url.pathname)) return;

  event.respondWith(fetch(request).catch(() => new Response(
    `<!doctype html><html lang="id"><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Kebun Imran</title>
    <style>
      body{margin:0;min-height:100vh;display:grid;place-items:center;background:#eef7f0;
        color:#123c26;font:1rem/1.5 system-ui;text-align:center}
      main{padding:2rem} h1{font-size:1.6rem} p{max-width:22rem;margin:1rem auto 2rem}
      a{display:inline-block;padding:.75rem 1.5rem;border-radius:.75rem;
        background:#166534;color:white;text-decoration:none;font-weight:600}
    </style><main><h1>Kebun Imran</h1>
    <p>Belum bisa terhubung. Periksa koneksi internet untuk membuka data kebun.</p>
    <a href="/">Coba lagi</a></main></html>`,
    {status: 503, headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'}}
  )));
});
