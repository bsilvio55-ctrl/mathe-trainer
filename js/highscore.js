/* highscore.js — Globales Highscore-System */

const HS_API = 'highscore/highscore.php';
const HS_SUBMIT_INTERVAL = 60000;
let hsLastSubmit = 0;

/* ── Score an Server senden ── */
function submitGlobalScore() {
  const now = Date.now();
  if (now - hsLastSubmit < HS_SUBMIT_INTERVAL) return;
  if (!save || !save.setup || !save.name) return;
  hsLastSubmit = now;

  const lv  = getLevelInfo(save.pts);
  const acc = save.total > 0 ? Math.round(save.correct / save.total * 100) : 0;

  // speedTimes: beste Zeit pro Kategorie (topic.id)
  const speedTimes = {};
  if (save.speedHighscores) {
    Object.entries(save.speedHighscores).forEach(([stageId, scores]) => {
      if (!scores || !scores.length) return;
      const best = scores[0].ms;
      // stageId hat Format "basic_1", "units_3" usw. — wir nehmen den Topic-Teil
      const topicId = stageId.replace(/_\d+$/, '');
      if (!speedTimes[topicId] || best < speedTimes[topicId]) {
        speedTimes[topicId] = best;
      }
    });
  }

  // Beste Einzelzeit für Abwärtskompatibilität
  let bestSpeedMs = null, bestSpeedStage = '';
  if (Object.keys(speedTimes).length > 0) {
    bestSpeedMs    = Math.min(...Object.values(speedTimes));
    bestSpeedStage = Object.entries(speedTimes).find(([,v]) => v === bestSpeedMs)?.[0] || '';
  }

  const payload = {
    name:       save.name,
    avatar:     save.avatar,
    gender:     save.gender,
    pts:        save.pts,
    correct:    save.correct,
    total:      save.total,
    acc,
    bestStreak: save.bestStreak,
    levelName:  lv.name,
    levelIcon:  lv.icon,
    levelIdx:   lv.idx,
    stagesDone: save.stagesDone || 0,
    speedTimes,
    speedMs:    bestSpeedMs,
    speedStage: bestSpeedStage,
  };

  fetch(HS_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'submit', data: payload }),
  }).catch(() => {});
}

/* ── Highscore-Screen laden ── */
let ghsCurrentTab = 'pts'; // 'pts' | 'acc' | 'speed'

function refreshHighscore() {
  const container = document.getElementById('ghs-content');
  container.innerHTML = `
    <div class="ghs-hero">
      <div class="ghs-hero-title">🏆 Highscores</div>
      <div class="ghs-season-info" id="ghs-season-info">⏳ Lade Saison-Info …</div>
    </div>
    <div class="ghs-tabs">
      <button class="ghs-tab ${ghsCurrentTab==='pts'?'active':''}" onclick="ghsSetTab('pts')">🏅 Punkte</button>
      <button class="ghs-tab ${ghsCurrentTab==='acc'?'active':''}" onclick="ghsSetTab('acc')">🎯 Trefferquote</button>
      <button class="ghs-tab ${ghsCurrentTab==='speed'?'active':''}" onclick="ghsSetTab('speed')">⚡ Speed</button>
    </div>
    <div class="ghs-list" id="ghs-list">
      <div class="ghs-loading">⏳ Lade Rangliste …</div>
    </div>
    <div class="ghs-updated" id="ghs-updated"></div>
  `;
  loadGhsData(ghsCurrentTab);
}

function ghsSetTab(tab) {
  ghsCurrentTab = tab;
  refreshHighscore();
}

function loadGhsData(sortBy) {
  if (sortBy === 'speed') {
    fetch(HS_API + '?action=speed')
      .then(r => r.json())
      .then(data => renderSpeedList(data))
      .catch(() => {
        const el = document.getElementById('ghs-list');
        if (el) el.innerHTML = '<div class="ghs-empty">⚠️ Rangliste konnte nicht geladen werden.</div>';
      });
  } else {
    fetch(HS_API + '?action=list&sort=' + sortBy + '&limit=50')
      .then(r => r.json())
      .then(data => renderGhsList(data, sortBy))
      .catch(() => {
        const el = document.getElementById('ghs-list');
        if (el) el.innerHTML = '<div class="ghs-empty">⚠️ Rangliste konnte nicht geladen werden.</div>';
      });
  }
}

/* ── Speed-Tab: Top 3 pro Kategorie ── */
function renderSpeedList(data) {
  const list = document.getElementById('ghs-list');
  if (!list) return;

  // Saison-Info auch im Speed-Tab anzeigen
  const seasonEl = document.getElementById('ghs-season-info');
  if (seasonEl && data.season) {
    seasonEl.textContent = `🔄 Saison: ${data.season.label} · Reset am ${data.season.resetDate}`;
  }

  const topics = data.topics || {};
  const myName = save && save.name ? save.name : null;
  const rankIcons = ['🥇','🥈','🥉'];

  if (Object.keys(topics).length === 0) {
    list.innerHTML = '<div class="ghs-empty">⚡ Noch keine Speed-Zeiten vorhanden.<br>Schließe eine Stufe ab und starte eine Speed-Runde!</div>';
    return;
  }

  list.innerHTML = Object.entries(topics).map(([topicId, topicData]) => {
    const rows = topicData.top3.map((e, i) => {
      const isMe = myName && e.name === myName;
      return `
        <div class="ghs-speed-row ${isMe ? 'me' : ''}">
          <div class="ghs-rank ${i===0?'r1':i===1?'r2':i===2?'r3':''}">${rankIcons[i]}</div>
          <div class="ghs-avatar">${e.avatar || '🧑'}</div>
          <div class="ghs-info">
            <div class="ghs-name">${escHtml(e.name)}${isMe ? '<span class="ghs-me-badge">Du</span>' : ''}</div>
          </div>
          <div class="ghs-speed-time">⚡ ${fmtTime(e.ms)}</div>
        </div>`;
    }).join('');

    return `
      <div class="ghs-speed-topic">
        <div class="ghs-speed-topic-label">${escHtml(topicData.label)}</div>
        ${rows}
      </div>`;
  }).join('');
}

function renderGhsList(data, sortBy) {
  const list = document.getElementById('ghs-list');
  const upd  = document.getElementById('ghs-updated');
  if (!list) return;

  const entries = data.scores || [];
  const updated = data.updated || '';
  const season  = data.season  || null;

  // Saison-Info oben prominent anzeigen
  const seasonEl = document.getElementById('ghs-season-info');
  if (seasonEl && season) {
    seasonEl.textContent = `🔄 Saison: ${season.label} · Reset am ${season.resetDate}`;
  }
  // Stand unten klein
  if (upd && updated) upd.textContent = 'Stand: ' + updated;

  if (entries.length === 0) {
    list.innerHTML = '<div class="ghs-empty">📭 Noch keine Einträge.<br>Spiel ein paar Runden und sei der Erste!</div>';
    return;
  }

  const myName = save && save.name ? save.name : null;
  const rankIcons = ['🥇','🥈','🥉'];
  const rankClasses = ['r1','r2','r3'];

  list.innerHTML = entries.map((e, i) => {
    const isMe = myName && e.name === myName;
    const rank = i < 3 ? rankIcons[i] : (i + 1) + '.';
    const rankCls = i < 3 ? rankClasses[i] : '';

    let rightHtml = '';
    if (sortBy === 'pts') {
      rightHtml = `<div class="ghs-pts">${e.pts}</div><div class="ghs-acc">${e.acc}% Treffer</div>`;
    } else if (sortBy === 'acc') {
      rightHtml = `<div class="ghs-pts" style="color:var(--green)">${e.acc}%</div><div class="ghs-acc">${e.pts} Pkt.</div>`;
    }

    return `
      <div class="ghs-row ${isMe ? 'me' : ''}">
        <div class="ghs-rank ${rankCls}">${rank}</div>
        <div class="ghs-avatar">${e.avatar || '🧑'}</div>
        <div class="ghs-info">
          <div class="ghs-name">${escHtml(e.name)}${isMe ? '<span class="ghs-me-badge">Du</span>' : ''}</div>
          <div class="ghs-level">${e.levelIcon || ''} ${escHtml(e.levelName || '')}</div>
        </div>
        <div class="ghs-right">${rightHtml}</div>
      </div>`;
  }).join('');
}

function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function hsAutoSubmit() {
  submitGlobalScore();
}
