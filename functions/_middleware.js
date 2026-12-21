function maintenancePage() {
  const html = `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#080b10">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <title>FRAGZONE — Сайт временно закрыт</title>
  <style>
    *{box-sizing:border-box}
    body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 50% 0,#173b58 0,transparent 55%),#080b10;color:#edf6ff;font:16px Inter,system-ui,-apple-system,Segoe UI,sans-serif}
    main{width:min(560px,100%);padding:clamp(28px,6vw,48px);text-align:center;border:1px solid #8bdcff35;border-radius:26px;background:linear-gradient(145deg,#111e2b,#0c131d);box-shadow:0 28px 100px #0009}
    .logo{color:#9cddff;font-size:12px;font-weight:900;letter-spacing:.32em}
    .icon{width:76px;height:76px;margin:26px auto 20px;display:grid;place-items:center;border:1px solid #8bdcff55;border-radius:23px;background:#8bdcff12;color:#a8e4ff;font-size:34px}
    h1{margin:0;font-size:clamp(28px,7vw,42px);letter-spacing:-.04em}
    p{margin:16px 0 0;color:#aebdcb;line-height:1.75}
    .status{display:inline-flex;align-items:center;gap:8px;margin-top:28px;padding:9px 13px;border:1px solid #8bdcff30;border-radius:999px;background:#8bdcff0d;color:#b9e8ff;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
    .dot{width:7px;height:7px;border-radius:50%;background:#75cfff;box-shadow:0 0 12px #75cfff}
    footer{margin-top:30px;color:#66798b;font-size:11px;letter-spacing:.12em}
  </style>
</head>
<body>
  <main>
    <div class="logo">FRAGZONE</div>
    <div class="icon" aria-hidden="true">⌁</div>
    <h1>Сайт временно закрыт</h1>
    <p>Мы временно приостановили работу FRAGZONE и проводим технические работы. Сайт станет доступен после завершения проверки.</p>
    <div class="status"><span class="dot"></span>Техническое обслуживание</div>
    <footer>FRAGZONE · ПРИНОСИМ ИЗВИНЕНИЯ ЗА НЕУДОБСТВА</footer>
  </main>
</body>
</html>`;
  return new Response(html, {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store, no-cache, must-revalidate",
      "retry-after": "3600",
      "x-robots-tag": "noindex, nofollow, noarchive"
    }
  });
}

export async function onRequest() {
  // Deliberately intercept every path, including APIs, assets and authenticated users.
  // No owner, staff, cookie, query-string or direct-route bypass while maintenance is active.
  return maintenancePage();
}
