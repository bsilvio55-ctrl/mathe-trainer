/* utils.js — Errungenschaften, Toast, Konfetti, Reset, Init */
/* ── ACHIEVEMENTS ── */
function checkAchievements() {
  if (!save.achievements) save.achievements = [];
  let legendJustUnlocked = false;
  ACHIEVEMENTS.forEach(a => {
    if (!save.achievements.includes(a.id) && a.check(save)) {
      save.achievements.push(a.id);
      if (a.id === 'legend') {
        legendJustUnlocked = true;
      } else {
        setTimeout(() => showToast('🏆', 'Neue Errungenschaft!', a.icon + ' ' + a.name), 1400);
      }
    }
  });
  // Legend-Achievement: Urkunden-Meldung anzeigen (mit Verzögerung damit StageComplete zuerst)
  if (legendJustUnlocked) {
    setTimeout(() => showLegendOverlay(), 2200);
  }
}

function showLegendOverlay() {
  const overlay = document.getElementById('legend-overlay');
  if (!overlay) return;
  overlay.style.display = 'flex';
}

function closeLegendOverlay() {
  const overlay = document.getElementById('legend-overlay');
  if (overlay) overlay.style.display = 'none';
}

function downloadUrkunde() {
  // Daten sammeln
  const name    = save.name    || 'Unbekannt';
  const avatar  = save.avatar  || '🧑';
  const date    = new Date().toLocaleDateString('de-DE', { day:'2-digit', month:'long', year:'numeric' });
  const pts     = save.pts     || 0;
  const total   = save.total   || 0;
  const correct = save.correct || 0;
  const acc     = total > 0 ? Math.round(correct / total * 100) : 0;

  // Kategorien mit Trefferquote sammeln
  const topicRows = TOPICS.map(t => {
    const stageData = t.stages.map(st => {
      const ss = save.stages[st.id] || {};
      const tot = (ss.correct||0) + (ss.wrong||0);
      const ac  = tot > 0 ? Math.round((ss.correct||0)/tot*100) : 0;
      return { name: st.name, done: ss.done||false, acc: ac };
    });
    const allDone = stageData.every(s => s.done);
    const avgAcc  = stageData.length > 0
      ? Math.round(stageData.reduce((s,x) => s + x.acc, 0) / stageData.length)
      : 0;
    return { icon: t.icon, name: t.name, done: allDone, acc: avgAcc };
  });

  // Speed-Bestzeiten
  const speedEntries = Object.entries(save.speedHighscores || {}).map(([key, list]) => {
    if (!list || !list[0]) return null;
    const topicId = key.replace(/_\d+$/, '');
    const topic   = TOPICS.find(t => t.id === topicId);
    return { label: topic ? topic.name : key, ms: list[0].ms };
  }).filter(Boolean);

  // URL mit Parametern aufbauen und öffnen
  const params = new URLSearchParams({
    name, avatar, date,
    pts, acc,
    topics:  JSON.stringify(topicRows),
    speeds:  JSON.stringify(speedEntries),
  });
  window.open('urkunde.html?' + params.toString(), '_blank');
}

/* ── TOAST ── */
function showToast(emoji, title, msg) {
  const t = document.getElementById('toast');
  document.getElementById('t-emoji').textContent = emoji;
  document.getElementById('t-title').textContent = title;
  document.getElementById('t-msg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => { t.classList.remove('show'); t.style.display = 'none'; setTimeout(() => t.style.display = '', 50); }, 3000);
}

/* ── CONFETTI ── */
function triggerConfetti(big) {
  const canvas = document.getElementById('confetti-c');
  canvas.style.display = 'block';
  // Konfetti auf App-Breite begrenzen (max quadratisch wie der Body)
  const appW = Math.min(window.innerWidth, window.innerHeight);
  canvas.width = appW;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const cols = ['#f5a623','#ff6b6b','#4ecdc4','#a78bfa','#52d68a','#44a0fb','#fff'];
  const count = big ? 100 : 50;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: big ? -20 : Math.random() * canvas.height * 0.5,
    vx: (Math.random() - 0.5) * 5,
    vy: Math.random() * 4 + 2,
    color: pick(cols),
    size: Math.random() * 9 + 4,
    rot: Math.random() * 360,
    spin: (Math.random() - 0.5) * 10,
    shape: Math.random() > 0.5 ? 'rect' : 'circle',
  }));
  let f = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += p.spin; p.vy += 0.07;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect') ctx.fillRect(-p.size/2, -p.size/4, p.size, p.size/2);
      else { ctx.beginPath(); ctx.arc(0,0,p.size/2,0,Math.PI*2); ctx.fill(); }
      ctx.restore();
    });
    f++;
    if (f < (big ? 130 : 80)) requestAnimationFrame(draw);
    else { ctx.clearRect(0,0,canvas.width,canvas.height); canvas.style.display = 'none'; }
  }
  draw();
}

/* ── KATEGORIE NEU STARTEN ── */
function confirmResetTopic(topicId) {
  const topic = TOPICS.find(t => t.id === topicId);
  if (!topic) return;
  const ok = confirm(`"${topic.name}" wirklich neu starten?\n\nAlle Stufen dieser Kategorie werden zurückgesetzt. Punkte und Errungenschaften bleiben erhalten.`);
  if (ok) resetTopic(topicId);
}

function resetTopic(topicId) {
  const topic = TOPICS.find(t => t.id === topicId);
  if (!topic) return;
  topic.stages.forEach(st => {
    if (save.stages[st.id]) delete save.stages[st.id];
  });
  writeSave();
  buildLernpass();
  showToast('🔄', 'Neu gestartet', topic.name + ' wurde zurückgesetzt.');
}

/* ── SCHWÄCHEN-ÜBUNGS-SESSION ── */
function startWeaknessSession(typeKey) {
  // Typen für diese Session: Haupttyp + verwandte
  const related = (typeof relatedTypes !== 'undefined' && relatedTypes[typeKey])
    ? relatedTypes[typeKey]
    : [typeKey];

  // Pseudo-Stage für die Session
  const pseudoStage = {
    id:     'weakness_' + typeKey,
    name:   'Schwächen üben',
    desc:   'Gezielte Wiederholung',
    target: 10,
    types:  related,
  };

  // Pseudo-Topic
  const pseudoTopic = {
    id:   'weakness',
    name: 'Schwächen üben',
    icon: '🎯',
    color: '#a78bfa',
    gradient: 'linear-gradient(135deg,#a78bfa,#f5a623)',
    stages: [pseudoStage],
  };

  // Session starten — nach Abschluss Schwächepunkt prüfen
  gameSession = {
    topic:        pseudoTopic,
    stage:        pseudoStage,
    stageIdx:     0,
    score:        0,
    correct:      0,
    wrong:        0,
    answered:     false,
    hingewiesen:  false,
    wrongQueue:   [],
    isSpeed:      false,
    isWeakness:   true,
    weaknessType: typeKey,
  };

  showScreen('game');
  document.getElementById('g-cat').textContent = '🎯 ' + pseudoTopic.name;
  nextQuestion();
}

/* ── APP TEILEN ── */
async function shareApp() {
  const url  = 'https://webhostjobsuche.bplaced.net/mathe-trainer/index.html';
  const text = 'Schau mal, ich spiele Mathe-Trainer! Kannst du mich schlagen? 🏆';
  const btn  = document.getElementById('share-btn');

  if (navigator.share) {
    // Handy: natives System-Teilen-Menü
    try {
      await navigator.share({ title: 'Mathe-Trainer', text, url });
    } catch(e) {
      // Nutzer hat abgebrochen — kein Fehler anzeigen
    }
  } else {
    // PC: Link in Zwischenablage kopieren
    try {
      await navigator.clipboard.writeText(url);
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = '✅ Link kopiert!';
        btn.style.color = 'var(--green)';
        btn.style.borderColor = 'rgba(82,214,138,.4)';
        setTimeout(() => {
          btn.textContent = orig;
          btn.style.color = '';
          btn.style.borderColor = '';
        }, 2000);
      }
    } catch(e) {
      // Fallback: manuell kopieren
      prompt('Link zum Kopieren:', url);
    }
  }
}

/* ── RESET ── */
function resetAll() {
  save = defaultSave();
  writeSave();
  showScreen('setup');
}

/* ── INIT ── */
if (!save.setup) {
  document.getElementById('bottom-nav').style.display = 'none';
}
applyTheme();
