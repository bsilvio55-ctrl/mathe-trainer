/* ui.js — Screens, Navigation, Home, Lernpass, Topic */

/* ── Screen Management ── */
function showScreen(name) {
  if (name === 'home' && isSpeedMode) { stopSpeedTimer(); isSpeedMode = false; document.getElementById('speed-ui').style.display = 'none'; }
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + name).classList.add('active');
  document.querySelectorAll('.nb').forEach(b => b.classList.remove('active'));
  const nb = document.getElementById('nav-' + name);
  if (nb) nb.classList.add('active');
  const nav = document.getElementById('bottom-nav');
  if (name === 'setup' || name === 'game') { nav.style.display = 'none'; }
  else { nav.style.display = 'flex'; }
  if (name === 'home')       refreshHome();
  if (name === 'lernpass')   refreshLernpass();
  if (name === 'topic')      refreshTopicScreen();
  if (name === 'highscore')  refreshHighscore();
}

/* ── Setup Screen ── */
let _selGender = 'm';
function selectGender(g) {
  _selGender = g;
  document.getElementById('gb-m').classList.toggle('sel', g === 'm');
  document.getElementById('gb-f').classList.toggle('sel', g === 'f');
}

(function initSetup() {
  const grid = document.getElementById('avatar-grid');
  let selAvatar = save.avatar || AVATARS[0];
  _selGender = save.gender || 'm';
  document.getElementById('gb-m').classList.toggle('sel', _selGender === 'm');
  document.getElementById('gb-f').classList.toggle('sel', _selGender === 'f');

  AVATARS.forEach(a => {
    const d = document.createElement('div');
    d.className = 'avatar-opt' + (a === selAvatar ? ' sel' : '');
    d.textContent = a;
    d.onclick = () => {
      selAvatar = a;
      grid.querySelectorAll('.avatar-opt').forEach(x => x.classList.remove('sel'));
      d.classList.add('sel');
    };
    grid.appendChild(d);
  });

  if (save.setup) {
    showScreen('home');
    document.getElementById('bottom-nav').style.display = 'flex';
    return;
  }

  document.getElementById('setup-go').onclick = () => {
    const nameVal = document.getElementById('setup-name').value.trim();
    if (!nameVal) {
      document.getElementById('setup-name').style.borderColor = 'var(--accent)';
      document.getElementById('setup-name').focus();
      return;
    }
    save.name = nameVal;
    save.avatar = selAvatar;
    save.gender = _selGender || 'm';
    save.setup = true;
    writeSave();
    document.getElementById('bottom-nav').style.display = 'flex';
    showScreen('home');
  };
  document.getElementById('setup-name').addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('setup-go').click();
  });
})();

/* ── Helpers ── */
function rnd(a,b){ return Math.floor(Math.random()*(b-a+1))+a; }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function clamp(v,mn,mx){ return Math.max(mn,Math.min(mx,v)); }

function topicDone(s, topicId) {
  const t = TOPICS.find(t => t.id === topicId);
  if (!t) return false;
  return t.stages.every(st => s.stages[st.id] && s.stages[st.id].done);
}

function getLevelInfo(pts) {
  const lv = getLevels();
  for (let i = 0; i < lv.length; i++) {
    if (pts < lv[i].max) return { ...lv[i], idx: i };
  }
  return { ...lv[lv.length-1], idx: lv.length-1 };
}

function getStageState(stageId) {
  return save.stages[stageId] || { done: false, correct: 0, wrong: 0, bestRun: 0 };
}

function stageUnlocked(topic, stageIdx) {
  if (stageIdx === 0) return true;
  const prevStage = topic.stages[stageIdx - 1];
  return getStageState(prevStage.id).done;
}

function stagesCompletedInTopic(topic) {
  return topic.stages.filter(s => getStageState(s.id).done).length;
}

function greeting() {
  const h = new Date().getHours();
  const f = save.gender === 'f';
  if (h < 12) return f ? 'Guten Morgen,' : 'Guten Morgen,';
  if (h < 17) return 'Hallo,';
  return 'Guten Abend,';
}
function genderWord(m, f) { return save.gender === 'f' ? f : m; }

function refreshHome() {
  const lv = getLevelInfo(save.pts);
  const prev = lv.idx > 0 ? getLevels()[lv.idx-1].max : 0;
  const pct = Math.min(100, Math.round((save.pts - prev) / (lv.max - prev) * 100));

  document.getElementById('home-avatar').textContent = save.avatar;
  document.getElementById('home-name').textContent = save.name;
  document.getElementById('home-greeting').textContent = greeting();
  document.getElementById('home-lv-name').textContent = lv.icon + ' ' + lv.name;
  document.getElementById('home-lv-pts').textContent = save.pts + ' / ' + lv.max + ' Pkt.';
  document.getElementById('home-lv-bar').style.width = pct + '%';
  document.getElementById('h-pts').textContent = save.pts;
  document.getElementById('h-correct').textContent = save.correct;
  document.getElementById('h-streak').textContent = save.bestStreak;

  const tl = document.getElementById('topic-list');
  tl.innerHTML = '';
  TOPICS.forEach(topic => {
    const done = stagesCompletedInTopic(topic);
    const total = topic.stages.length;
    const pct = Math.round(done / total * 100);
    const currentStageIdx = Math.min(done, total - 1);
    const currentStage = topic.stages[currentStageIdx];
    const stageLabel = done >= total ? '✅ Abgeschlossen!' : `Stufe ${done+1}/${total}: ${currentStage.name}`;

    const card = document.createElement('div');
    card.className = 'topic-card';
    card.innerHTML = `
      <div class="tc-top">
        <div class="tc-icon" style="background:${topic.gradient}">${topic.icon}</div>
        <div class="tc-info">
          <div class="tc-name">${topic.name}</div>
          <div class="tc-stage">${stageLabel}</div>
        </div>
        <div class="tc-pct" style="color:${topic.color}">${pct}%</div>
      </div>
      <div class="tc-bar-bg"><div class="tc-bar-fill" style="background:${topic.gradient};width:${pct}%"></div></div>
      <div class="tc-badges">
        ${topic.stages.map((st,i) => {
          const ss = getStageState(st.id);
          const cls = ss.done ? 'done' : (i === done ? 'active' : '');
          return `<div class="stage-dot ${cls}" title="${st.name}"></div>`;
        }).join('')}
      </div>
    `;
    card.onclick = () => openTopicScreen(topic);
    tl.appendChild(card);
  });
}

/* ══════════════════════════════════════════
   TOPIC SCREEN
══════════════════════════════════════════ */
let currentTopic = null;

function openTopicScreen(topic) {
  currentTopic = topic;
  showScreen('topic');
}

function refreshTopicScreen() {
  if (!currentTopic) return;
  const t = currentTopic;
  document.getElementById('topic-screen-title').textContent = t.name;
  document.getElementById('topic-pts').textContent = save.pts + ' Pkt.';

  const sc = document.getElementById('stage-cards');
  sc.innerHTML = '';

  t.stages.forEach((stage, idx) => {
    const unlocked = stageUnlocked(t, idx);
    const ss = getStageState(stage.id);
    const card = document.createElement('div');
    card.className = 'stage-card' + (unlocked ? '' : ' locked');

    let statusText, statusColor, bgStyle, borderStyle;
    if (ss.done) {
      statusText = '✅ Abgeschlossen';
      statusColor = 'var(--green)';
      bgStyle = 'background:rgba(82,214,138,.07)';
      borderStyle = 'border-color:rgba(82,214,138,.3)';
    } else if (unlocked) {
      statusText = '▶ Starten!';
      statusColor = 'var(--accent)';
      bgStyle = 'background:rgba(245,166,35,.06)';
      borderStyle = 'border-color:rgba(245,166,35,.25)';
    } else {
      statusText = '🔒 Gesperrt';
      statusColor = 'var(--text3)';
      bgStyle = 'background:var(--card)';
      borderStyle = 'border-color:var(--border)';
    }

    const numCorrect = ss.correct || 0;
    const numWrong = ss.wrong || 0;
    const runPct = ss.done ? Math.round(numCorrect / (numCorrect + numWrong) * 100) : 0;

    card.setAttribute('style', `${bgStyle};${borderStyle}`);
    card.innerHTML = `
      ${!unlocked ? '<div class="lock-icon">🔒</div>' : ''}
      <div class="sc-top">
        <div class="sc-num" style="background:${t.gradient};color:#fff">${idx+1}</div>
        <div class="sc-info">
          <div class="sc-name">${stage.name}</div>
          <div class="sc-desc">${stage.desc}</div>
        </div>
        <div class="sc-status" style="color:${statusColor}">${statusText}</div>
      </div>
      ${ss.done ? `
        <div class="sc-bar-bg"><div class="sc-bar-fill" style="background:${t.gradient};width:${runPct}%"></div></div>
        <div style="display:flex;gap:16px;margin-top:8px;font-size:11px;font-weight:700;color:var(--text3);flex-wrap:wrap">
          <span style="color:var(--green)">✓ ${numCorrect} richtig</span>
          <span style="color:var(--red)">✗ ${numWrong} falsch</span>
          <span style="color:var(--purple)">${runPct}% Trefferquote</span>
          ${ss.bestRun ? `<span style="color:var(--accent)">🏅 Rekord: ${ss.bestRun}</span>` : ''}
        </div>
        <div class="speed-badge-row">
          ${(() => {
            const hs = (save.speedHighscores && save.speedHighscores[stage.id]) ? save.speedHighscores[stage.id] : [];
            const best = hs[0];
            return best
              ? `<div class="speed-hs-chip">⚡ Bestzeit: ${fmtTime(best.ms)}</div>`
              : '<div class="speed-hs-chip" style="opacity:.5">⚡ Noch keine Speed-Zeit</div>';
          })()}
        </div>
      ` : (unlocked ? `
        <div style="font-size:12px;font-weight:700;color:var(--text3)">Ziel: ${stage.target} Aufgaben richtig lösen</div>
      ` : `<div style="font-size:12px;font-weight:700;color:var(--text3)">Schließe Stufe ${idx} ab, um diese freizuschalten.</div>`)}
    `;

    if (unlocked) {
      if (ss.done) {
        // Stufe abgeschlossen: normaler Restart + Speed-Button
        card.onclick = () => startGame(t, stage, idx);
        const speedBtn = document.createElement('button');
        speedBtn.style.cssText = 'margin-top:10px;width:100%;background:linear-gradient(135deg,var(--accent),#ff9f43);border:none;border-radius:var(--r-sm);color:#fff;font-family:var(--fh);font-size:15px;font-weight:800;padding:13px;cursor:pointer';
        speedBtn.textContent = '⚡ Speed-Runde starten';
        speedBtn.onclick = (e) => { e.stopPropagation(); startSpeedMode(t, stage, idx); };
        card.appendChild(speedBtn);
      } else {
        card.onclick = () => startGame(t, stage, idx);
      }
    }
    sc.appendChild(card);
  });
}

/* ══════════════════════════════════════════
   LERNPASS
══════════════════════════════════════════ */
function refreshLernpass() {
  const lv = getLevelInfo(save.pts);
  const acc = save.total > 0 ? Math.round(save.correct / save.total * 100) : 0;
  const container = document.getElementById('lp-content');

  // Overall accuracy trend (last 20)
  const last20 = save.history.slice(-20);
  const recentAcc = last20.length ? Math.round(last20.filter(x=>x).length / last20.length * 100) : 0;

  container.innerHTML = `
    <div class="lp-profile-card">
      <div class="lp-prof-row">
        <div class="lp-avatar">${save.avatar}</div>
        <div>
          <div class="lp-name">${save.name}</div>
          <div class="lp-level">${lv.icon} ${lv.name}</div>
        </div>
      </div>
      <div class="lp-grid">
        <div class="lp-mini"><div class="lmv" style="color:var(--accent)">${save.pts}</div><div class="lml">Punkte</div></div>
        <div class="lp-mini"><div class="lmv" style="color:var(--green)">${save.correct}</div><div class="lml">Richtig</div></div>
        <div class="lp-mini"><div class="lmv" style="color:var(--purple)">${acc}%</div><div class="lml">Gesamt-Quote</div></div>
        <div class="lp-mini"><div class="lmv" style="color:var(--teal)">${recentAcc}%</div><div class="lml">Letzte 20</div></div>
      </div>
    </div>
  `;

  // Topic details
  TOPICS.forEach(topic => {
    const done = stagesCompletedInTopic(topic);
    const total = topic.stages.length;
    const pct = Math.round(done / total * 100);
    const div = document.createElement('div');
    div.className = 'lp-topic';
    div.innerHTML = `
      <div class="lp-topic-head">
        <div class="lp-topic-icon" style="background:${topic.gradient}">${topic.icon}</div>
        <div style="flex:1">
          <div class="lp-topic-title">${topic.name}</div>
          <div class="lp-topic-sub">${done}/${total} Stufen · ${pct}% abgeschlossen</div>
        </div>
        <button onclick="confirmResetTopic('${topic.id}')" title="Kategorie zurücksetzen" style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:8px;color:var(--text3);font-size:11px;font-weight:800;padding:5px 9px;cursor:pointer;flex-shrink:0;transition:all .15s;white-space:nowrap" onmouseover="this.style.color='var(--text)';this.style.borderColor='rgba(255,255,255,.3)'" onmouseout="this.style.color='var(--text3)';this.style.borderColor='rgba(255,255,255,.12)'">↺ Zurücksetzen</button>
      </div>
      <div class="stages-list">
        ${topic.stages.map((st, idx) => {
          const ss = getStageState(st.id);
          const unlocked = stageUnlocked(topic, idx);
          let cls = ss.done ? 'done' : (unlocked ? 'current' : 'locked');
          let icon = ss.done ? '✅' : (unlocked ? '▶' : '🔒');
          let progText = '';
          let progClass = cls === 'done' ? 'done' : cls === 'current' ? 'cur' : 'lock';
          if (ss.done) {
            const a = ss.correct + ss.wrong;
            progText = a > 0 ? Math.round(ss.correct/a*100)+'% Trefferquote' : 'Fertig';
          } else if (unlocked) {
            progText = 'Aktuell';
          } else {
            progText = 'Gesperrt';
          }
          return `
            <div class="stage-row ${cls}">
              <div class="sr-icon">${icon}</div>
              <div class="sr-info">
                <div class="sr-name">${st.name}</div>
                <div class="sr-desc">${st.desc}</div>
              </div>
              <div class="sr-prog ${progClass}">${progText}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    container.appendChild(div);
  });

  // Achievements
  const achDiv = document.createElement('div');
  achDiv.className = 'ach-section';
  const unlocked = save.achievements || [];
  achDiv.innerHTML = `
    <div class="ach-head">🏆 Errungenschaften (${unlocked.length}/${ACHIEVEMENTS.length})</div>
    <div class="ach-grid">
      ${ACHIEVEMENTS.map(a => `
        <div class="ach-item ${unlocked.includes(a.id) ? 'unlocked' : ''}">
          <div class="ach-emoji">${a.icon}</div>
          <div class="ach-lbl">${a.name}</div>
        </div>
      `).join('')}
    </div>
  `;
  container.appendChild(achDiv);

  // History dots
  const histDiv = document.createElement('div');
  histDiv.className = 'hist-section';
  const last30 = save.history.slice(-30);
  histDiv.innerHTML = `
    <div class="hist-head">Letzte 30 Antworten</div>
    <div class="hist-dots">
      ${last30.length ? last30.map(h => `<div class="hdot ${h?'ok':'bad'}"></div>`).join('') : '<span style="font-size:12px;color:var(--text3);font-weight:600">Noch keine Aufgaben gelöst.</span>'}
    </div>
  `;
  container.appendChild(histDiv);

  // Wochenstatistik
  container.appendChild(buildWeekStats());
}

function buildWeekStats() {
  const div = document.createElement('div');
  div.className = 'stat-section';

  // Letzte 7 Tage aus save.dailyStats lesen
  const stats = save.dailyStats || {};
  const days = ['Mo','Di','Mi','Do','Fr','Sa','So'];
  const today = new Date();
  const dayData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0,10);
    const dow = days[(d.getDay()+6)%7];
    dayData.push({ lbl: dow, val: stats[key] || 0 });
  }
  const maxVal = Math.max(...dayData.map(d=>d.val), 1);

  const totalWeek = dayData.reduce((s,d)=>s+d.val,0);
  const activeDays = dayData.filter(d=>d.val>0).length;
  const bestDay = Math.max(...dayData.map(d=>d.val));

  // Wochenbeste Streak (aus save)
  const colors = ['#a78bfa','#44a0fb','#4ecdc4','#52d68a','#f5a623','#ff6b6b','#f472b6'];

  div.innerHTML = `
    <div class="stat-section-title">📊 Diese Woche</div>
    <div class="week-bars">
      ${dayData.map((d,i) => {
        const h = Math.round((d.val / maxVal) * 100);
        return `<div class="week-bar-wrap">
          <div class="week-bar-val">${d.val > 0 ? d.val : ''}</div>
          <div class="week-bar-bg">
            <div class="week-bar-fill" style="height:${h}%;background:${colors[i]}"></div>
          </div>
          <div class="week-bar-lbl">${d.lbl}</div>
        </div>`;
      }).join('')}
    </div>
    <div class="stat-row-small">
      <div class="stat-chip"><div class="sv" style="color:var(--purple)">${totalWeek}</div><div class="sl">Aufgaben diese Woche</div></div>
      <div class="stat-chip"><div class="sv" style="color:var(--teal)">${activeDays}/7</div><div class="sl">Aktive Tage</div></div>
      <div class="stat-chip"><div class="sv" style="color:var(--accent)">${bestDay}</div><div class="sl">Bester Tag</div></div>
      <div class="stat-chip"><div class="sv" style="color:var(--green)">${save.bestStreak||0}</div><div class="sl">Beste Serie</div></div>
    </div>
    ${buildWeaknessSection()}
  `;
  return div;
}

function buildWeaknessSection() {
  const wt = save.weakTypes || {};
  const types = Object.keys(wt).filter(t => wt[t].wrong > 0);
  if (!types.length) return '';

  // Berechne Fehlerrate pro Typ
  const sorted = types.map(t => ({
    type: t,
    rate: wt[t].wrong / (wt[t].correct + wt[t].wrong),
    wrong: wt[t].wrong,
    total: wt[t].correct + wt[t].wrong,
  })).filter(x => x.total >= 3).sort((a,b) => b.rate - a.rate).slice(0,4);

  if (!sorted.length) return '';

  const badgeMap = {
    // Grundrechnen
    add:'Addition', add_easy:'Addition (leicht)', sub:'Subtraktion', sub_easy:'Subtraktion (leicht)',
    mul:'Multiplikation', div:'Division', missing:'Lückenaufgabe', missing_easy:'Lücke (leicht)',
    compare:'Größenvergleich', sort_numbers:'Zahlen sortieren',
    // Punkt vor Strich
    pvs_simple:'P.v.S. Basis', pvs2:'P.v.S. Kombiniert', pvs3:'P.v.S. Komplex',
    pvs_missing:'P.v.S. Lücke', pvs_word:'P.v.S. Sachaufgabe',
    // Einheiten
    unit_length:'Längenmaße', unit_weight:'Gewicht', unit_volume:'Volumen',
    unit_time:'Zeit-Einheiten', unit_data:'Datenmengen', unit_word:'Einheiten-Sachaufgabe',
    unit_compare:'Einheiten vergleichen', unit_conv:'Einheiten umrechnen', sort_units:'Einheiten sortieren',
    // Prozent
    pct_basic:'Prozent Grundlagen', pct_key:'Prozent Schlüsselwerte', pct_split:'Prozent zerlegen',
    pct_reverse:'Prozent rückwärts', pct_real:'Prozent im Alltag', pct_change:'Prozent Änderung',
    pct_trap:'Prozent Denkfallen',
    // Zeit
    time_read:'Uhrzeit ablesen', time_minutes:'Minuten zählen',
    time_span:'Zeitspannen', time_arrive:'Ankunftszeit', time_word:'Zeit-Sachaufgabe',
    // Geometrie
    geo_peri_rect:'Umfang Viereck', geo_area_rect:'Fläche Viereck',
    geo_triangle:'Dreieck', geo_combined:'Kombi-Formen', geo_word:'Geo-Sachaufgabe',
    // Römische Zahlen
    roman_single:'Röm. Grundzeichen', roman_easy:'Röm. Einfach', roman_sub:'Röm. Subtraktionsregel',
    roman_medium:'Röm. Mittelstufe', roman_hard:'Röm. Großzahlen',
    // Alltag
    alltag_home:'Haushalt', alltag_craft:'Handwerk', alltag_family:'Familie & Freizeit',
    // Brüche
    bruch_basic:'Brüche verstehen', bruch_alltag:'Brüche im Alltag',
    bruch_calc:'Brüche berechnen', bruch_komplex:'Brüche komplex',
  };

  // Verwandte Typen für "Üben"-Session (ähnliche Aufgaben zusätzlich einmischen)
  const relatedTypes = {
    add:['add','sub','missing'], add_easy:['add_easy','sub_easy','missing_easy'],
    sub:['sub','add','missing'], sub_easy:['sub_easy','add_easy'],
    mul:['mul','div'], div:['div','mul'],
    missing:['missing','add','sub'], missing_easy:['missing_easy','add_easy','sub_easy'],
    pvs_simple:['pvs_simple','pvs2'], pvs2:['pvs2','pvs_simple','pvs3'],
    pvs3:['pvs3','pvs2','pvs_missing'], pvs_missing:['pvs_missing','pvs3'],
    unit_length:['unit_length','unit_word'], unit_weight:['unit_weight','unit_word'],
    unit_volume:['unit_volume','unit_word'], unit_time:['unit_time','time_span'],
    unit_data:['unit_data','unit_word'], unit_conv:['unit_conv','unit_compare'],
    unit_compare:['unit_compare','unit_conv'], unit_word:['unit_word','unit_conv'],
    pct_basic:['pct_basic','pct_key'], pct_key:['pct_key','pct_basic','pct_split'],
    pct_split:['pct_split','pct_key','pct_real'], pct_reverse:['pct_reverse','pct_real'],
    pct_real:['pct_real','pct_split'], pct_change:['pct_change','pct_real'],
    time_read:['time_read','time_minutes'], time_minutes:['time_minutes','time_read','time_span'],
    time_span:['time_span','time_arrive'], time_arrive:['time_arrive','time_span'],
    geo_peri_rect:['geo_peri_rect','geo_area_rect'], geo_area_rect:['geo_area_rect','geo_peri_rect'],
    geo_triangle:['geo_triangle','geo_area_rect'], geo_combined:['geo_combined','geo_triangle'],
    roman_single:['roman_single','roman_easy'], roman_easy:['roman_easy','roman_sub'],
    roman_sub:['roman_sub','roman_medium'], roman_medium:['roman_medium','roman_hard'],
    bruch_basic:['bruch_basic','bruch_alltag'], bruch_alltag:['bruch_alltag','bruch_calc'],
    bruch_calc:['bruch_calc','bruch_komplex'], bruch_komplex:['bruch_komplex','bruch_calc'],
    alltag_home:['alltag_home','alltag_craft'], alltag_craft:['alltag_craft','alltag_family'],
  };

  return `
    <div style="margin-top:14px">
      <div class="stat-section-title">⚠️ Deine Schwächen</div>
      <div style="display:flex;flex-direction:column;gap:6px">
        ${sorted.map(x => `
          <div style="background:var(--bg3);border-radius:10px;padding:9px 12px;display:flex;align-items:center;gap:10px;border-left:3px solid var(--red)">
            <div style="flex:1">
              <div style="font-size:13px;font-weight:800;color:var(--text)">${badgeMap[x.type]||x.type}</div>
              <div style="font-size:11px;font-weight:600;color:var(--text3)">${x.wrong} von ${x.total} falsch</div>
            </div>
            <div style="font-family:var(--fh);font-size:18px;font-weight:900;color:var(--red);margin-right:8px">${Math.round(x.rate*100)}%</div>
            <button onclick="startWeaknessSession('${x.type}')" style="background:rgba(167,139,250,.15);border:1px solid rgba(167,139,250,.35);border-radius:8px;color:var(--purple);font-size:12px;font-weight:800;padding:6px 10px;cursor:pointer;white-space:nowrap;flex-shrink:0">▶ Üben</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/* ── THEME TOGGLE ── */
function toggleTheme() {
  const isLight = document.body.classList.toggle('light-mode');
  save.lightMode = isLight;
  writeSave();
  document.getElementById('theme-toggle').textContent = isLight ? '☀️' : '🌙';
}

function applyTheme() {
  if (save.lightMode) {
    document.body.classList.add('light-mode');
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = '☀️';
  }
}

