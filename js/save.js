/* save.js — Spielstand speichern & laden */
function defaultSave() {
  return {
    name: '', avatar: '🐱', gender: 'm', setup: false,
    pts: 0, correct: 0, wrong: 0, total: 0,
    bestStreak: 0, currentStreak: 0,
    history: [], achievements: [], stagesDone: 0,
    stages: {},
    difficulty: 1,
    typesSeen: {},  // type -> Anzahl gesehen
  };
}
function loadSave() {
  try { const r = localStorage.getItem(SAVE_KEY); return r ? JSON.parse(r) : defaultSave(); }
  catch(e) { return defaultSave(); }
}
function writeSave() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch(e) {}
  // Globaler Highscore: im Hintergrund übermitteln (wenn Funktion geladen)
  if (typeof hsAutoSubmit === 'function') hsAutoSubmit();
}

let save = loadSave();

// Speed-Modus Variablen (global, früh deklariert)
let isSpeedMode = false;
let speedTimer = null;
let speedStartTime = null;
let speedElapsed = 0;
let speedCorrect = 0;

function fmtTime(ms) {
  const s = Math.floor(ms / 1000);
  const min = Math.floor(s / 60);
  const sec = s % 60;
  const msec = Math.floor((ms % 1000) / 10);
  return min + ':' + String(sec).padStart(2,'0') + '.' + String(msec).padStart(2,'0');
}
function fmtTimeShort(ms) {
  const s = Math.floor(ms / 1000);
  const min = Math.floor(s / 60);
  const sec = s % 60;
  return min + ':' + String(sec).padStart(2,'0');
}
