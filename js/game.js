/* game.js — Spiellogik, Rendering, Speed-Modus */
let gameSession = null;

function startGame(topic, stage, stageIdx) {
  gameSession = {
    topic, stage, stageIdx,
    correct: 0, wrong: 0,
    answered: false,
    currentQ: null,
    stageColor: topic.gradient,
    wrongQueue: [],      // falsch beantwortete Aufgaben zum Wiederholen
    repeatCount: 0,      // wie oft wurde eine Wiederholung eingestreut
    sinceLastRepeat: 0,  // Aufgaben seit letzter Wiederholung
    isRepeat: false,     // ist die aktuelle Aufgabe eine Wiederholung?
  };

  recentQs.length = 0;
  document.getElementById('g-cat').textContent = `${topic.name} · ${stage.name}`;
  document.getElementById('g-pts').textContent = save.pts;
  document.getElementById('g-back').onclick = () => {
    if (confirm('Abbrechen? Fortschritt dieser Runde geht verloren.')) {
      if (isSpeedMode) stopSpeedTimer();
      showScreen('topic');
    }
  };
  // Beenden-Button: Fortschritt speichern und zur Übersicht
  document.getElementById('g-quit-btn').style.display = '';

  document.getElementById('stage-prog-fill').style.background = topic.gradient;

  showScreen('game');
  nextQuestion();
}

// Beenden & speichern — Fortschritt der laufenden Runde bleibt erhalten
function quitGame() {
  if (isSpeedMode) stopSpeedTimer();
  writeSave();
  showScreen('home');
}

function nextQuestion() {
  const s = gameSession;
  s.answered = false;
  s.hingewiesen = false;
  s.sinceLastRepeat = (s.sinceLastRepeat || 0) + 1;

  // Wiederholung einstreuen? Nach 2–3 normalen Aufgaben, wenn Queue nicht leer
  const shouldRepeat = s.wrongQueue && s.wrongQueue.length > 0 && s.sinceLastRepeat >= rnd(2, 3);

  let q;
  if (shouldRepeat) {
    const wrongEntry = s.wrongQueue.shift();
    q = Object.assign({}, wrongEntry.q);
    q.repeatTimes = (wrongEntry.q.repeatTimes || 0) + 1;
    s.isRepeat = true;
    s.sinceLastRepeat = 0;
    s.repeatCount = (s.repeatCount || 0) + 1;
  } else {
    s.isRepeat = false;
    q = makeQuestion(s.stage.types, save.difficulty);
  }
  s.currentQ = q;

  // Formel-Kärtchen zeigen? Nur bei Geo-Typen beim allerersten Mal, nie bei Wiederholungen
  if (!save.typesSeen) save.typesSeen = {};
  const formulaType = geoFormulaType(q.type);
  const formulaKey = 'formula_seen_' + formulaType;
  if (formulaType && !save[formulaKey] && !s.isRepeat) {
    save[formulaKey] = true;
    writeSave();
    showFormulaCard(formulaType, () => renderQuestion(q));
    return;
  }
  renderQuestion(q);
}

function renderQuestion(q) {
  const s = gameSession;
  const stage = s.stage;

  document.getElementById('g-pts').textContent = save.pts;
  const sp = document.getElementById('streak-pill');
  const cs = save.currentStreak || 0;
  if (cs >= 3) { sp.classList.add('show'); document.getElementById('streak-num').textContent = cs; }
  else sp.classList.remove('show');

  const pct = Math.min(100, Math.round(s.correct / stage.target * 100));
  document.getElementById('stage-prog-fill').style.width = pct + '%';

  const dots = document.getElementById('pdots');
  dots.innerHTML = '';
  [...Array(s.correct).fill(true), ...Array(s.wrong).fill(false)].forEach(h => {
    const d = document.createElement('div');
    d.className = 'pdot ' + (h ? 'ok' : 'bad');
    dots.appendChild(d);
  });
  // Wiederholungs-Punkte anzeigen (orange)
  if (s.repeatCount > 0) {
    for (let i = 0; i < s.repeatCount; i++) {
      const d = document.createElement('div');
      d.className = 'pdot';
      d.style.cssText = 'background:var(--accent);border-color:var(--accent);opacity:0.6';
      d.title = 'Wiederholung';
      dots.appendChild(d);
    }
  }

  const area = document.getElementById('q-area');
  area.innerHTML = '';

  // ── Frage-Karte ──
  const qcard = document.createElement('div');
  qcard.className = 'q-card';

  const brow = document.createElement('div');
  brow.className = 'q-badge-row';
  const badge = document.createElement('div');
  badge.className = 'q-badge';
  badge.textContent = q.badge;
  brow.appendChild(badge);

  // Wiederholungs-Badge
  if (s.isRepeat) {
    const repBadge = document.createElement('div');
    repBadge.style.cssText = 'background:rgba(245,166,35,.15);border:1px solid rgba(245,166,35,.4);border-radius:20px;padding:3px 9px;font-size:10px;font-weight:900;color:var(--accent)';
    repBadge.textContent = '🔁 Wiederholung';
    brow.appendChild(repBadge);
  }

  // Format-Label
  const fmtLabels = { input:'⌨ Eingabe', mc4:'🔘 Multiple Choice', slider:'🎚 Schieberegler', tf:'✔ Wahr/Falsch', sort:'↕ Sortieren', mc:'🔘 Auswahl' };
  const fmtPill = document.createElement('div');
  fmtPill.style.cssText = 'font-size:10px;font-weight:800;color:var(--text3);background:var(--bg3);border-radius:20px;padding:3px 9px;border:1px solid var(--border)';
  fmtPill.textContent = fmtLabels[q.format || (q.mc ? 'mc' : 'input')] || '';
  brow.appendChild(fmtPill);

  const dd = document.createElement('div'); dd.className = 'diff-dots';
  const stars = Math.min(5, Math.ceil((save.difficulty||1) / 1.5));
  for (let i=0;i<5;i++) { const dot=document.createElement('div'); dot.className='dd'+(i<stars?' on':''); dd.appendChild(dot); }
  brow.appendChild(dd);

  const pinfo = document.createElement('div');
  pinfo.style.cssText = 'font-size:11px;font-weight:800;color:var(--text3);margin-left:auto';
  const repeatStr = s.repeatCount > 0 ? ` +${s.repeatCount}🔁` : '';
  pinfo.textContent = s.correct + '/' + stage.target + repeatStr;
  brow.appendChild(pinfo);
  qcard.appendChild(brow);

  // Formel-Button für Geo-Aufgaben
  const formulaType = geoFormulaType(q.type);
  if (formulaType) showFormulaBtn(qcard, formulaType);

  // Symbol-Tabelle für Römische Zahlen — inline zwischen Aufgabe und Hint
  if (q.type && q.type.startsWith('roman_')) {
    const romanWrap = document.createElement('div');
    romanWrap.className = 'roman-helper-wrap';

    const romanBtn = document.createElement('button');
    romanBtn.className = 'roman-toggle-btn';
    romanBtn.textContent = '📋 Römische Symbole anzeigen';
    romanBtn.onclick = (e) => {
      e.stopPropagation();
      const tbl = romanWrap.querySelector('.roman-inline-table');
      const isOpen = tbl.style.display !== 'none';
      tbl.style.display = isOpen ? 'none' : 'grid';
      romanBtn.textContent = isOpen ? '📋 Römische Symbole anzeigen' : '📋 Symbole ausblenden';
    };

    const romanTable = document.createElement('div');
    romanTable.className = 'roman-inline-table';
    romanTable.style.display = 'none';
    romanTable.innerHTML = `
      <div class="roman-table-title">Römische Symbole</div>
      ${[['I','1'],['V','5'],['X','10'],['L','50'],['C','100'],['D','500'],['M','1000']].map(([r,n])=>`
        <div class="roman-table-cell">
          <span class="roman-symbol">${r}</span>
          <span class="roman-value">${n}</span>
        </div>`).join('')}
      <div class="roman-table-note" style="grid-column:1/-1">
        Kleiner VOR Größer = subtrahieren &nbsp;·&nbsp; Max. 3 gleiche Zeichen hintereinander
      </div>
    `;

    romanWrap.appendChild(romanBtn);
    romanWrap.appendChild(romanTable);
    qcard.appendChild(romanWrap);
  }

  const qt = document.createElement('div'); qt.className = 'q-text'; qt.textContent = q.text; qcard.appendChild(qt);

  // ── Tipp-System (3 Stufen je nach Erfahrung mit diesem Typ) ──
  if (q.hint) {
    if (!save.typesSeen) save.typesSeen = {};
    const seen = save.typesSeen[q.type] || 0;
    // Zähler erhöhen (einmal pro Frage)
    save.typesSeen[q.type] = seen + 1;

    if (seen < 5) {
      // Stufe 1: Tipp automatisch sichtbar (aber nie die Lösung — nur Prinzip)
      const hintEl = document.createElement('div');
      hintEl.className = 'q-hint show';
      hintEl.textContent = q.hintFull || q.hint;
      qcard.appendChild(hintEl);
    } else if (seen < 15) {
      // Stufe 2: Tipp-Button — erst auf Wunsch einblenden
      const hintWrap = document.createElement('div');
      hintWrap.style.cssText = 'margin-top:8px';
      const hintBtn = document.createElement('button');
      hintBtn.style.cssText = 'background:transparent;border:1px dashed var(--text3);border-radius:9px;color:var(--text3);font-size:12px;font-weight:700;padding:6px 14px;cursor:pointer';
      hintBtn.textContent = '💡 Tipp anzeigen';
      const hintEl = document.createElement('div');
      hintEl.className = 'q-hint';
      hintEl.textContent = q.hintShort || q.hintFull || q.hint;
      hintBtn.onclick = () => { hintBtn.style.display='none'; hintEl.classList.add('show'); };
      hintWrap.appendChild(hintBtn);
      hintWrap.appendChild(hintEl);
      qcard.appendChild(hintWrap);
    }
    // Stufe 3 (ab 15×): kein Tipp — du kennst es schon!
  }
  area.appendChild(qcard);

  // ── Antwort-Karte ──
  const acard = document.createElement('div'); acard.className = 'a-card';
  const albl = document.createElement('div'); albl.className = 'a-lbl'; albl.textContent = 'Deine Antwort';
  acard.appendChild(albl);

  const fmt = q.format || (q.mc ? (q.mcFormat === 'mc4' ? 'mc4' : 'mc') : 'input');

  if (fmt === 'tf') {
    // ── Wahr / Falsch ──
    const grid = document.createElement('div'); grid.className = 'tf-grid';
    const wahrBtn = document.createElement('button');
    wahrBtn.className = 'tf-btn wahr'; wahrBtn.innerHTML = '✅<br>Wahr';
    wahrBtn.onclick = () => { if (!s.answered) submitAnswer(q.tfAnswer === 'wahr', q.answer, null, wahrBtn, 'tf'); };
    const falschBtn = document.createElement('button');
    falschBtn.className = 'tf-btn falsch'; falschBtn.innerHTML = '❌<br>Falsch';
    falschBtn.onclick = () => { if (!s.answered) submitAnswer(q.tfAnswer === 'falsch', q.answer, null, falschBtn, 'tf'); };
    grid.appendChild(wahrBtn); grid.appendChild(falschBtn);
    acard.appendChild(grid);

  } else if (fmt === 'mc4') {
    // ── 4er Multiple Choice ──
    const grid = document.createElement('div'); grid.className = 'mc4-grid';
    q.choices.forEach(ch => {
      const btn = document.createElement('button'); btn.className = 'mc4-btn'; btn.textContent = ch;
      btn.onclick = () => {
        if (!s.answered) {
          const isCorrect = String(ch) === String(q.answer);
          submitAnswer(isCorrect, q.answer, grid, btn, 'mc4');
        }
      };
      grid.appendChild(btn);
    });
    acard.appendChild(grid);

  } else if (fmt === 'mc') {
    // ── Standard-MC (z.B. <, >, =) ──
    const grid = document.createElement('div'); grid.className = 'mc-grid';
    q.choices.forEach(ch => {
      const btn = document.createElement('button'); btn.className = 'mc-btn'; btn.textContent = ch;
      btn.onclick = () => {
        if (!s.answered) {
          const isCorrect = String(ch) === String(q.answer);
          submitAnswer(isCorrect, q.answer, grid, btn, 'mc');
        }
      };
      grid.appendChild(btn);
    });
    acard.appendChild(grid);

  } else if (fmt === 'slider') {
    // ── Schieberegler ──
    const wrap = document.createElement('div'); wrap.className = 'slider-wrap';
    const valDisplay = document.createElement('div'); valDisplay.className = 'slider-val';
    const mid = Math.round((q.sliderMin + q.sliderMax) / 2);
    valDisplay.textContent = mid;
    const inp = document.createElement('input');
    inp.type = 'range'; inp.className = 'slider-inp';
    inp.min = q.sliderMin; inp.max = q.sliderMax; inp.value = mid; inp.step = 1;
    inp.oninput = () => { valDisplay.textContent = inp.value; };
    const labels = document.createElement('div'); labels.className = 'slider-range-labels';
    labels.innerHTML = '<span>'+q.sliderMin+'</span><span>'+q.sliderMax+'</span>';
    wrap.appendChild(valDisplay); wrap.appendChild(inp); wrap.appendChild(labels);
    acard.appendChild(wrap);
    const sbtn = document.createElement('button'); sbtn.className = 'sub-btn'; sbtn.textContent = 'Prüfen ✓';
    sbtn.onclick = () => { if (!s.answered) submitAnswer(parseInt(inp.value) === Number(q.answer), Number(q.answer), null, inp, 'slider'); };
    acard.appendChild(sbtn);

  } else if (fmt === 'sort') {
    // ── Sortieraufgabe ──
    const wrap = document.createElement('div'); wrap.className = 'sort-wrap';

    // Richtungstext dynamisch aus Aufgabe
    const dir = q.sortDir || 'asc'; // 'asc' = klein→groß, 'desc' = groß→klein
    const dirLabel = dir === 'asc' ? '⬆ Klein → Groß' : '⬇ Groß → Klein';

    // OBEN: Zielbereich
    const targetHeader = document.createElement('div'); targetHeader.className = 'sort-zone-label';
    targetHeader.textContent = '📥 Richtige Reihenfolge (' + dirLabel + ')';
    const targetZone = document.createElement('div'); targetZone.className = 'sort-drop-zone'; targetZone.id = 'sort-target';
    const targetPlaceholder = document.createElement('div'); targetPlaceholder.className = 'sort-placeholder';
    targetPlaceholder.textContent = 'Tippe Elemente unten an …';
    targetZone.appendChild(targetPlaceholder);

    // UNTEN: Pool
    const poolHeader = document.createElement('div'); poolHeader.className = 'sort-zone-label';
    poolHeader.textContent = '📦 Lager – wähle der Reihe nach aus:';
    const sourceZone = document.createElement('div'); sourceZone.className = 'sort-items'; sourceZone.id = 'sort-source';

    let selected = [];
    const items = [...q.sortItems];

    function renderSortItems() {
      sourceZone.innerHTML = '';
      targetZone.innerHTML = '';

      // Zielzone
      if (selected.length === 0) {
        targetZone.appendChild(targetPlaceholder);
      } else {
        selected.forEach(idx => {
          const el = document.createElement('div'); el.className = 'sort-item sort-item-placed';
          el.textContent = items[idx];
          el.onclick = () => {
            if (s.answered) return;
            selected = selected.filter(i => i !== idx);
            renderSortItems();
          };
          targetZone.appendChild(el);
        });
      }

      // Pool
      const remaining = items.filter((_, idx) => !selected.includes(idx));
      if (remaining.length === 0) {
        const done = document.createElement('div'); done.className = 'sort-placeholder';
        done.textContent = 'Alle eingeordnet — jetzt prüfen!';
        sourceZone.appendChild(done);
      } else {
        items.forEach((item, idx) => {
          if (selected.includes(idx)) return;
          const el = document.createElement('div'); el.className = 'sort-item';
          el.textContent = item;
          el.onclick = () => {
            if (s.answered) return;
            selected.push(idx);
            renderSortItems();
          };
          sourceZone.appendChild(el);
        });
      }
    }
    renderSortItems();

    const checkBtn = document.createElement('button'); checkBtn.className = 'sort-check-btn'; checkBtn.textContent = 'Reihenfolge prüfen ✓';
    checkBtn.onclick = () => {
      if (s.answered) return;
      if (selected.length < items.length) { checkBtn.textContent = 'Erst alle Elemente anordnen!'; setTimeout(() => checkBtn.textContent='Reihenfolge prüfen ✓', 1500); return; }
      const givenOrder = selected.map(i => items[i]).join(',');
      submitAnswer(givenOrder === q.answer, q.answer.split(',').join(' → '), null, checkBtn, 'sort');
    };

    wrap.appendChild(targetHeader);
    wrap.appendChild(targetZone);
    wrap.appendChild(poolHeader);
    wrap.appendChild(sourceZone);
    wrap.appendChild(checkBtn);
    acard.appendChild(wrap);

  } else {
    // ── Zahlen-Eingabe (Standard) ──
    const inp = document.createElement('input');
    inp.type = 'number'; inp.className = 'a-input'; inp.placeholder = '?'; inp.id = 'ans-inp';
    inp.onkeydown = e => { if (e.key === 'Enter') doSubmit(inp, q); };
    acard.appendChild(inp);
    const sbtn = document.createElement('button'); sbtn.className = 'sub-btn'; sbtn.textContent = 'Prüfen ✓';
    sbtn.onclick = () => doSubmit(inp, q);
    acard.appendChild(sbtn);
    setTimeout(() => inp.focus(), 80);
  }

  area.appendChild(acard);
  const fb = document.createElement('div'); fb.className = 'fb-card'; fb.id = 'fb-card';
  area.appendChild(fb);
}

function doSubmit(inp, q) {
  const s = gameSession;
  if (s.answered) return;
  const raw = inp.value.trim().replace(',', '.');
  const val = parseFloat(raw);
  if (isNaN(val)) { inp.style.borderColor = 'var(--accent)'; return; }
  submitAnswer(val === Number(q.answer), Number(q.answer), null, inp, 'input');
}

function submitAnswer(correct, correctAnswer, mcGrid, el, fmt) {
  const s = gameSession;
  if (s.answered) return;

  // "Bist du sicher?" — bei falscher Antwort, zufällig ~30% der Zeit, nur beim ersten Fehler pro Aufgabe
  // Im Speed-Modus deaktiviert (würde automatischen Weiter-Timer blockieren)
  if (!correct && !s.hingewiesen && !isSpeedMode && Math.random() < 0.30) {
    s.hingewiesen = true;
    const hints = [
      '🤔 Bist du sicher? Denk noch mal kurz nach!',
      '💭 Hmm — schau nochmal hin. Stimmt das wirklich?',
      '🧐 Warte kurz! Überprüfe deine Antwort nochmal.',
      '💡 Moment — vielleicht nochmal nachrechnen?',
    ];
    const hintDiv = document.getElementById('fb-card');
    if (hintDiv) {
      hintDiv.className = 'fb-card show';
      hintDiv.style.background = 'rgba(245,166,35,0.1)';
      hintDiv.style.borderColor = 'rgba(245,166,35,0.4)';
      hintDiv.innerHTML = `<div class="fb-icon">🤔</div><div class="fb-title">${pick(hints)}</div><div class="fb-msg">Schau nochmal auf die Aufgabe!</div>`;
      setTimeout(() => {
        hintDiv.style.background = '';
        hintDiv.style.borderColor = '';
        hintDiv.className = 'fb-card';
        hintDiv.innerHTML = '';
        s.answered = false;
        // Antwort-Buttons wieder aktivieren
        document.querySelectorAll('.mc4-btn,.mc-btn,.tf-btn,.sub-btn,.sort-check-btn').forEach(b => {
          b.disabled = false;
          b.classList.remove('wrong-mc','correct-mc','wrong-tf','correct-tf','wrong','correct');
        });
        const ainp = document.getElementById('ans-inp');
        if (ainp) { ainp.classList.remove('wrong','correct'); ainp.value = ''; ainp.focus(); }
      }, 2000);
    }
    return;
  }
  s.hingewiesen = false;
  s.answered = true;

  // Speed: Timer beim ersten Antippen starten
  if (isSpeedMode && speedStartTime === null) startSpeedTimer();

  const prevLvIdx = getLevelInfo(save.pts).idx;

  if (correct) {
    s.correct++;
    save.correct++;
    save.currentStreak = (save.currentStreak || 0) + 1;
    if (save.currentStreak > save.bestStreak) save.bestStreak = save.currentStreak;
    const bonus = save.currentStreak >= 10 ? 10 : save.currentStreak >= 5 ? 5 : save.currentStreak >= 3 ? 3 : 0;
    const base = Math.ceil(save.difficulty || 1);
    // Weniger Punkte bei Wiederholungen
    const repeatTimes = s.currentQ && s.currentQ.repeatTimes || 0;
    const ptsMult = s.isRepeat ? (repeatTimes >= 2 ? 0 : repeatTimes === 1 ? 0.25 : 0.5) : 1;
    const ptsEarned = Math.max(0, Math.round((base + bonus) * ptsMult));
    save.pts += ptsEarned;
    save.difficulty = Math.min(7, (save.difficulty || 1) + 0.25);
    save.history.push(true);
    if (el) {
      if (fmt === 'mc4' && mcGrid) { el.classList.add('correct-mc'); }
      else if (fmt === 'mc' && mcGrid) { el.classList.add('correct-mc'); }
      else if (fmt === 'tf') { el.classList.add('correct-tf'); }
      else if (fmt === 'slider' || fmt === 'input') { el.classList.add('correct'); }
    }
    showFeedback(true, ptsEarned, bonus, save.currentStreak, null, s.isRepeat);
    if (save.currentStreak >= 5) triggerConfetti(false);
  } else {
    s.wrong++;
    save.wrong = (save.wrong || 0) + 1;
    save.currentStreak = 0;
    save.difficulty = Math.max(1, (save.difficulty || 1) - 0.4);
    save.history.push(false);
    // Falsche Aufgabe zur Wiederholungs-Queue hinzufügen (max. 1x pro Aufgabe in Queue)
    if (!s.isRepeat && s.currentQ) {
      const alreadyQueued = s.wrongQueue.some(e => e.q.text === s.currentQ.text);
      if (!alreadyQueued) s.wrongQueue.push({ q: s.currentQ });
    } else if (s.isRepeat && s.currentQ) {
      // Bei Wiederholung nochmal falsch: nochmal hinten anhängen (max. 2x gesamt)
      const repeatTimes = s.currentQ.repeatTimes || 0;
      if (repeatTimes < 2) s.wrongQueue.push({ q: s.currentQ });
    }
    if (el) {
      if (fmt === 'mc4' && mcGrid) {
        el.classList.add('wrong-mc');
        mcGrid.querySelectorAll('.mc4-btn').forEach(b => { if (String(b.textContent) === String(correctAnswer)) b.classList.add('correct-mc'); });
      } else if (fmt === 'mc' && mcGrid) {
        el.classList.add('wrong-mc');
        mcGrid.querySelectorAll('.mc-btn').forEach(b => { if (String(b.textContent) === String(correctAnswer)) b.classList.add('correct-mc'); });
      } else if (fmt === 'tf') {
        el.classList.add('wrong-tf');
        // richtigen Button grün markieren
        const tfKey = gameSession && gameSession.currentQ ? gameSession.currentQ.tfAnswer : null;
        document.querySelectorAll('.tf-btn').forEach(b => {
          if ((b.innerHTML.includes('Wahr') && tfKey === 'wahr') ||
              (b.innerHTML.includes('Falsch') && tfKey === 'falsch')) {
            b.classList.add('correct-tf');
          }
        });
      } else if (fmt === 'sort') {
        el.style.background = 'rgba(255,107,107,.15)';
      } else { el.classList.add('wrong'); }
    }
    showFeedback(false, 0, 0, 0, correctAnswer);
  }

  save.total++;
  // Tages-Statistik
  if (!save.dailyStats) save.dailyStats = {};
  const todayKey = new Date().toISOString().slice(0,10);
  save.dailyStats[todayKey] = (save.dailyStats[todayKey] || 0) + 1;
  const cutoff = new Date(); cutoff.setDate(cutoff.getDate()-30);
  Object.keys(save.dailyStats).forEach(k => { if(k < cutoff.toISOString().slice(0,10)) delete save.dailyStats[k]; });

  // Tageszeit-Errungenschaften
  const nowH = new Date().getHours();
  if (nowH >= 22 || nowH < 5)  save._unlockedNightOwl  = true;
  if (nowH >= 5  && nowH < 8)  save._unlockedEarlyBird = true;

  // Pechvogel & Comeback tracken
  if (!correct) {
    save._wrongStreak = (save._wrongStreak || 0) + 1;
    save._rightAfterWrong = 0;
    if (save._wrongStreak >= 3) save._unlockedUnlucky = true;
  } else {
    if ((save._wrongStreak || 0) >= 3) {
      save._rightAfterWrong = (save._rightAfterWrong || 0) + 1;
      if (save._rightAfterWrong >= 5) save._unlockedComeback = true;
    } else {
      save._wrongStreak = 0;
      save._rightAfterWrong = 0;
    }
  }

  // Schwächen-Tracking pro Typ
  if (!save.weakTypes) save.weakTypes = {};
  const qType = s.currentQ && s.currentQ.type;
  if (qType && !s.isRepeat) {
    if (!save.weakTypes[qType]) save.weakTypes[qType] = { correct:0, wrong:0 };
    if (correct) save.weakTypes[qType].correct++;
    else save.weakTypes[qType].wrong++;
  }

  checkAchievements();
  writeSave();

  // Speed-Modus Hook
  if (isSpeedMode) {
    if (correct) { onSpeedCorrect(); }
    else { onSpeedWrong(); }
  }

  // Update streak pill
  const sp = document.getElementById('streak-pill');
  if (save.currentStreak >= 3) { sp.classList.add('show'); document.getElementById('streak-num').textContent = save.currentStreak; }
  else sp.classList.remove('show');
  document.getElementById('g-pts').textContent = save.pts;

  // Level up?
  const newLvIdx = getLevelInfo(save.pts).idx;
  if (newLvIdx > prevLvIdx) setTimeout(() => { triggerConfetti(true); showToast(getLevels()[newLvIdx].icon, 'Level Up! 🎊', 'Du bist jetzt ' + getLevels()[newLvIdx].name + '!'); }, 600);

  // Stage complete?
  if (s.correct >= s.stage.target) {
    setTimeout(() => showStageComplete(), 800);
  }
}

function showFeedback(correct, pts, bonus, streak, wrongAns, isRepeat) {
  const fb = document.getElementById('fb-card');
  if (!fb) return;
  fb.className = 'fb-card show ' + (correct ? 'correct' : 'wrong');
  const icons = correct
    ? ['🎉','✨','🚀','💪','🎯','🔥','⚡','🌟','😎','👏']
    : ['😅','🤔','💡','📖','💭'];
  const titles = correct
    ? ['Richtig!','Super!','Genau!','Klasse!','Perfekt!','Top!','Prima!','Wunderbar!']
    : ['Leider falsch','Fast!','Noch nicht ganz'];
  let msg = '';
  if (correct) {
    if (isRepeat && pts === 0) {
      msg = 'Diesmal richtig! (Wiederholung — keine Punkte mehr)';
    } else if (isRepeat) {
      msg = `+${pts} Punkt${pts!==1?'e':''} (reduziert — Wiederholung)`;
    } else {
      msg = `+${pts} Punkt${pts!==1?'e':''}`;
      if (bonus > 0) msg += ` (inkl. ${bonus} Serien-Bonus 🔥)`;
      if (streak === 3)  msg += ' — 3er-Serie!';
      if (streak === 5)  msg += ' — 5er-Serie! 🔥';
      if (streak === 10) msg += ' — 10er-Serie!!! 🏆';
    }
  } else {
    if (typeof wrongAns === 'string' && wrongAns.includes('→')) {
      msg = 'Richtige Reihenfolge: ' + wrongAns;
    } else if (wrongAns === 'wahr' || wrongAns === 'falsch') {
      msg = 'Richtige Antwort: ' + wrongAns;
    } else {
      msg = 'Richtig wäre: ' + wrongAns;
    }
    msg += ' — kommt nochmal! 🔁';
  }
  const nextBtnHtml = isSpeedMode
    ? '<div style="font-size:12px;font-weight:700;color:var(--text3);margin-top:8px;text-align:center">Weiter …</div>'
    : '<button class="next-btn" onclick="nextQuestion()">Nächste Aufgabe →</button>';
  fb.innerHTML = `
    <div class="fb-icon">${pick(icons)}</div>
    <div class="fb-title">${pick(titles)}</div>
    <div class="fb-msg">${msg}</div>
    ${nextBtnHtml}
  `;
  // Speed: automatisch weiter nach kurzer Pause
  // sessionToken verhindert dass ein veralteter Timeout eine neue Frage überschreibt
  if (isSpeedMode && speedCorrect < SPEED_TARGET) {
    const token = Date.now();
    gameSession._speedToken = token;
    setTimeout(() => {
      if (!gameSession || !gameSession.isSpeed) return;
      if (gameSession._speedToken !== token) return; // neuerer Timeout hat übernommen
      if (document.getElementById('speed-complete').classList.contains('show')) return;
      nextQuestion();
    }, 1200);
  }
}

/* ── STAGE COMPLETE ── */
function showStageComplete() {
  const s = gameSession;
  const total = s.correct + s.wrong;
  const acc = Math.round(s.correct / total * 100);

  // Schwächen-Session: bei 100% Trefferquote Schwächepunkt löschen
  if (s.isWeakness && s.weaknessType) {
    if (s.wrong === 0) {
      // Alle richtig — Schwächepunkt aus weakTypes entfernen
      if (save.weakTypes && save.weakTypes[s.weaknessType]) {
        delete save.weakTypes[s.weaknessType];
        writeSave();
      }
      setTimeout(() => showToast('✅', 'Schwäche behoben!', 'Dieser Bereich wurde gemeistert!'), 1600);
    }
    // Keine Stage-Daten für Pseudo-Stages speichern
    triggerConfetti(true);
    document.getElementById('sc-icon').textContent = s.wrong === 0 ? '🏆' : '🎯';
    document.getElementById('sc-title').textContent = s.wrong === 0 ? 'Perfekt geübt!' : 'Weiter üben!';
    document.getElementById('sc-sub').textContent = s.wrong === 0
      ? 'Schwächepunkt behoben — gut gemacht!'
      : `${s.correct} von ${total} richtig. Versuch es nochmal!`;
    document.getElementById('sc-pts').textContent = save.pts;
    document.getElementById('sc-correct').textContent = s.correct;
    document.getElementById('sc-acc').textContent = acc + '%';
    const nextBtn = document.getElementById('sc-next-btn');
    nextBtn.textContent = '🏠 Zurück zum Hauptmenü';
    nextBtn.onclick = () => { closeStageComplete(); showScreen('home'); };
    // Speed-Prompt ausblenden (nicht relevant für Schwächen-Session)
    const sp = document.getElementById('sc-speed-prompt');
    if (sp) sp.style.display = 'none';
    document.getElementById('stage-complete').classList.add('show');
    return;
  }

  // save stage progress
  const existing = getStageState(s.stage.id);
  const ptsEarned = save.pts; // already updated
  if (!save.stages[s.stage.id]) save.stages[s.stage.id] = {};
  save.stages[s.stage.id].done = true;
  save.stages[s.stage.id].correct = (existing.correct||0) + s.correct;
  save.stages[s.stage.id].wrong   = (existing.wrong||0) + s.wrong;
  if (!existing.bestRun || s.correct > existing.bestRun) save.stages[s.stage.id].bestRun = s.correct;
  save.stagesDone = (save.stagesDone || 0) + (existing.done ? 0 : 1);
  checkAchievements();
  writeSave();

  triggerConfetti(true);

  const nextStageIdx = s.stageIdx + 1;
  const hasNext = nextStageIdx < s.topic.stages.length;
  const nextStage = hasNext ? s.topic.stages[nextStageIdx] : null;

  document.getElementById('sc-icon').textContent = acc >= 80 ? '🏆' : acc >= 60 ? '🌟' : '✅';
  document.getElementById('sc-title').textContent = acc >= 90 ? 'Perfekt! Stufe frei!' : acc >= 70 ? 'Stufe geschafft!' : 'Stufe abgeschlossen!';
  const repeatStr = s.repeatCount > 0 ? ` (${s.stage.target}+${s.repeatCount} Wdh.)` : '';
  document.getElementById('sc-sub').textContent = `${s.stage.name} abgeschlossen!${repeatStr}\n${acc >= 80 ? 'Hervorragende Leistung! 🎉' : 'Weiter so!'}`;
  document.getElementById('sc-pts').textContent = save.pts;
  document.getElementById('sc-correct').textContent = s.correct + (s.repeatCount > 0 ? '+'+s.repeatCount : '');
  document.getElementById('sc-acc').textContent = acc + '%';

  const nextBtn = document.getElementById('sc-next-btn');
  if (hasNext) {
    nextBtn.textContent = `Weiter zu: ${nextStage.name} →`;
    nextBtn.onclick = () => { closeStageComplete(); startGame(s.topic, nextStage, nextStageIdx); };
  } else {
    nextBtn.textContent = `${s.topic.name} komplett! 🏅`;
    nextBtn.onclick = () => { closeStageComplete(); showScreen('home'); };
  }

  // Speed-Anfrage einblenden
  const speedPrompt = document.getElementById('sc-speed-prompt');
  if (speedPrompt) {
    speedPrompt.style.display = 'block';
    document.getElementById('sc-speed-yes').onclick = () => {
      closeStageComplete();
      startSpeedMode(s.topic, s.stage, s.stageIdx);
    };
    document.getElementById('sc-speed-no').onclick = () => {
      speedPrompt.style.display = 'none';
    };
  }

  document.getElementById('stage-complete').classList.add('show');
}

function closeStageComplete() {
  const speedPrompt = document.getElementById('sc-speed-prompt');
  if (speedPrompt) speedPrompt.style.display = 'none';
  document.getElementById('stage-complete').classList.remove('show');
}


const SPEED_TARGET = 10; // 10 richtige Antworten
// Speed-Variablen oben deklariert

// fmtTime oben deklariert

function startSpeedMode(topic, stage, stageIdx) {
  isSpeedMode = true;
  speedCorrect = 0;
  speedElapsed = 0;
  speedStartTime = null;

  gameSession = {
    topic, stage, stageIdx,
    correct: 0, wrong: 0,
    answered: false,
    currentQ: null,
    stageColor: topic.gradient,
    isSpeed: true,
  };

  recentQs.length = 0;
  document.getElementById('g-cat').textContent = '⚡ Speed — ' + topic.name;
  document.getElementById('g-pts').textContent = save.pts;
  document.getElementById('g-back').onclick = () => {
    if (confirm('Speed-Runde abbrechen?')) { stopSpeedTimer(); isSpeedMode = false; document.getElementById('speed-ui').style.display = 'none'; showScreen('topic'); }
  };
  document.getElementById('stage-prog-fill').style.background = topic.gradient;
  document.getElementById('speed-ui').style.display = 'block';
  document.getElementById('speed-prog-txt').textContent = '0 / ' + SPEED_TARGET;
  document.getElementById('speed-clock-val').textContent = '0:00.00';

  showScreen('game');
  nextQuestion();
}

function startSpeedTimer() {
  if (speedStartTime !== null) return;
  speedStartTime = Date.now();
  speedTimer = setInterval(() => {
    speedElapsed = Date.now() - speedStartTime;
    document.getElementById('speed-clock-val').textContent = fmtTime(speedElapsed);
  }, 50);
}

function stopSpeedTimer() {
  if (speedTimer) { clearInterval(speedTimer); speedTimer = null; }
}

function onSpeedCorrect() {
  speedCorrect++;
  document.getElementById('speed-prog-txt').textContent = speedCorrect + ' / ' + SPEED_TARGET;
  if (speedCorrect >= SPEED_TARGET) {
    stopSpeedTimer();
    setTimeout(() => showSpeedComplete(), 700);
  }
}

function onSpeedWrong() {
  // Falsche Antworten: überspringen, kurz anzeigen
  const pen = document.getElementById('speed-penalty');
  pen.classList.add('show');
  setTimeout(() => pen.classList.remove('show'), 900);
}

function getSpeedHighscores(stageId) {
  if (!save.speedHighscores) save.speedHighscores = {};
  return save.speedHighscores[stageId] || [];
}

function saveSpeedHighscore(stageId, ms) {
  if (!save.speedHighscores) save.speedHighscores = {};
  const list = getSpeedHighscores(stageId);
  const entry = {
    ms,
    name: save.name || 'Du',
    date: new Date().toLocaleDateString('de-DE', {day:'2-digit',month:'2-digit',year:'2-digit'})
  };
  list.push(entry);
  list.sort((a,b) => a.ms - b.ms);
  save.speedHighscores[stageId] = list.slice(0, 5);
  writeSave();
  return list.findIndex(e => e.ms === ms && e.date === entry.date);
}

function showSpeedComplete() {
  const s = gameSession;
  const ms = speedElapsed;
  const stageId = s.stage.id;

  const prevScores = getSpeedHighscores(stageId); // vor dem Speichern
  const prevBest = prevScores[0] || null;
  const rank = saveSpeedHighscore(stageId, ms);
  const scores = getSpeedHighscores(stageId);      // nach dem Speichern

  const isNewRecord = rank === 0 && prevBest !== null;
  const isFirst     = !prevBest;

  triggerConfetti(isNewRecord || isFirst);

  // Speed-Zeit sofort an Server senden (Rate-Limit zurücksetzen)
  hsLastSubmit = 0;
  submitGlobalScore();

  // Globale Speed-Bestzeiten vom Server holen (für Fremd-Vergleich)
  // Läuft async im Hintergrund — Overtake-Block wird nachträglich befüllt
  const topicKey = s.topic.id;
  fetch(HS_API + '?action=speed')
    .then(r => r.json())
    .then(data => {
      const globalList = ((data.topics || {})[topicKey] || {}).top3 || [];
      const myName = save.name || 'Du';
      // Einträge anderer Spieler (nicht ich selbst) vor meiner Zeit
      const overtakeEl = document.getElementById('speed-overtake');
      if (!overtakeEl) return;
      // Finde Einträge die ich überholt habe: andere Spieler mit ms > meiner Zeit
      const overtaken = globalList.filter(e => e.name !== myName && e.ms > ms);
      // Nächstes Ziel: andere Spieler mit ms < meiner Zeit (der langsamste davon)
      const targets = globalList.filter(e => e.name !== myName && e.ms < ms)
                                .sort((a,b) => b.ms - a.ms);
      const nextTarget = targets[0] || null;

      let extraHtml = '';

      if (overtaken.length > 0) {
        // Den direkten Vorgänger nehmen (knapp langsamer als ich)
        const best = overtaken.sort((a,b) => a.ms - b.ms)[0];
        const overMs = best.ms - ms;
        extraHtml += `<div style="background:rgba(82,214,138,.1);border:1px solid rgba(82,214,138,.25);border-radius:10px;padding:9px 12px;display:flex;align-items:center;gap:10px;margin-top:8px">
          <div style="font-size:22px">🏎️</div>
          <div style="flex:1">
            <div style="font-size:12px;font-weight:800;color:var(--green)">Überholt!</div>
            <div style="font-size:13px;font-weight:700;color:var(--text)">${best.name}</div>
            <div style="font-size:11px;font-weight:600;color:var(--text2)">${fmtTime(best.ms)} — um ${fmtTimeShort(overMs)} geschlagen</div>
          </div>
        </div>`;
      }

      if (nextTarget) {
        const needMs = ms - nextTarget.ms;
        extraHtml += `<div style="background:rgba(245,166,35,.08);border:1px solid rgba(245,166,35,.2);border-radius:10px;padding:9px 12px;display:flex;align-items:center;gap:10px;margin-top:8px">
          <div style="font-size:22px">🎯</div>
          <div style="flex:1">
            <div style="font-size:12px;font-weight:800;color:var(--accent)">Nächstes Ziel</div>
            <div style="font-size:13px;font-weight:700;color:var(--text)">${nextTarget.name}</div>
            <div style="font-size:11px;font-weight:600;color:var(--text2)">${fmtTime(nextTarget.ms)} — noch ${fmtTimeShort(needMs)} schneller sein</div>
          </div>
        </div>`;
      }

      if (extraHtml) {
        overtakeEl.insertAdjacentHTML('beforeend', extraHtml);
      }
    })
    .catch(() => {}); // Server nicht erreichbar — kein Problem, lokale Anzeige bleibt

  // Icon + Titel
  let icon = '⚡', title = 'Speed-Runde geschafft!';
  if (isFirst)           { icon = '⚡'; title = 'Erste Speed-Zeit!'; }
  else if (isNewRecord)  { icon = '🏆'; title = 'Neuer Rekord! 🎉'; }
  else if (rank <= 2)    { icon = '🌟'; title = 'Fantastische Zeit!'; }

  document.getElementById('speed-result-icon').textContent = icon;
  document.getElementById('speed-box-title').textContent   = title;
  document.getElementById('speed-box-sub').textContent     = s.topic.name + ' — ' + s.stage.name;
  document.getElementById('speed-time-display').textContent = fmtTime(ms);

  // Badge: Rekord-Info
  const badge = document.getElementById('speed-record-badge');
  if (isNewRecord && prevBest) {
    const diff = prevBest.ms - ms;
    badge.innerHTML = '<span class="speed-new-record">🏅 Neuer Rekord! ' + (diff > 0 ? '−' + fmtTimeShort(diff) + ' schneller' : '') + '</span>';
  } else if (isFirst) {
    badge.innerHTML = '<span class="speed-new-record">⚡ Erste Zeit gesetzt!</span>';
  } else {
    badge.innerHTML = '<span style="font-size:12px;font-weight:700;color:var(--text3)">Bestzeit: ' + fmtTime(scores[0].ms) + '</span>';
  }

  // ── Überholt / Position ──────────────────────────────────────
  const overtakeEl = document.getElementById('speed-overtake');
  if (overtakeEl) {
    overtakeEl.innerHTML = '';
    // Nur sinnvoll wenn es mehr als eine Zeit gibt und wir nicht auf Platz 1 sind
    if (scores.length >= 2 && !isFirst) {
      const above = rank > 0 ? scores[rank - 1] : null;  // knapp schneller
      const below = rank < scores.length - 1 ? scores[rank + 1] : null; // knapp langsamer

      let html = '';

      // Wen haben wir überholt?
      if (below) {
        const overMs = below.ms - ms;
        const overName = below.name || 'Vorheriger Eintrag';
        html += `<div style="background:rgba(82,214,138,.1);border:1px solid rgba(82,214,138,.25);border-radius:10px;padding:9px 12px;display:flex;align-items:center;gap:10px">
          <div style="font-size:22px">🏎️</div>
          <div style="flex:1">
            <div style="font-size:12px;font-weight:800;color:var(--green)">Überholt!</div>
            <div style="font-size:13px;font-weight:700;color:var(--text)">${overName}</div>
            <div style="font-size:11px;font-weight:600;color:var(--text2)">${fmtTime(below.ms)} — um ${fmtTimeShort(overMs)} geschlagen</div>
          </div>
        </div>`;
      }

      // Was fehlt noch bis zum nächsten Platz?
      if (above) {
        const needMs = ms - above.ms;
        const aboveName = above.name || 'Nächster Platz';
        html += `<div style="background:rgba(245,166,35,.08);border:1px solid rgba(245,166,35,.2);border-radius:10px;padding:9px 12px;display:flex;align-items:center;gap:10px">
          <div style="font-size:22px">🎯</div>
          <div style="flex:1">
            <div style="font-size:12px;font-weight:800;color:var(--accent)">Nächstes Ziel</div>
            <div style="font-size:13px;font-weight:700;color:var(--text)">${aboveName}</div>
            <div style="font-size:11px;font-weight:600;color:var(--text2)">${fmtTime(above.ms)} — noch ${fmtTimeShort(needMs)} schneller sein</div>
          </div>
        </div>`;
      }

      // Platz-Anzeige (zwischen wem man gelandet ist)
      if (above && below) {
        html = `<div style="font-size:10px;font-weight:800;color:var(--text3);text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px">📍 Du landest zwischen Platz ${rank} und Platz ${rank+2}</div>` + html;
      }

      overtakeEl.innerHTML = html;
    }
  }

  // Highscore-Liste
  const rankLabels = ['🥇','🥈','🥉','4.','5.'];
  const hsList = document.getElementById('hs-list');
  hsList.innerHTML = '';
  scores.forEach((sc, i) => {
    const isThis = i === rank;
    const row = document.createElement('div');
    row.className = 'hs-row' + (isThis ? ' current-run' : '');
    const nameStr = sc.name ? `<span style="font-size:11px;font-weight:700;color:var(--text3);margin-left:6px">${sc.name}</span>` : '';
    row.innerHTML = '<div class="hs-rank' + (i===0?' gold':i===1?' silver':i===2?' bronze':'') + '">' + rankLabels[i] + '</div>'
      + '<div class="hs-time">' + fmtTime(sc.ms) + nameStr + (isThis ? ' ← Du' : '') + '</div>'
      + '<div class="hs-date">' + sc.date + '</div>';
    hsList.appendChild(row);
  });

  // Retry-Button
  document.getElementById('speed-retry-btn').onclick = () => {
    closeSpeedComplete();
    startSpeedMode(s.topic, s.stage, s.stageIdx);
  };

  document.getElementById('speed-complete').classList.add('show');
}

function closeSpeedComplete() {
  document.getElementById('speed-complete').classList.remove('show');
  isSpeedMode = false;
  document.getElementById('speed-ui').style.display = 'none';
}
// ══════════════════════════════════════════
// FORMEL-KÄRTCHEN — Geometrie
// ══════════════════════════════════════════

// Welcher Formel-Typ gehört zu welchem Aufgaben-Typ?
function geoFormulaType(type) {
  if (type === 'geo_peri_rect') return 'peri_rect';
  if (type === 'geo_area_rect') return 'area_rect';
  if (type === 'geo_triangle')  return 'triangle';
  if (type === 'geo_combined')  return 'combined';
  if (type === 'geo_word')      return null; // kein extra Kärtchen
  return null;
}

const GEO_FORMULAS = {
  peri_rect: {
    title: 'Umfang — Rechteck & Quadrat',
    icon: '📐',
    color: '#fb923c',
    formulas: [
      { label: 'Quadrat', formula: 'U = 4 × a', note: 'a = Seitenlänge' },
      { label: 'Rechteck', formula: 'U = 2 × (l + b)', note: 'l = Länge, b = Breite' },
    ],
    example: 'Beispiel: Rechteck 5 m × 3 m\nU = 2 × (5 + 3) = 2 × 8 = 16 m',
    sketchType: 'rect',
    memory: 'Der Umfang ist der Weg einmal rund um die Form.',
  },
  area_rect: {
    title: 'Fläche — Rechteck & Quadrat',
    icon: '🟧',
    color: '#f59e0b',
    formulas: [
      { label: 'Quadrat', formula: 'A = a × a', note: 'a = Seitenlänge' },
      { label: 'Rechteck', formula: 'A = l × b', note: 'l = Länge, b = Breite' },
    ],
    example: 'Beispiel: Zimmer 4 m × 5 m\nA = 4 × 5 = 20 m²',
    sketchType: 'rect',
    memory: 'Die Fläche gibt an, wie viel Platz innen ist — in m².',
  },
  triangle: {
    title: 'Dreieck — Umfang & Fläche',
    icon: '🔺',
    color: '#22c55e',
    formulas: [
      { label: 'Umfang', formula: 'U = a + b + c', note: 'alle 3 Seiten addieren' },
      { label: 'Fläche', formula: 'A = (g × h) ÷ 2', note: 'g = Grundlinie, h = Höhe' },
    ],
    example: 'Fläche-Beispiel: g = 6 cm, h = 4 cm\nA = (6 × 4) ÷ 2 = 24 ÷ 2 = 12 cm²',
    sketchType: 'triangle',
    memory: 'Ein Dreieck ist halb so groß wie ein Rechteck mit denselben Maßen.',
  },
  combined: {
    title: 'Zusammengesetzte Formen',
    icon: '🔷',
    color: '#6366f1',
    formulas: [
      { label: 'Strategie', formula: 'Gesamtfläche = A₁ + A₂', note: 'in Rechtecke zerlegen' },
      { label: 'Mit Aussparung', formula: 'A = Gesamt − Aussparung', note: 'Aussparung abziehen' },
    ],
    example: 'L-Form = Rechteck A + Rechteck B\nJede Fläche einzeln, dann addieren.',
    sketchType: 'lform',
    memory: 'Komplexe Formen immer in einfache Rechtecke zerlegen!',
  },
};

function makeGeoSketchSVG(type) {
  if (type === 'rect') {
    return `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg" style="width:160px;height:100px">
      <rect x="10" y="15" width="140" height="70" fill="rgba(251,146,60,0.15)" stroke="#fb923c" stroke-width="2.5" rx="3"/>
      <text x="80" y="55" text-anchor="middle" font-size="11" fill="#fb923c" font-weight="700">Fläche</text>
      <text x="80" y="8" text-anchor="middle" font-size="10" fill="#94a3b8">Länge (l)</text>
      <text x="155" y="55" text-anchor="middle" font-size="10" fill="#94a3b8" transform="rotate(90,155,55)">Breite (b)</text>
    </svg>`;
  }
  if (type === 'triangle') {
    return `<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg" style="width:160px;height:110px">
      <polygon points="80,10 10,100 150,100" fill="rgba(34,197,94,0.15)" stroke="#22c55e" stroke-width="2.5"/>
      <line x1="80" y1="10" x2="80" y2="100" stroke="#22c55e" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="80" y="105" text-anchor="middle" font-size="10" fill="#94a3b8">Grundlinie (g)</text>
      <text x="90" y="58" font-size="10" fill="#22c55e" font-weight="700">h</text>
      <text x="60" y="62" font-size="10" fill="#22c55e" font-weight="700">A</text>
      <text x="10" y="8" font-size="9" fill="#94a3b8">a</text>
      <text x="140" y="8" font-size="9" fill="#94a3b8">b</text>
      <text x="75" y="8" font-size="9" fill="#94a3b8">c</text>
    </svg>`;
  }
  if (type === 'lform') {
    return `<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg" style="width:160px;height:110px">
      <rect x="10" y="10" width="140" height="50" fill="rgba(99,102,241,0.15)" stroke="#6366f1" stroke-width="2" rx="2"/>
      <rect x="10" y="60" width="70" height="40" fill="rgba(99,102,241,0.25)" stroke="#6366f1" stroke-width="2" rx="2"/>
      <text x="80" y="40" text-anchor="middle" font-size="11" fill="#6366f1" font-weight="700">A₁</text>
      <text x="45" y="85" text-anchor="middle" font-size="11" fill="#6366f1" font-weight="700">A₂</text>
      <text x="130" y="90" font-size="10" fill="#94a3b8">= A₁ + A₂</text>
    </svg>`;
  }
  return '';
}

function showFormulaCard(formulaType, onContinue) {
  const def = GEO_FORMULAS[formulaType];
  if (!def) { onContinue(); return; }

  const overlay = document.getElementById('formula-overlay');
  const box = document.getElementById('formula-box');

  box.innerHTML = `
    <div style="text-align:center;margin-bottom:16px">
      <div style="font-size:36px;margin-bottom:8px">${def.icon}</div>
      <div style="font-family:var(--fh);font-size:19px;font-weight:900;color:${def.color}">${def.title}</div>
      <div style="font-size:12px;font-weight:600;color:var(--text3);margin-top:4px">Neue Formel — kurz merken!</div>
    </div>

    <div style="display:flex;justify-content:center;margin-bottom:16px">
      ${makeGeoSketchSVG(def.sketchType)}
    </div>

    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px">
      ${def.formulas.map(f => `
        <div style="background:var(--bg3);border-radius:10px;padding:10px 14px;border-left:3px solid ${def.color}">
          <div style="font-size:11px;font-weight:800;color:var(--text3);text-transform:uppercase;letter-spacing:.06em;margin-bottom:3px">${f.label}</div>
          <div style="font-family:var(--fh);font-size:20px;font-weight:900;color:${def.color}">${f.formula}</div>
          <div style="font-size:11px;font-weight:600;color:var(--text2);margin-top:2px">${f.note}</div>
        </div>
      `).join('')}
    </div>

    <div style="background:rgba(255,255,255,0.04);border-radius:9px;padding:10px 14px;border-left:3px solid var(--purple);margin-bottom:16px">
      <div style="font-size:12px;font-weight:700;color:var(--text2);line-height:1.5;white-space:pre-line">${def.example}</div>
    </div>

    <div style="font-size:12px;font-weight:600;color:var(--text2);text-align:center;margin-bottom:16px">
      💡 ${def.memory}
    </div>

    <button onclick="closeFormulaCard()" style="width:100%;background:linear-gradient(135deg,var(--purple),var(--accent));border:none;border-radius:var(--r-sm);color:#fff;font-family:var(--fh);font-size:17px;font-weight:800;padding:16px;cursor:pointer">
      Verstanden — zur Aufgabe! →
    </button>
  `;

  window._formulaOnContinue = onContinue;
  overlay.classList.add('show');
}

function closeFormulaCard() {
  document.getElementById('formula-overlay').classList.remove('show');
  if (window._formulaOnContinue) {
    window._formulaOnContinue();
    window._formulaOnContinue = null;
  }
}

// Formel-Button in der Fragekarte (jederzeit abrufbar)
function showFormulaBtn(qcard, formulaType) {
  if (!formulaType) return;
  const btn = document.createElement('button');
  btn.style.cssText = 'position:absolute;top:12px;right:12px;background:rgba(251,146,60,0.15);border:1px solid rgba(251,146,60,0.4);border-radius:8px;color:#fb923c;font-size:13px;font-weight:800;padding:4px 10px;cursor:pointer';
  btn.textContent = '📐 Formel';
  btn.onclick = (e) => {
    e.stopPropagation();
    showFormulaCard(formulaType, () => {});
  };
  qcard.appendChild(btn);
}

// ══════════════════════════════════════════
// RÖMISCHE ZAHLEN — Symbol-Tabelle
// ══════════════════════════════════════════
// toggleRomanTable ersetzt durch inline roman-helper-wrap
