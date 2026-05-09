/* tickets.js — Fehler-Ticket-System (manuell + automatisch) */

const TICKETS_API = 'tickets/tickets.php';

/* ══ HILFSFUNKTION: aktuellen Spielzustand erfassen ══════════ */
function getGameStateSnapshot() {
  if (!gameSession || !gameSession.currentQ) return {};
  const q   = gameSession.currentQ;
  const s   = gameSession;
  return {
    topic:    s.topic?.name    || '',
    stage:    s.stage?.name    || '',
    question: q.text           || '',
    answer:   String(q.answer  ?? ''),
    format:   q.format         || '',
    stufe:    q.stufe          || 0,
  };
}

/* ══ MANUELLES TICKET ════════════════════════════════════════ */
function openTicket() {
  const overlay = document.getElementById('ticket-overlay');
  const textarea = document.getElementById('ticket-desc');
  if (!overlay) return;
  textarea.value = '';
  document.getElementById('ticket-chars').textContent = '0';
  document.getElementById('ticket-send-btn').disabled = false;
  document.getElementById('ticket-send-btn').textContent = '🐛 Senden';
  overlay.style.display = 'flex';
  setTimeout(() => textarea.focus(), 50);
}

function closeTicket() {
  const overlay = document.getElementById('ticket-overlay');
  if (overlay) overlay.style.display = 'none';
}

// Zeichenzähler
document.addEventListener('DOMContentLoaded', () => {
  const ta = document.getElementById('ticket-desc');
  if (ta) {
    ta.addEventListener('input', () => {
      document.getElementById('ticket-chars').textContent = ta.value.length;
    });
  }
});

async function submitTicket() {
  const desc = document.getElementById('ticket-desc')?.value?.trim();
  const btn  = document.getElementById('ticket-send-btn');

  if (!desc) {
    document.getElementById('ticket-desc').style.borderColor = 'var(--red)';
    setTimeout(() => document.getElementById('ticket-desc').style.borderColor = '', 1000);
    return;
  }

  btn.disabled = true;
  btn.textContent = '⏳ Sende …';

  const payload = {
    action: 'submit',
    data: {
      type:        'manual',
      description: desc,
      gameState:   getGameStateSnapshot(),
    }
  };

  try {
    const r = await fetch(TICKETS_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await r.json();
    if (data.ok) {
      btn.textContent = '✅ Gesendet!';
      setTimeout(() => closeTicket(), 1200);
    } else {
      throw new Error('Server error');
    }
  } catch(e) {
    btn.disabled = false;
    btn.textContent = '⚠️ Fehler — nochmal versuchen';
    setTimeout(() => {
      btn.textContent = '🐛 Senden';
    }, 2000);
  }
}

/* ══ AUTOMATISCHES FEHLER-LOGGING ════════════════════════════ */
// Fängt ungefangene JS-Fehler ab und loggt sie als Auto-Ticket
// Throttle: max 1 Auto-Ticket pro 30 Sekunden, um Spam zu vermeiden
let _lastAutoTicket = 0;
const AUTO_TICKET_THROTTLE = 30000;

async function sendAutoTicket(message, source, line, col) {
  const now = Date.now();
  if (now - _lastAutoTicket < AUTO_TICKET_THROTTLE) return;
  _lastAutoTicket = now;

  const payload = {
    action: 'submit',
    data: {
      type:        'auto',
      description: 'Automatisch erkannter JS-Fehler',
      gameState:   getGameStateSnapshot(),
      errorInfo: {
        message: String(message).slice(0, 500),
        source:  String(source  || '').slice(0, 200),
        line:    line  || 0,
        col:     col   || 0,
      },
    }
  };

  try {
    await fetch(TICKETS_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch(_) {
    // Fehler beim Fehler-Logging ignorieren
  }
}

window.onerror = (message, source, lineno, colno) => {
  // Nur App-eigene Fehler loggen, keine Drittanbieter (CDN etc.)
  if (source && (source.includes('youtube') || source.includes('google') || source.includes('extension'))) return false;
  sendAutoTicket(message, source, lineno, colno);
  return false; // Fehler nicht unterdrücken
};

window.addEventListener('unhandledrejection', (e) => {
  const msg = e.reason?.message || String(e.reason) || 'Unhandled Promise Rejection';
  sendAutoTicket(msg, 'Promise', 0, 0);
});
