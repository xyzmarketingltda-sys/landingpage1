// XYZ Crédito: service worker mínimo. Só deixa o app instalável e mostra um aviso quando está sem internet.
// Nada é guardado em cache: simulação e cadastro sempre vão direto ao servidor.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:system-ui;padding:40px 24px;text-align:center"><h2>Sem internet</h2><p>Confira sua conexão e abra o app de novo.</p></body>', { headers: { 'content-type': 'text/html; charset=utf-8' } })));
});

// Avisos (push): mostra a notificação e, ao tocar, abre o app.
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.titulo || 'XYZ Crédito', { body: d.corpo || '', icon: '/app/icone-192.png', badge: '/app/icone-192.png', tag: d.tag || 'xyz', renotify: true, data: { url: d.url || '/app/' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/app/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { for (const c of cs) if (c.url.indexOf('/app/') > -1 && 'focus' in c) return c.focus(); return self.clients.openWindow(url); }));
});
