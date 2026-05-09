/* service-worker.js — Mathe-Trainer PWA
 * Strategie: Cache-first für App-Shell, Network-first für API-Calls
 * Bei Verbindung: automatisch aktualisieren (Stale-While-Revalidate)
 */

const CACHE_NAME   = 'mathe-trainer-v1.0';
const API_PATTERNS = ['/highscore/', '/tickets/'];

// Alle App-Dateien die offline verfügbar sein sollen
const APP_SHELL = [
  '/mathe-trainer/index.html',
  '/mathe-trainer/urkunde.html',
  '/mathe-trainer/css/style.css?v=1.0',
  '/mathe-trainer/js/config.js?v=1.0',
  '/mathe-trainer/js/save.js?v=1.0',
  '/mathe-trainer/js/ui.js?v=1.0',
  '/mathe-trainer/js/questions.js?v=1.0',
  '/mathe-trainer/js/game.js?v=1.0',
  '/mathe-trainer/js/utils.js?v=1.0',
  '/mathe-trainer/js/highscore.js?v=1.0',
  '/mathe-trainer/js/tickets.js?v=1.0',
  '/mathe-trainer/data/units_def.js?v=1.0',
  '/mathe-trainer/data/units.js?v=1.0',
  '/mathe-trainer/data/pct.js?v=1.0',
  '/mathe-trainer/data/time.js?v=1.0',
  '/mathe-trainer/data/geo.js?v=1.0',
  '/mathe-trainer/data/roman.js?v=1.0',
  '/mathe-trainer/data/pvs.js?v=1.0',
  '/mathe-trainer/data/mixed.js?v=1.0',
  '/mathe-trainer/data/alltag.js?v=1.0',
  '/mathe-trainer/data/brueche.js?v=1.0',
  '/mathe-trainer/icons/icon-192x192.png',
  '/mathe-trainer/icons/icon-512x512.png',
  '/mathe-trainer/manifest.json',
];

/* ── INSTALL: App-Shell cachen ─────────────────────────────── */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()) // sofort aktivieren
  );
});

/* ── ACTIVATE: alte Caches löschen ────────────────────────── */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== CACHE_NAME)
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

/* ── FETCH: Anfragen abfangen ──────────────────────────────── */
self.addEventListener('fetch', event => {
  const url = event.request.url;

  // API-Calls (Highscore, Tickets): immer Network-first
  // Offline → still scheitern (kein Cache für dynamische Daten)
  const isApi = API_PATTERNS.some(p => url.includes(p));
  if (isApi) {
    event.respondWith(fetch(event.request).catch(() => {
      return new Response(JSON.stringify({ ok: false, offline: true }),
        { headers: { 'Content-Type': 'application/json' } });
    }));
    return;
  }

  // App-Shell: Stale-While-Revalidate
  // → sofort aus Cache liefern, im Hintergrund aktualisieren
  event.respondWith(
    caches.open(CACHE_NAME).then(cache =>
      cache.match(event.request).then(cached => {
        const fetchPromise = fetch(event.request)
          .then(response => {
            if (response && response.status === 200) {
              cache.put(event.request, response.clone());
            }
            return response;
          })
          .catch(() => null);

        // Aus Cache liefern wenn vorhanden, sonst auf Netzwerk warten
        return cached || fetchPromise;
      })
    )
  );
});

/* ── UPDATE-NACHRICHT an alle Clients ──────────────────────── */
self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});
