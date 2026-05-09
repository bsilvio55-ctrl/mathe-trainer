/* questions.js — Aufgaben-Verteiler
   Zieht alle Aufgaben aus den Datenbanken in /data/*.js
   Dynamische Generierung NUR noch für Grundrechnen.
   EINHEITEN-WAHRHEIT: Alle Faktoren kommen aus UNITS_DEF (data/units_def.js).
*/

// ── Wiederholungsschutz ────────────────────────────────────────
const recentQs = [];
function isDuplicate(q) {
  const key = q.type + '|' + q.text;
  return recentQs.includes(key);
}
function registerQ(q) {
  const key = q.type + '|' + q.text;
  recentQs.push(key);
  if (recentQs.length > 20) recentQs.shift();
}

// ── Hilfsfunktionen ────────────────────────────────────────────
function rnd(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function pick(arr)  { return arr[Math.floor(Math.random() * arr.length)]; }
function clamp(v, mn, mx) { return Math.max(mn, Math.min(mx, v)); }

// ── Badge-Namen ────────────────────────────────────────────────
function typeToBadge(type) {
  const map = {
    unit_length:'Einheiten — Länge', unit_weight:'Einheiten — Gewicht',
    unit_volume:'Einheiten — Volumen', unit_time:'Einheiten — Zeit',
    unit_data:'Datenmenge', unit_word:'Sachaufgabe', unit_compare:'Vergleich',
    unit_conv:'Einheiten',
    pct_basic:'Prozent — Grundgefühl', pct_key:'Prozent — Grundwerte',
    pct_split:'Prozent — Zerlegen', pct_reverse:'Prozent — Rückwärts',
    pct_real:'Prozent — Alltag', pct_change:'Prozent — Veränderung',
    pct_trap:'Prozent — Denkfalle',
    time_read:'Uhrzeit ablesen', time_minutes:'Minuten',
    time_span:'Zeitspanne', time_arrive:'Ankunft & Abfahrt', time_word:'Zeitaufgabe',
    geo_peri_rect:'Umfang', geo_area_rect:'Fläche',
    geo_triangle:'Dreieck', geo_combined:'Geometrie', geo_word:'Geometrie Alltag',
    roman_single:'Röm. Zeichen', roman_easy:'Röm. Zahlen lesen',
    roman_sub:'Subtraktionsregel', roman_medium:'Röm. Zahlen', roman_hard:'Große Röm. Zahlen',
    pvs_simple:'Punkt vor Strich', pvs2:'P.v.S. kombiniert',
    pvs3:'P.v.S. komplex', pvs_missing:'Lückenaufgabe P.v.S.', pvs_word:'Sachaufgabe P.v.S.',
    add:'Addition', sub:'Subtraktion', mul:'Multiplikation', div:'Division',
    add_easy:'Addition', sub_easy:'Subtraktion', missing_easy:'Lückenaufgabe',
    missing:'Lückenaufgabe', compare:'Vergleich', sort_numbers:'Sortieren', sort_units:'Sortieren',
    alltag_home:'Zuhause & Haushalt', alltag_craft:'Handwerk & Bauen', alltag_family:'Familie & Freizeit',
    bruch_basic:'Brüche verstehen', bruch_alltag:'Brüche im Alltag', bruch_calc:'Brüche berechnen', bruch_komplex:'Bruch-Meister',
  };
  return map[type] || type;
}

// ── Datenbank-Abfrage: unterstützt feste UND Generator-Einträge ──
function getFromDB(db, types, stufe) {
  const candidates = db.filter(q => types.includes(q.type) && q.stufe <= stufe);
  if (!candidates.length) return null;
  const shuffled = [...candidates].sort(() => Math.random() - 0.5);
  for (const raw of shuffled) {
    // Generator-Eintrag auflösen
    const resolved = raw.gen ? Object.assign({ type: raw.type, stufe: raw.stufe }, raw.gen()) : raw;
    if (!isDuplicate({ type: resolved.type, text: resolved.text })) return resolved;
  }
  // Fallback: Generator nochmal aufrufen (neue Zahlen)
  const raw = shuffled[0];
  return raw.gen ? Object.assign({ type: raw.type, stufe: raw.stufe }, raw.gen()) : raw;
}

// ── DB-Rohdaten → Spielobjekt ──────────────────────────────────
function dbToQ(raw, diff) {
  if (!raw) return null;

  // Choices immer shuffeln damit die richtige Antwort nicht immer oben links steht
  const shuffledChoices = raw.choices
    ? [...raw.choices].sort(() => Math.random() - 0.5)
    : null;

  // Format-Variation: Bei numerischen Antworten manchmal Input statt MC4 anbieten
  // (ab diff > 3, und nur wenn format mc4 und Antwort ist eine einfache Zahl)
  let format = raw.format;
  if (format === 'mc4' && diff > 3 && typeof raw.answer === 'string' && /^\d+$/.test(raw.answer)) {
    // 30% Chance auf Input-Format statt MC4 (für Abwechslung)
    if (Math.random() < 0.30) format = 'input';
  }

  const isMC = format !== 'input';

  return {
    type:      raw.type,
    badge:     typeToBadge(raw.type),
    text:      raw.text,
    hint:      raw.hintFull || '',
    hintFull:  raw.hintFull || '',
    hintShort: raw.hintShort || '',
    answer:    raw.answer,
    mc:        isMC,
    choices:   isMC ? shuffledChoices : null,
    format:    format,
    mcFormat:  format === 'mc4' ? 'mc4' : (format === 'mc' ? 'mc' : null),
    diff,
  };
}

// ── DYNAMISCHES GRUNDRECHNEN ───────────────────────────────────
function buildBasicQ(type, diff) {
  const maxN = clamp(Math.floor(diff * 14), 10, 100);
  const q = { type, badge:typeToBadge(type), text:'', hint:'', hintFull:'', hintShort:'', answer:null, mc:false, choices:null, format:'input', diff };

  if (type === 'add_easy') {
    const a=rnd(1,10),b=rnd(1,10); q.text=`${a} + ${b} = ?`; q.answer=a+b;
    q.hintFull='Zähle von der größeren Zahl aus weiter.'; q.hintShort='Addieren = dazuzählen.';
  } else if (type === 'sub_easy') {
    const a=rnd(2,15),b=rnd(1,a); q.text=`${a} − ${b} = ?`; q.answer=a-b;
    q.hintFull='Zähle rückwärts.'; q.hintShort='Subtrahieren = wegnehmen.';
  } else if (type === 'missing_easy') {
    const a=rnd(2,10),b=rnd(1,a-1); q.text=`? + ${b} = ${a}`; q.answer=a-b;
    q.hintFull=`Was fehlt bis ${a}? Rechne ${a} − ${b}.`; q.hintShort='Ergänzungsaufgabe.';
  } else if (type === 'add') {
    const a=rnd(1,maxN),b=rnd(1,clamp(maxN-a,1,maxN)); q.text=`${a} + ${b} = ?`; q.answer=a+b;
    q.hintFull='Addiere beide Zahlen.'; q.hintShort='+';
  } else if (type === 'sub') {
    const a=rnd(2,maxN),b=rnd(1,a); q.text=`${a} − ${b} = ?`; q.answer=a-b;
    q.hintFull='Ziehe die zweite Zahl ab.'; q.hintShort='−';
  } else if (type === 'mul') {
    const a=rnd(2,clamp(Math.floor(diff*3),3,12)),b=rnd(2,clamp(Math.floor(diff*3),3,12));
    if(a*b>144) return buildBasicQ('add',diff);
    q.text=`${a} × ${b} = ?`; q.answer=a*b;
    q.hintFull=`${a} mal ${b}.`; q.hintShort='Einmaleins.';
  } else if (type === 'div') {
    const b=rnd(2,clamp(Math.floor(diff*2),2,10)),res=rnd(2,clamp(Math.floor(100/b),2,10));
    q.text=`${b*res} ÷ ${b} = ?`; q.answer=res;
    q.hintFull=`Wie oft passt ${b} in ${b*res}?`; q.hintShort='Division = aufteilen.';
  } else if (type === 'missing') {
    const op=pick(['+','−']),a=rnd(3,maxN),b=rnd(1,a-1);
    if(op==='+'){ q.text=`? + ${b} = ${a+b}`; q.answer=a; }
    else        { q.text=`${a} − ? = ${b}`;   q.answer=a-b; }
    q.hintFull='Rückwärts denken.'; q.hintShort='Lückenaufgabe.';
  } else if (type === 'compare') {
    const a=rnd(1,maxN),b=rnd(1,maxN),c=a<b?'<':a>b?'>':'=';
    q.text=`${a}  ◯  ${b}`; q.answer=c; q.mc=true; q.choices=['<','>','=']; q.format='mc';
    q.hintFull='< = kleiner, > = größer, = = gleich.'; q.hintShort='Zahlen vergleichen.';
  } else if (type === 'sort_numbers') {
    const count=rnd(3,4),nums=[];
    while(nums.length<count){ const n=rnd(2,clamp(maxN,10,80)); if(!nums.includes(n)) nums.push(n); }
    const sorted=[...nums].sort((a,b)=>a-b);
    const shuffled=[...nums].sort(()=>Math.random()-0.5);
    q.text='Sortiere von klein nach groß:'; q.format='sort';
    q.sortItems=shuffled.map(String); q.answer=sorted.join(','); q.mc=false;
    q.hintFull='Welche Zahl ist am kleinsten?'; q.hintShort='Von klein nach groß tippen.';
  } else if (type === 'sort_units') {
    const sys = pick(['length','weight','volume']);
    const def = UNITS_DEF[sys];
    const syms = def.units.map(u=>u.symbol);
    const shuffled=[...syms].sort(()=>Math.random()-0.5);
    q.type='sort_units'; q.text='Sortiere von klein nach groß:'; q.format='sort';
    q.sortItems=shuffled; q.answer=[...syms].reverse().join(','); q.mc=false;
    q.hintFull=`Denk an die Abstufungen im ${def.label}-System.`; q.hintShort='Von klein nach groß.';
  } else {
    return buildBasicQ('add', diff);
  }

  if (!q.mc && q.format === 'input') assignBasicFormat(q);
  return q;
}

// ── Format für dynamische Grundrechenaufgaben zuweisen ─────────
function assignBasicFormat(q) {
  if (q.mc) return;
  const ans = q.answer;
  if (typeof ans !== 'number') return;
  const isSmall = ans >= 0 && ans <= 50;
  const isVerySmall = ans >= 0 && ans <= 20;
  const formats = ['input'];
  if (isSmall) formats.push('slider');
  if (isVerySmall) formats.push('mc4');
  const tfTypes = ['add','sub','add_easy','sub_easy','mul','div'];
  if (tfTypes.includes(q.type)) formats.push('tf');
  const fmt = pick(formats);
  q.format = fmt;
  if (fmt === 'mc4') {
    const wrongs = new Set();
    let tries = 0;
    while (wrongs.size < 3 && tries < 30) {
      tries++;
      const w = ans + pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
      if (w !== ans && w >= 0 && !wrongs.has(w)) wrongs.add(w);
    }
    q.mc = true; q.choices = [ans,...[...wrongs]].sort(()=>Math.random()-0.5).map(String);
    q.mcFormat = 'mc4';
  } else if (fmt === 'slider') {
    q.sliderMin = Math.max(0, ans - rnd(5,15));
    q.sliderMax = ans + rnd(5,15);
    if (q.sliderMax - q.sliderMin < 10) q.sliderMax = q.sliderMin + 20;
  } else if (fmt === 'tf') {
    let fakeAns = ans + pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
    if (fakeAns < 0) fakeAns = ans + rnd(1,5);
    if (fakeAns === ans) fakeAns = ans + 3;
    q.tfCorrectShown = pick([true,false]);
    q.text = q.text.replace('= ?','= '+(q.tfCorrectShown ? ans : fakeAns));
    q.tfAnswer = q.tfCorrectShown ? 'wahr' : 'falsch';
  }
}

// ── Haupt-Dispatcher ───────────────────────────────────────────
function makeQuestion(types, diff) {
  let attempts = 0;
  while (attempts < 10) {
    attempts++;
    const type = pick(types);
    const q = buildQ(type, diff);
    if (!q || q.answer === null || q.answer === undefined) continue;
    if (isDuplicate(q)) continue;
    registerQ(q);
    return q;
  }
  const q = buildQ(pick(types), diff);
  if (q) registerQ(q);
  return q;
}

function buildQ(type, diff) {
  const stufe = clamp(Math.ceil(diff / 1.5), 1, 7);

  // Grundrechnen — dynamisch
  const basicTypes = ['add','sub','mul','div','add_easy','sub_easy','missing_easy','missing','compare','sort_numbers','sort_units'];
  if (basicTypes.includes(type)) return buildBasicQ(type, diff);

  // Punkt vor Strich
  if (['pvs_simple','pvs2','pvs3','pvs_missing','pvs_word'].includes(type))
    return dbToQ(getFromDB(DB_PVS, [type], stufe), diff);

  // Einheiten
  if (['unit_length','unit_weight','unit_volume','unit_time','unit_data','unit_word','unit_compare'].includes(type))
    return dbToQ(getFromDB(DB_UNITS, [type], stufe), diff);
  if (type === 'unit_conv')
    return dbToQ(getFromDB(DB_UNITS, ['unit_length','unit_weight','unit_volume','unit_time'], stufe), diff);

  // Prozent
  if (['pct_basic','pct_key','pct_split','pct_reverse','pct_real','pct_change','pct_trap'].includes(type))
    return dbToQ(getFromDB(DB_PCT, [type], stufe), diff);

  // Zeit
  if (['time_read','time_minutes','time_span','time_arrive','time_word'].includes(type))
    return dbToQ(getFromDB(DB_TIME, [type], stufe), diff);

  // Geometrie
  if (['geo_peri_rect','geo_area_rect','geo_triangle','geo_combined','geo_word'].includes(type))
    return dbToQ(getFromDB(DB_GEO, [type], stufe), diff);

  // Römische Zahlen
  if (['roman_single','roman_easy','roman_sub','roman_medium','roman_hard'].includes(type))
    return dbToQ(getFromDB(DB_ROMAN, [type], stufe), diff);

  // Alltagsaufgaben
  if (['alltag_home','alltag_craft','alltag_family'].includes(type))
    return dbToQ(getFromDB(DB_ALLTAG, [type], stufe), diff);

  // Bruchrechnen
  if (['bruch_basic','bruch_alltag','bruch_calc','bruch_komplex'].includes(type))
    return dbToQ(getFromDB(DB_BRUECHE, [type], stufe), diff);

  return buildBasicQ('add', diff);
}
