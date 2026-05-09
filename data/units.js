/* data/units.js — Einheiten mit Generatoren */
const DB_UNITS = [
  // ══ STUFE 1 — Länge ══════════════════════════════════════════
  { type:'unit_length', stufe:1,
    gen:()=>{ const m=rnd(2,10); return { format:'input', text:`Ein Seil ist ${m} Meter lang.\nWie viele Zentimeter sind das?`, answer:m*100, hintFull:'1 Meter = 100 Zentimeter. Multipliziere mit 100.', hintShort:'1 m = 100 cm.' }; } },
  { type:'unit_length', stufe:1,
    gen:()=>{ const m=rnd(1,9),cm=pick([10,20,25,30,40,50,75]); return { format:'mc4', text:`Ein Brett ist ${m} m und ${cm} cm lang.\nWie viele cm insgesamt?`, answer:String(m*100+cm), choices:[String(m*100+cm),String(m+cm),String(m*100),String(m*100+cm+10)], hintFull:'Erst m in cm (×100), dann addieren.', hintShort:'m×100 + cm.' }; } },
  { type:'unit_length', stufe:1,
    gen:()=>{ const km=rnd(2,8); return { format:'input', text:`Ein Weg ist ${km} km lang.\nWie viele Meter sind das?`, answer:km*1000, hintFull:'1 km = 1000 m. Multipliziere mit 1000.', hintShort:'1 km = 1000 m.' }; } },
  { type:'unit_length', stufe:1,
    gen:()=>{ const cm=pick([10,20,30,40,50,60,70,80,90]); return { format:'mc4', text:`${cm} cm = wie viele Millimeter?`, answer:String(cm*10), choices:[String(cm*10),String(cm),String(cm*100),String(cm+10)], hintFull:'1 cm = 10 mm. Multipliziere mit 10.', hintShort:'1 cm = 10 mm.' }; } },
  { type:'unit_length', stufe:1,
    gen:()=>{ const a=rnd(3,15),b=rnd(1,a-1); const bigger=a>b?`${a} m`:`${b*100} cm`; const smaller=a>b?`${b*100} cm`:`${a} m`; const ans=a>b?`${a} m`:`${b*100} cm`; return { format:'mc', text:`Was ist länger: ${a} m oder ${b*100} cm?`, answer:ans, choices:[`${a} m`,`${b*100} cm`], hintFull:`Rechne beide in dieselbe Einheit um (1 m = 100 cm).`, hintShort:'Beide in cm umrechnen.' }; } },

  // ══ STUFE 2 — Gewicht & Volumen ══════════════════════════════
  { type:'unit_weight', stufe:2,
    gen:()=>{ const kg=rnd(2,8); return { format:'input', text:`Ein Paket wiegt ${kg} kg.\nWie viele Gramm sind das?`, answer:kg*1000, hintFull:'1 kg = 1000 g. Multipliziere mit 1000.', hintShort:'1 kg = 1000 g.' }; } },
  { type:'unit_weight', stufe:2,
    gen:()=>{ const kg=rnd(1,5),g=pick([100,200,250,500,750]); return { format:'input', text:`Ein Paket wiegt ${kg} kg und ${g} g.\nWie viele Gramm insgesamt?`, answer:kg*1000+g, hintFull:'kg in g umrechnen (×1000), dann addieren.', hintShort:'kg×1000 + g.' }; } },
  { type:'unit_weight', stufe:2,
    gen:()=>{ const g=pick([500,1000,1500,2000,2500,3000,4000,5000]); return { format:'mc4', text:`${g} g = wie viele kg?`, answer:String(g/1000), choices:[String(g/1000),String(g*1000),String(g/100),String(g/10)], hintFull:'1000 g = 1 kg. Teile durch 1000.', hintShort:'÷ 1000 = kg.' }; } },
  { type:'unit_weight', stufe:2,
    gen:()=>{ const kg=rnd(1,8); const missing=pick([100,200,250,500]); return { format:'input', text:`Du hast ${kg*1000-missing} g.\nWie viel fehlt noch bis ${kg} kg?`, answer:missing, hintFull:`${kg} kg = ${kg*1000} g. Subtrahiere.`, hintShort:'Ziel in g − vorhanden.' }; } },
  { type:'unit_volume', stufe:2,
    gen:()=>{ const l=rnd(2,8); return { format:'input', text:`Eine Flasche enthält ${l} Liter.\nWie viele Milliliter sind das?`, answer:l*1000, hintFull:'1 l = 1000 ml. Multipliziere mit 1000.', hintShort:'1 l = 1000 ml.' }; } },
  { type:'unit_volume', stufe:2,
    gen:()=>{ const l=rnd(1,5),ml=pick([100,200,250,500,750]); return { format:'input', text:`Ein Eimer fasst ${l} l und ${ml} ml.\nWie viele ml insgesamt?`, answer:l*1000+ml, hintFull:'l in ml (×1000), dann addieren.', hintShort:'l×1000 + ml.' }; } },
  { type:'unit_volume', stufe:2,
    gen:()=>{ const ml=pick([250,500,750]); const l=rnd(1,3); return { format:'input', text:`Du hast ${l*1000-ml} ml.\nWie viel fehlt noch bis ${l} Liter?`, answer:ml, hintFull:`${l} l = ${l*1000} ml. Subtrahiere.`, hintShort:'Ziel in ml − vorhanden.' }; } },

  // ══ STUFE 3 — Zeit & Daten ════════════════════════════════════
  { type:'unit_time', stufe:3,
    gen:()=>{ const h=rnd(1,5); return { format:'input', text:`${h} Stunde${h>1?'n':''} = wie viele Minuten?`, answer:h*60, hintFull:'1 Stunde = 60 Minuten. Multipliziere mit 60.', hintShort:'1 h = 60 min.' }; } },
  { type:'unit_time', stufe:3,
    gen:()=>{ const h=rnd(1,3),min=pick([10,15,20,25,30,45]); return { format:'mc4', text:`${h} Stunde${h>1?'n':''} und ${min} Minuten = wie viele Minuten?`, answer:String(h*60+min), choices:[String(h*60+min),String(h+min),String(h*60),String(h*60+min+10)], hintFull:'Erst h in min (×60), dann addieren.', hintShort:'h×60 + min.' }; } },
  { type:'unit_time', stufe:3,
    gen:()=>{ const min=pick([60,90,120,150,180,240]); return { format:'mc4', text:`${min} Minuten = wie viele Stunden?`, answer:String(min/60), choices:[String(min/60),String(min*60),String(min+60),String(min/60+1)], hintFull:'60 Minuten = 1 Stunde. Teile durch 60.', hintShort:'÷ 60 = Stunden.' }; } },
  { type:'unit_data', stufe:3, format:'mc4',
    text:'1 kB = wie viele Byte? (Dezimalsystem)', answer:'1000',
    choices:['1000','1024','100','10'],
    hintFull:'Im Dezimalsystem: kB, MB, GB verwenden Faktor 1000.', hintShort:'kB = dezimal → ×1000.' },
  { type:'unit_data', stufe:3,
    gen:()=>{ const mb=pick([1,2,5,10]); return { format:'mc4', text:`${mb} MB = wie viele kB? (Dezimalsystem)`, answer:String(mb*1000), choices:[String(mb*1000),String(mb*1024),String(mb*100),String(mb+1000)], hintFull:'Im Dezimalsystem: 1 MB = 1000 kB.', hintShort:'MB→kB: ×1000.' }; } },

  // ══ STUFE 4 — Sachaufgaben ════════════════════════════════════
  { type:'unit_word', stufe:4,
    gen:()=>{ const kg=rnd(1,5),g=pick([100,200,500,750]); return { format:'input', text:`Du hast ${kg} kg Mehl und kaufst noch ${g} g dazu.\nWie viele Gramm hast du insgesamt?`, answer:kg*1000+g, hintFull:'kg in g umrechnen (×1000), dann addieren.', hintShort:'kg×1000 + g.' }; } },
  { type:'unit_word', stufe:4,
    gen:()=>{ const km=rnd(1,8),m=pick([100,200,250,500,750]); return { format:'input', text:`Eine Strecke ist ${km} km und ${m} m lang.\nWie viele Meter insgesamt?`, answer:km*1000+m, hintFull:'km in m umrechnen (×1000), dann addieren.', hintShort:'km×1000 + m.' }; } },
  { type:'unit_word', stufe:4,
    gen:()=>{ const h=rnd(1,3),min=pick([10,15,20,25,30,45]); return { format:'mc4', text:`Du lernst ${h} Stunde${h>1?'n':''} und ${min} Minuten.\nWie viele Minuten insgesamt?`, answer:String(h*60+min), choices:[String(h*60+min),String(h+min),String(h*60),String(h*60+min+5)], hintFull:'h in min (×60), dann addieren.', hintShort:'h×60 + min.' }; } },
  { type:'unit_word', stufe:4,
    gen:()=>{ const m=rnd(1,3),cm=pick([10,20,25,50,75]); const b=pick([30,40,50,60,70,80,90]); return { format:'input', text:`Brett A: ${m} m ${cm} cm lang.\nBrett B: ${b} cm lang.\nWie lang sind beide in cm?`, answer:m*100+cm+b, hintFull:'Brett A in cm umrechnen, dann addieren.', hintShort:'m×100 + cm, dann + Brett B.' }; } },

  // ══ STUFE 5 — Vergleiche & Meister ═══════════════════════════
  { type:'unit_compare', stufe:5,
    gen:()=>{ const l=rnd(2,6); const ml=l*1000-pick([100,200,300,500]); return { format:'mc', text:`Was ist mehr: ${l} l oder ${ml} ml?`, answer:`${l} l`, choices:[`${l} l`,`${ml} ml`], hintFull:`${l} l in ml umrechnen (×1000), dann vergleichen.`, hintShort:'l in ml, dann vergleichen.' }; } },
  { type:'unit_compare', stufe:5,
    gen:()=>{ const m=rnd(2,8); const cm=m*100-pick([10,20,30,50]); return { format:'mc', text:`Was ist länger: ${m} m oder ${cm} cm?`, answer:`${m} m`, choices:[`${m} m`,`${cm} cm`], hintFull:`${m} m in cm (×100) umrechnen, dann vergleichen.`, hintShort:'m in cm, dann vergleichen.' }; } },
  { type:'unit_compare', stufe:5,
    gen:()=>{ const kg=rnd(2,5); const g=kg*1000-pick([100,200,300,500]); return { format:'mc', text:`Was ist schwerer: ${kg} kg oder ${g} g?`, answer:`${kg} kg`, choices:[`${kg} kg`,`${g} g`], hintFull:`${kg} kg in g (×1000) umrechnen, dann vergleichen.`, hintShort:'kg in g, dann vergleichen.' }; } },
  { type:'unit_conv', stufe:5,
    gen:()=>{ const km=rnd(2,10); return { format:'input', text:`${km} km = wie viele Meter?`, answer:km*1000, hintFull:'1 km = 1000 m. Multipliziere mit 1000.', hintShort:'1 km = 1000 m.' }; } },
  { type:'unit_conv', stufe:5,
    gen:()=>{ const g=pick([1000,2000,3000,4000,5000]); return { format:'mc4', text:`${g} g = wie viele Kilogramm?`, answer:String(g/1000), choices:[String(g/1000),String(g*1000),String(g/100),String(g/10)], hintFull:'1000 g = 1 kg. Teile durch 1000.', hintShort:'÷1000 = kg.' }; } },
  { type:'unit_conv', stufe:5,
    gen:()=>{ const ml=pick([1000,2000,3000,4000,5000]); return { format:'mc4', text:`${ml} ml = wie viele Liter?`, answer:String(ml/1000), choices:[String(ml/1000),String(ml*1000),String(ml/100),String(ml/10)], hintFull:'1000 ml = 1 l. Teile durch 1000.', hintShort:'÷1000 = l.' }; } },

  // ══ SORTIERAUFGABEN ══════════════════════════════════════════

  // ── Stufe 3: Gewicht — Einkaufsliste Lebensmittel ────────────
  { type:'unit_sort', stufe:3, gen:()=>{
    const dir = pick(['asc','desc']);
    const items = pick([
      ['10 g Hefe','500 g Mehl','1 kg Zucker','5 kg Kartoffeln'],
      ['5 g Salz','200 g Butter','1 kg Äpfel','3 kg Orangen'],
      ['20 g Gewürze','250 g Käse','2 kg Mehl','10 kg Kartoffelsack'],
      ['50 g Nüsse','400 g Joghurt','1 kg Tomaten','4 kg Wassermelone'],
    ]);
    const toG = s => { const n=parseFloat(s.replace(',','.')); if(s.includes('kg'))return n*1000; return n; };
    const sorted = [...items].sort((a,b)=>toG(a)-toG(b));
    const answer = dir==='asc' ? sorted.join(',') : [...sorted].reverse().join(',');
    const shuffled = [...items].sort(()=>Math.random()-.5);
    const ctx = pick(['Deine Einkaufsliste für die Woche','Zutaten für das Abendessen','Vorräte für das Wochenende']);
    return { format:'sort', sortDir:dir, sortItems:shuffled, answer,
      text:`${ctx}:\nSortiere die Mengen von ${dir==='asc'?'Klein → Groß':'Groß → Klein'}.`,
      hintFull:'Rechne alles in g um: 1 kg = 1000 g, dann vergleichen.',
      hintShort:'Alles in g, dann sortieren.' };
  }},

  // ── Stufe 3: Länge — Baumaterial Bretter ─────────────────────
  { type:'unit_sort', stufe:3, gen:()=>{
    const dir = pick(['asc','desc']);
    const items = pick([
      ['30 cm','80 cm','1,5 m','3 m'],
      ['20 cm','50 cm','1 m','2,5 m'],
      ['45 cm','90 cm','2 m','4 m'],
      ['25 cm','60 cm','1,2 m','3,5 m'],
    ]);
    const toCm = s => { const n=parseFloat(s.replace(',','.')); return s.includes('m')&&!s.includes('cm')?n*100:n; };
    const sorted = [...items].sort((a,b)=>toCm(a)-toCm(b));
    const answer = dir==='asc' ? sorted.join(',') : [...sorted].reverse().join(',');
    const shuffled = [...items].sort(()=>Math.random()-.5);
    const ctx = pick(['Bretter für den Zaun','Holzlatten für das Regal','Dachlatten vom Baumarkt']);
    return { format:'sort', sortDir:dir, sortItems:shuffled, answer,
      text:`${ctx}:\nSortiere die Längen von ${dir==='asc'?'Klein → Groß':'Groß → Klein'}.`,
      hintFull:'Rechne alles in cm um: 1 m = 100 cm, dann vergleichen.',
      hintShort:'Alles in cm, dann sortieren.' };
  }},

  // ── Stufe 3: Zeit — Kochzeiten / Wartezeiten ─────────────────
  { type:'unit_sort', stufe:3, gen:()=>{
    const dir = pick(['asc','desc']);
    const items = pick([
      ['5 min','20 min','1 h','2 h'],
      ['10 min','45 min','1,5 h','3 h'],
      ['3 min','30 min','1 h','2,5 h'],
      ['15 min','40 min','2 h','4 h'],
    ]);
    const toMin = s => { const n=parseFloat(s.replace(',','.')); return s.includes('h')?n*60:n; };
    const sorted = [...items].sort((a,b)=>toMin(a)-toMin(b));
    const answer = dir==='asc' ? sorted.join(',') : [...sorted].reverse().join(',');
    const shuffled = [...items].sort(()=>Math.random()-.5);
    const ctx = pick([
      'Rezept für den Sonntagsbraten — verschiedene Garzeiten',
      'Backplan für Weihnachtsplätzchen',
      'Kochplan für das Abendessen',
    ]);
    return { format:'sort', sortDir:dir, sortItems:shuffled, answer,
      text:`${ctx}:\nSortiere die Zeiten von ${dir==='asc'?'Klein → Groß':'Groß → Klein'}.`,
      hintFull:'Rechne alles in Minuten um: 1 h = 60 min, dann vergleichen.',
      hintShort:'Alles in min, dann sortieren.' };
  }},

  // ── Stufe 3: Entfernung — Schulweg / Stadtplan ───────────────
  { type:'unit_sort', stufe:3, gen:()=>{
    const dir = pick(['asc','desc']);
    const items = pick([
      ['300 m','800 m','2 km','5 km'],
      ['500 m','1 km','3 km','8 km'],
      ['200 m','600 m','1,5 km','4 km'],
      ['400 m','1 km','2,5 km','6 km'],
    ]);
    const toM = s => { const n=parseFloat(s.replace(',','.')); return s.includes('km')?n*1000:n; };
    const sorted = [...items].sort((a,b)=>toM(a)-toM(b));
    const answer = dir==='asc' ? sorted.join(',') : [...sorted].reverse().join(',');
    const shuffled = [...items].sort(()=>Math.random()-.5);
    const ctx = pick([
      'Entfernungen auf dem Schulweg',
      'Abstände auf dem Stadtplan',
      'Strecken im Wohnviertel',
    ]);
    return { format:'sort', sortDir:dir, sortItems:shuffled, answer,
      text:`${ctx}:\nSortiere die Entfernungen von ${dir==='asc'?'Klein → Groß':'Groß → Klein'}.`,
      hintFull:'Rechne alles in Meter um: 1 km = 1000 m, dann vergleichen.',
      hintShort:'Alles in m, dann sortieren.' };
  }},

  // ── Stufe 4: Volumen — Getränke / Behälter ───────────────────
  { type:'unit_sort', stufe:4, gen:()=>{
    const dir = pick(['asc','desc']);
    const items = pick([
      ['200 ml','500 ml','1 l','3 l'],
      ['100 ml','750 ml','2 l','5 l'],
      ['250 ml','1,5 l','2,5 l','10 l'],
      ['330 ml','500 ml','1 l','8 l'],
    ]);
    const toMl = s => { const n=parseFloat(s.replace(',','.')); return s.includes('l')&&!s.includes('ml')?n*1000:n; };
    const sorted = [...items].sort((a,b)=>toMl(a)-toMl(b));
    const answer = dir==='asc' ? sorted.join(',') : [...sorted].reverse().join(',');
    const shuffled = [...items].sort(()=>Math.random()-.5);
    const ctx = pick(['Getränke für die Party','Behälter im Lager','Flaschen und Kanister im Keller']);
    return { format:'sort', sortDir:dir, sortItems:shuffled, answer,
      text:`${ctx}:\nSortiere die Mengen von ${dir==='asc'?'Klein → Groß':'Groß → Klein'}.`,
      hintFull:'Rechne alles in ml um: 1 l = 1000 ml, dann vergleichen.',
      hintShort:'Alles in ml, dann sortieren.' };
  }},

  // ── Stufe 4: Gewicht — Baumaterial / Werkstatt ───────────────
  { type:'unit_sort', stufe:4, gen:()=>{
    const dir = pick(['asc','desc']);
    const items = pick([
      ['200 g','800 g','2 kg','15 kg'],
      ['500 g','1 kg','5 kg','25 kg'],
      ['100 g','600 g','3 kg','20 kg'],
      ['300 g','1,5 kg','8 kg','50 kg'],
    ]);
    const toG = s => { const n=parseFloat(s.replace(',','.')); return s.includes('kg')?n*1000:n; };
    const sorted = [...items].sort((a,b)=>toG(a)-toG(b));
    const answer = dir==='asc' ? sorted.join(',') : [...sorted].reverse().join(',');
    const shuffled = [...items].sort(()=>Math.random()-.5);
    const ctx = pick(['Material für die Baustelle','Werkzeug und Schrauben im Lager','Säcke im Keller']);
    return { format:'sort', sortDir:dir, sortItems:shuffled, answer,
      text:`${ctx}:\nSortiere das Gewicht von ${dir==='asc'?'Klein → Groß':'Groß → Klein'}.`,
      hintFull:'Rechne alles in g um: 1 kg = 1000 g, dann vergleichen.',
      hintShort:'Alles in g, dann sortieren.' };
  }},

  // ── Stufe 4: Entfernung — Wanderwege (gemischte Einheiten) ───
  { type:'unit_sort', stufe:4, gen:()=>{
    const dir = pick(['asc','desc']);
    const items = pick([
      ['750 m','1,5 km','3000 m','5 km'],
      ['500 m','0,75 km','2 km','4500 m'],
      ['1200 m','2,5 km','0,8 km','6 km'],
      ['400 m','1 km','3500 m','0,6 km'],
    ]);
    const toM = s => { const n=parseFloat(s.replace(',','.')); return s.includes('km')?n*1000:n; };
    const sorted = [...items].sort((a,b)=>toM(a)-toM(b));
    const answer = dir==='asc' ? sorted.join(',') : [...sorted].reverse().join(',');
    const shuffled = [...items].sort(()=>Math.random()-.5);
    const ctx = pick([
      'Du planst eine Wanderung — verschiedene Etappen',
      'Wanderwege im Nationalpark',
      'Streckenlängen beim Wandertag',
    ]);
    return { format:'sort', sortDir:dir, sortItems:shuffled, answer,
      text:`${ctx}:\nSortiere die Längen von ${dir==='asc'?'Klein → Groß':'Groß → Klein'}.`,
      hintFull:'Rechne alles in m um: 1 km = 1000 m. Achtung: 0,75 km = 750 m!',
      hintShort:'Alles in m, Kommazahlen nicht vergessen.' };
  }},

  // ── Stufe 4: Zeit — Reisezeiten (gemischte Einheiten) ────────
  { type:'unit_sort', stufe:4, gen:()=>{
    const dir = pick(['asc','desc']);
    const items = pick([
      ['20 min','0,5 h','90 min','2 h'],
      ['15 min','45 min','1,5 h','3 h'],
      ['30 min','0,75 h','2 h','150 min'],
      ['10 min','1 h','75 min','2,5 h'],
    ]);
    const toMin = s => { const n=parseFloat(s.replace(',','.')); return s.includes('h')?n*60:n; };
    const sorted = [...items].sort((a,b)=>toMin(a)-toMin(b));
    const answer = dir==='asc' ? sorted.join(',') : [...sorted].reverse().join(',');
    const shuffled = [...items].sort(()=>Math.random()-.5);
    const ctx = pick([
      'Reisezeiten für den Familienausflug',
      'Fahrtzeiten mit Bus und Bahn',
      'Verschiedene Wege zur Arbeit',
    ]);
    return { format:'sort', sortDir:dir, sortItems:shuffled, answer,
      text:`${ctx}:\nSortiere die Fahrtzeiten von ${dir==='asc'?'Klein → Groß':'Groß → Klein'}.`,
      hintFull:'Rechne alles in Minuten um: 1 h = 60 min. Achtung: 0,5 h = 30 min!',
      hintShort:'Alles in min, Kommazahlen beachten.' };
  }},

  // ── Stufe 5: Länge — Zaunpfähle / Latten (mm bis m) ─────────
  { type:'unit_sort', stufe:5, gen:()=>{
    const dir = pick(['asc','desc']);
    const items = pick([
      ['5 mm','3 cm','40 cm','2 m','8 m'],
      ['2 mm','1 cm','25 cm','1,5 m','6 m'],
      ['8 mm','5 cm','60 cm','3 m','12 m'],
      ['4 mm','2 cm','50 cm','2,5 m','9 m'],
    ]);
    const toMm = s => { const n=parseFloat(s.replace(',','.')); if(s.includes('cm'))return n*10; if((s.includes('m ')|| s.endsWith('m'))&&!s.includes('cm')&&!s.includes('mm'))return n*1000; return n; };
    const sorted = [...items].sort((a,b)=>toMm(a)-toMm(b));
    const answer = dir==='asc' ? sorted.join(',') : [...sorted].reverse().join(',');
    const shuffled = [...items].sort(()=>Math.random()-.5);
    const ctx = pick(['Zaunpfähle und Latten — verschiedene Längen','Holzstücke für den Carport','Bauteile für das Gartentor']);
    return { format:'sort', sortDir:dir, sortItems:shuffled, answer,
      text:`${ctx}:\nSortiere von ${dir==='asc'?'Klein → Groß':'Groß → Klein'}.`,
      hintFull:'Rechne alles in mm um: 1 cm = 10 mm, 1 m = 1000 mm.',
      hintShort:'Alles in mm, dann sortieren.' };
  }},

  // ── Stufe 5: Fläche — Garten (cm² und m² gemischt) ───────────
  { type:'unit_sort', stufe:5, gen:()=>{
    const dir = pick(['asc','desc']);
    const items = pick([
      ['5000 cm²','1 m²','3 m²','25000 cm²'],
      ['2000 cm²','0,5 m²','2 m²','15000 cm²'],
      ['8000 cm²','1,5 m²','4 m²','30000 cm²'],
      ['3000 cm²','0,8 m²','2,5 m²','20000 cm²'],
    ]);
    // 1 m² = 10000 cm²
    const toCm2 = s => { const n=parseFloat(s.replace(',','.')); return s.includes('m²')&&!s.includes('cm²')?n*10000:n; };
    const sorted = [...items].sort((a,b)=>toCm2(a)-toCm2(b));
    const answer = dir==='asc' ? sorted.join(',') : [...sorted].reverse().join(',');
    const shuffled = [...items].sort(()=>Math.random()-.5);
    const ctx = pick([
      'Beete im Garten — verschiedene Größen',
      'Rasenflächen und Beete neu anlegen',
      'Gartenplan: Gemüsebeet, Blumenbeet und Terrasse',
    ]);
    return { format:'sort', sortDir:dir, sortItems:shuffled, answer,
      text:`${ctx}:\nSortiere die Flächen von ${dir==='asc'?'Klein → Groß':'Groß → Klein'}.`,
      hintFull:'Rechne alles in cm² um: 1 m² = 10.000 cm². Dann vergleichen.',
      hintShort:'1 m² = 10.000 cm², dann sortieren.' };
  }},
];
