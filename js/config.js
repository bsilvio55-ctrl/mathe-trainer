/* config.js — Konstanten, Topics, Level, Errungenschaften */

/* ══════════════════════════════════════════
   CONSTANTS & CONFIG
══════════════════════════════════════════ */
const SAVE_KEY = 'mathe_trainer_v3';

const TOPICS = [
  {
    id: 'basic',
    name: 'Grundrechnen',
    icon: '➕',
    color: '#4ecdc4',
    gradient: 'linear-gradient(135deg,#4ecdc4,#44a0fb)',
    stages: [
      { id:'basic_1', name:'Zahlen bis 20',       desc:'Addition & Subtraktion bis 20',         need:0,  target:20, types:['add_easy','sub_easy'] },
      { id:'basic_2', name:'Zahlen bis 50',        desc:'Rechnen bis 50, erste Lückenaufgaben',  need:1,  target:20, types:['add','sub','missing_easy'] },
      { id:'basic_3', name:'Zahlen bis 100',       desc:'Alles bis 100, Lückenaufgaben',         need:2,  target:20, types:['add','sub','missing'] },
      { id:'basic_4', name:'Einmaleins',           desc:'Multiplikation & Division',             need:3,  target:20, types:['mul','div'] },
      { id:'basic_5', name:'Meister der Basics',   desc:'Alle Grundrechenarten kombiniert',      need:4,  target:20, types:['add','sub','mul','div','missing','compare','sort_numbers'] },
    ]
  },
  {
    id: 'pvs',
    name: 'Punkt vor Strich',
    icon: '🔢',
    color: '#ff6b6b',
    gradient: 'linear-gradient(135deg,#ff6b6b,#ff9f43)',
    stages: [
      { id:'pvs_1', name:'Erste Schritte',        desc:'Einfache P.v.S. Aufgaben',              need:0,  target:20, types:['pvs_simple'] },
      { id:'pvs_2', name:'Kombiniert',            desc:'Mehrere Operationen verknüpft',          need:1,  target:20, types:['pvs2'] },
      { id:'pvs_3', name:'Komplex',               desc:'Drei und mehr Operationen',              need:2,  target:20, types:['pvs3','pvs_missing'] },
      { id:'pvs_4', name:'Meister P.v.S.',        desc:'Sachaufgaben & alle Typen',              need:3,  target:20, types:['pvs2','pvs3','pvs_missing','pvs_word'] },
    ]
  },
  {
    id: 'units',
    name: 'Einheiten',
    icon: '📏',
    color: '#52d68a',
    gradient: 'linear-gradient(135deg,#52d68a,#22c55e)',
    stages: [
      { id:'units_1', name:'Längenmaße',           desc:'mm, cm, m, km verstehen',               need:0,  target:20, types:['unit_length'] },
      { id:'units_2', name:'Gewicht & Volumen',    desc:'g/kg und ml/l umrechnen',               need:1,  target:20, types:['unit_weight','unit_volume'] },
      { id:'units_3', name:'Zeit & Datenmengen',   desc:'Minuten/Stunden, B/KB/MB/GB',           need:2,  target:20, types:['unit_time','unit_data'] },
      { id:'units_4', name:'Sachaufgaben',         desc:'Einheiten in Textaufgaben',              need:3,  target:20, types:['unit_word','unit_time','sort_units'] },
      { id:'units_5', name:'Einheiten-Meister',   desc:'Vergleiche & alle Einheiten',            need:4,  target:20, types:['unit_conv','unit_word','unit_compare','unit_time','sort_units'] },
    ]
  },
  {
    id: 'mixed',
    name: 'Alles gemischt',
    icon: '🎲',
    color: '#a78bfa',
    gradient: 'linear-gradient(135deg,#a78bfa,#f5a623)',
    stages: [
      { id:'mixed_1', name:'Aufwärmen',            desc:'Leichte gemischte Aufgaben',             need:0,  target:20, types:['add_easy','sub_easy','missing_easy'] },
      { id:'mixed_2', name:'Gemischt Mittel',      desc:'Grundrechnen & erste Einheiten',         need:1,  target:20, types:['add','sub','mul','unit_length'] },
      { id:'mixed_3', name:'Alles kombiniert',     desc:'Alle Kategorien, mittlere Schwierigkeit', need:2, target:20, types:['add','sub','mul','div','pvs2','unit_conv','bruch_basic','bruch_alltag'] },
      { id:'mixed_4', name:'Experten-Mix',         desc:'Höchste Schwierigkeit, alles kombiniert', need:3, target:20, types:['mul','div','pvs3','pvs_missing','unit_word','unit_compare','missing','compare','sort_numbers','sort_units','bruch_calc','bruch_komplex'] },
    ]
  },
  {
    id: 'pct',
    name: 'Prozentrechnen',
    icon: '%',
    color: '#f472b6',
    gradient: 'linear-gradient(135deg,#f472b6,#a78bfa)',
    stages: [
      { id:'pct_1', name:'Gefühl für Prozent',    desc:'Prozent als „von 100" begreifen',         need:0, target:20, types:['pct_basic'] },
      { id:'pct_2', name:'Grundwerte sicher',     desc:'50%, 25%, 10%, 1% automatisieren',        need:1, target:20, types:['pct_key'] },
      { id:'pct_3', name:'Zerlegen & Kombinieren',desc:'Flexible Denkstrategien entwickeln',      need:2, target:20, types:['pct_split'] },
      { id:'pct_4', name:'Rückwärts denken',      desc:'Vom Prozentwert zum Grundwert',           need:3, target:20, types:['pct_reverse'] },
      { id:'pct_5', name:'Alltag anwenden',       desc:'Rabatt, Trinkgeld & Preisänderungen',     need:4, target:20, types:['pct_real'] },
      { id:'pct_6', name:'Verändern & Weiter',    desc:'Erhöhen, Reduzieren, zwei Schritte',      need:5, target:20, types:['pct_change'] },
      { id:'pct_7', name:'Prozentwert-Meister',   desc:'Denkfallen & echtes Verständnis',         need:6, target:20, types:['pct_trap','pct_real','pct_change','pct_reverse'] },
    ]
  },
  {
    id: 'time',
    name: 'Zeitrechnen',
    icon: '⏰',
    color: '#38bdf8',
    gradient: 'linear-gradient(135deg,#38bdf8,#6366f1)',
    stages: [
      { id:'time_1', name:'Uhrzeit ablesen',      desc:'Volle & halbe Stunden erkennen',          need:0, target:20, types:['time_read'] },
      { id:'time_2', name:'Minuten zählen',       desc:'Wie viele Minuten bis zur nächsten Stunde?', need:1, target:20, types:['time_minutes'] },
      { id:'time_3', name:'Zeitspannen',          desc:'Von … bis … wie lange?',                  need:2, target:20, types:['time_span'] },
      { id:'time_4', name:'Ankunft & Abfahrt',   desc:'Abfahrtszeit + Dauer = Ankunft',          need:3, target:20, types:['time_arrive'] },
      { id:'time_5', name:'Zeit-Meister',         desc:'Alltagsaufgaben rund um die Uhr',         need:4, target:20, types:['time_read','time_span','time_arrive','time_word'] },
    ]
  },
  {
    id: 'geo',
    name: 'Geometrie',
    icon: '📐',
    color: '#fb923c',
    gradient: 'linear-gradient(135deg,#fb923c,#f59e0b)',
    stages: [
      { id:'geo_1', name:'Umfang Viereck',        desc:'Rechteck & Quadrat — Rand berechnen',     need:0, target:20, types:['geo_peri_rect'] },
      { id:'geo_2', name:'Fläche Viereck',        desc:'Rechteck & Quadrat — Fläche berechnen',  need:1, target:20, types:['geo_area_rect'] },
      { id:'geo_3', name:'Dreieck',               desc:'Umfang & Fläche von Dreiecken',           need:2, target:20, types:['geo_triangle'] },
      { id:'geo_4', name:'Kombiniert',            desc:'L-Formen & zwei Rechtecke',               need:3, target:20, types:['geo_peri_rect','geo_area_rect','geo_triangle','geo_combined'] },
      { id:'geo_5', name:'Geometrie-Meister',     desc:'Alltagsaufgaben: Fliesen, Zaun, Teppich', need:4, target:20, types:['geo_word'] },
    ]
  },
  {
    id: 'roman',
    name: 'Römische Zahlen',
    icon: 'Ⅻ',
    color: '#a3e635',
    gradient: 'linear-gradient(135deg,#a3e635,#4ade80)',
    stages: [
      { id:'roman_1', name:'I, V, X',             desc:'Die ersten 3 Zeichen — Zahlen 1–39',     need:0, target:20, types:['roman_single'] },
      { id:'roman_2', name:'+ L (bis 89)',        desc:'L=50 dazulernen — Zahlen 40–89',          need:1, target:20, types:['roman_easy'] },
      { id:'roman_3', name:'+ C (bis 399)',       desc:'C=100 dazulernen — Zahlen 90–399',        need:2, target:20, types:['roman_sub'] },
      { id:'roman_4', name:'+ D (bis 899)',       desc:'D=500 dazulernen — Zahlen 400–899',       need:3, target:20, types:['roman_medium'] },
      { id:'roman_5', name:'+ M — Römer-Meister',desc:'M=1000 dazulernen — Zahlen bis 3999',     need:4, target:20, types:['roman_single','roman_easy','roman_sub','roman_medium','roman_hard'] },
    ]
  },
  {
    id: 'alltag',
    name: 'Alltagsaufgaben',
    icon: '🏠',
    color: '#e879f9',
    gradient: 'linear-gradient(135deg,#e879f9,#f472b6)',
    stages: [
      { id:'alltag_1', name:'Zuhause',            desc:'Haushalt, Einkaufen, Kochen',              need:0, target:20, types:['alltag_home'] },
      { id:'alltag_2', name:'Handwerk',           desc:'Flächen, Abstände, Material',              need:1, target:20, types:['alltag_craft'] },
      { id:'alltag_3', name:'Familie & Freizeit', desc:'Reisen, Sport, gemeinsam planen',          need:2, target:20, types:['alltag_family'] },
      { id:'alltag_4', name:'Alltagsmeister',     desc:'Alle Situationen gemischt',                need:3, target:20, types:['alltag_home','alltag_craft','alltag_family'] },
    ]
  },
  {
    id: 'brueche',
    name: 'Bruchrechnen',
    icon: '🍕',
    color: '#f97316',
    gradient: 'linear-gradient(135deg,#f97316,#ef4444)',
    stages: [
      { id:'brueche_1', name:'Brüche verstehen',   desc:'½, ¼, ⅓ erkennen und einordnen',          need:0, target:20, types:['bruch_basic'] },
      { id:'brueche_2', name:'Brüche im Alltag',   desc:'Brüche in echten Situationen anwenden',   need:1, target:20, types:['bruch_alltag'] },
      { id:'brueche_3', name:'Brüche berechnen',   desc:'Anteile berechnen und vergleichen',       need:2, target:20, types:['bruch_calc'] },
      { id:'brueche_4', name:'Bruch-Meister',      desc:'Mehrere Schritte, kombinierte Aufgaben',  need:3, target:20, types:['bruch_komplex'] },
    ]
  }
];

const LEVELS_M = [
  { name:'Zähler',            icon:'🌱', max:50     },
  { name:'Anfänger',          icon:'📝', max:120    },
  { name:'Schüler',           icon:'🎒', max:220    },
  { name:'Streber',           icon:'📚', max:360    },
  { name:'Kopfrechner',       icon:'🧮', max:550    },
  { name:'Zahlenkenner',      icon:'🔢', max:800    },
  { name:'Tüftler',           icon:'🔧', max:1100   },
  { name:'Matheschüler',      icon:'📐', max:1500   },
  { name:'Rechenmeister',     icon:'⚙️', max:2000   },
  { name:'Zahlenjongleur',    icon:'🎯', max:2700   },
  { name:'Mathe-Ass',         icon:'♠️', max:3600   },
  { name:'Formelkönig',       icon:'👑', max:4800   },
  { name:'Mathegenie',        icon:'🧠', max:6500   },
  { name:'Mathe-Champion',    icon:'🏆', max:9000   },
  { name:'Mathe-Legende',     icon:'🌟', max:99999  },
];
const LEVELS_F = [
  { name:'Zählerin',          icon:'🌱', max:50     },
  { name:'Anfängerin',        icon:'📝', max:120    },
  { name:'Schülerin',         icon:'🎒', max:220    },
  { name:'Streberin',         icon:'📚', max:360    },
  { name:'Kopfrechnerin',     icon:'🧮', max:550    },
  { name:'Zahlenkennerin',    icon:'🔢', max:800    },
  { name:'Tüftlerin',         icon:'🔧', max:1100   },
  { name:'Matheschülerin',    icon:'📐', max:1500   },
  { name:'Rechenmeisterin',   icon:'⚙️', max:2000   },
  { name:'Zahlenjongleurin',  icon:'🎯', max:2700   },
  { name:'Mathe-Ass',         icon:'♠️', max:3600   },
  { name:'Formelkönigin',     icon:'👑', max:4800   },
  { name:'Mathegenie',        icon:'🧠', max:6500   },
  { name:'Mathe-Championin',  icon:'🏆', max:9000   },
  { name:'Mathe-Legende',     icon:'🌟', max:99999  },
];
function getLevels() { return save.gender === 'f' ? LEVELS_F : LEVELS_M; }


// Beste Speed-Zeit über alle Kategorien (in ms), oder null
function bestSpeedMs(s) {
  if (!s.speedHighscores) return null;
  const all = Object.values(s.speedHighscores).flatMap(arr => arr || []).map(e => e.ms).filter(Boolean);
  return all.length > 0 ? Math.min(...all) : null;
}

// Anzahl aufeinanderfolgender Fehler
function currentWrongStreak(s) { return s._wrongStreak || 0; }

const ACHIEVEMENTS = [
  // ── Erste Schritte ──
  { id:'first',      icon:'🎯', name:'Erste Antwort',         check: s => s.total >= 1 },

  // ── In Serie ──
  { id:'streak3',    icon:'🔥', name:'3er-Serie',             check: s => s.bestStreak >= 3 },
  { id:'streak5',    icon:'🔥', name:'5er-Serie',             check: s => s.bestStreak >= 5 },
  { id:'streak10',   icon:'💥', name:'10er-Serie',            check: s => s.bestStreak >= 10 },
  { id:'streak15',   icon:'💥', name:'15er-Serie',            check: s => s.bestStreak >= 15 },
  { id:'streak25',   icon:'🌋', name:'25er-Serie',            check: s => s.bestStreak >= 25 },
  { id:'streak50',   icon:'🚀', name:'Unaufhaltsam! (50)',    check: s => s.bestStreak >= 50 },

  // ── Punkte ──
  { id:'pts200',     icon:'💯', name:'200 Punkte',            check: s => s.pts >= 200 },
  { id:'pts500',     icon:'🏅', name:'500 Punkte',            check: s => s.pts >= 500 },
  { id:'pts1000',    icon:'💎', name:'1.000 Punkte',          check: s => s.pts >= 1000 },
  { id:'pts2000',    icon:'💎', name:'2.000 Punkte',          check: s => s.pts >= 2000 },
  { id:'pts5000',    icon:'👑', name:'5.000 Punkte',          check: s => s.pts >= 5000 },
  { id:'pts10000',   icon:'🌟', name:'10.000 Punkte',         check: s => s.pts >= 10000 },

  // ── Aufgaben gesamt ──
  { id:'veteran',    icon:'🎖️', name:'100 Aufgaben',          check: s => s.total >= 100 },
  { id:'veteran500', icon:'🎖️', name:'500 Aufgaben',          check: s => s.total >= 500 },
  { id:'veteran1000',icon:'🏆', name:'1.000 Aufgaben',        check: s => s.total >= 1000 },
  { id:'veteran2000',icon:'🏆', name:'2.000 Aufgaben',        check: s => s.total >= 2000 },

  // ── Stufen ──
  { id:'stage1',     icon:'⭐', name:'1. Stufe frei',         check: s => s.stagesDone >= 1 },
  { id:'stage5',     icon:'🌟', name:'5 Stufen frei',         check: s => s.stagesDone >= 5 },
  { id:'stage10',    icon:'🌟', name:'10 Stufen frei',        check: s => s.stagesDone >= 10 },
  { id:'stage20',    icon:'🌟', name:'20 Stufen frei',        check: s => s.stagesDone >= 20 },

  // ── Kategorien abgeschlossen ──
  { id:'allbasic',   icon:'➕', name:'Grundrechnen ✓',        check: s => topicDone(s,'basic') },
  { id:'allpvs',     icon:'🔢', name:'P.v.S. ✓',             check: s => topicDone(s,'pvs') },
  { id:'allunits',   icon:'📏', name:'Einheiten ✓',           check: s => topicDone(s,'units') },
  { id:'allmixed',   icon:'🎲', name:'Gemischt ✓',            check: s => topicDone(s,'mixed') },
  { id:'allpct',     icon:'%',  name:'Prozent ✓',             check: s => topicDone(s,'pct') },
  { id:'alltime',    icon:'⏰', name:'Zeitrechnen ✓',         check: s => topicDone(s,'time') },
  { id:'allgeo',     icon:'📐', name:'Geometrie ✓',           check: s => topicDone(s,'geo') },
  { id:'allroman',   icon:'Ⅻ',  name:'Röm. Zahlen ✓',        check: s => topicDone(s,'roman') },
  { id:'allalltag',  icon:'🏠', name:'Alltagsmeister ✓',      check: s => topicDone(s,'alltag') },
  { id:'allbrueche', icon:'🍕', name:'Bruchrechnen ✓',        check: s => topicDone(s,'brueche') },

  // ── Rundumtalent ──
  { id:'allstarted', icon:'🗺️', name:'Rundumtalent',          check: s => TOPICS.every(t => t.stages.some(st => s.stages && s.stages[st.id])) },
  { id:'perfect',    icon:'💯', name:'Perfektionist',         check: s => Object.values(s.stages||{}).some(st => { const t=st.correct+(st.wrong||0); return t>=10 && (st.wrong||0)===0; }) },

  // ── Speed-Stufen ──
  { id:'speed45',    icon:'⚡',  name:'Schnellrechner (<45s)', check: s => { const b=bestSpeedMs(s); return b!==null && b<45000; } },
  { id:'speed40',    icon:'💨',  name:'Speed-Ass (<40s)',      check: s => { const b=bestSpeedMs(s); return b!==null && b<40000; } },
  { id:'speed35',    icon:'⚡',  name:'Blitzrechner (<35s)',   check: s => { const b=bestSpeedMs(s); return b!==null && b<35000; } },
  { id:'speed30',    icon:'👹',  name:'Speed-Demon (<30s)',    check: s => { const b=bestSpeedMs(s); return b!==null && b<30000; } },

  // ── Witz-Errungenschaften ──
  { id:'nightowl',   icon:'🦉',  name:'Nachteule',             check: s => s._unlockedNightOwl === true },
  { id:'earlybird',  icon:'🐦',  name:'Frühaufsteher',         check: s => s._unlockedEarlyBird === true },
  { id:'unlucky',    icon:'😬',  name:'Pechvogel',             check: s => s._unlockedUnlucky === true },
  { id:'comeback',   icon:'💪',  name:'Comeback-King',         check: s => s._unlockedComeback === true },

  // ── Alles geschafft ──
  { id:'legend',     icon:'🏆', name:'Alles geschafft!',      check: s => ['basic','pvs','units','mixed','pct','time','geo','roman','alltag','brueche'].every(t => topicDone(s,t)) },
];

// Stufen-Achievements dynamisch aus TOPICS generieren
// Läuft nach TOPICS-Definition, daher hier am Ende von config.js

// Römische Zahl für Stufen-Achievements (1–7)
function toRomanStage(n) {
  return ['I','II','III','IV','V','VI','VII'][n-1] || String(n);
}

// Wird nach dem Laden von TOPICS ausgeführt
(function addStageAchievements() {
  TOPICS.forEach(topic => {
    topic.stages.forEach((stage, idx) => {
      const stageNum = idx + 1;
      const roman   = toRomanStage(stageNum);
      ACHIEVEMENTS.push({
        id:    'stage_' + stage.id,
        icon:  topic.icon,
        name:  topic.name + ' ' + roman,
        check: s => s.stages && s.stages[stage.id] && s.stages[stage.id].done,
      });
    });
  });
})();

const AVATARS = [
  '👦','👧','🧑','👱','🧔',       // Junge, Mädchen, jung, blond, Bart
  '👩','🧒','👲','🧕','👴',       // Frau, Kind, Mann mit Hut, Frau mit Kopftuch, älterer Herr
  '👩‍🦰','👨‍🦱','👩‍🦳','👨‍🦲','👵'   // rote Haare, lockig, graue Haare, Glatze, ältere Dame
];
