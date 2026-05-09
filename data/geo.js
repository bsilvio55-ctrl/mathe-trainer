/* data/geo.js — Geometrie
   Einträge: fest { text, answer, ... } ODER Generator { gen: () => ({text,answer,...}) }
   KEIN Hint verrät das Ergebnis.
*/
const DB_GEO = [

  // ══ STUFE 1 — Umfang Rechteck & Quadrat ══════════════════════
  // Generatoren (zufällige Zahlen, kontrollierte Formulierung)
  { type:'geo_peri_rect', stufe:1,
    gen:()=>{ const a=rnd(2,15); return { format:'input', text:`Ein Quadrat hat eine Seite von ${a} m.\nWie lang ist der Umfang?`, answer:4*a, hintFull:'Ein Quadrat hat 4 gleiche Seiten. Umfang = 4 × Seite.', hintShort:'4 × Seite.' }; } },
  { type:'geo_peri_rect', stufe:1,
    gen:()=>{ const l=rnd(3,15),b=rnd(2,l-1); return { format:'input', text:`Ein Rechteck ist ${l} m lang und ${b} m breit.\nWie lang ist der Umfang?`, answer:2*(l+b), hintFull:'Beim Rechteck: 2 lange + 2 kurze Seiten. Umfang = 2 × (Länge + Breite).', hintShort:'2 × (Länge + Breite).' }; } },
  { type:'geo_peri_rect', stufe:1,
    gen:()=>{ const s=rnd(3,12); return { format:'mc4', text:`Ein Quadrat mit Seite ${s} cm — Umfang?`, answer:String(4*s)+' cm', choices:[String(4*s)+' cm',String(s*s)+' cm²',String(3*s)+' cm',String(4*s+4)+' cm'], hintFull:'4 gleiche Seiten — alle zusammenzählen.', hintShort:'4 × Seite.' }; } },
  { type:'geo_peri_rect', stufe:1,
    gen:()=>{ const l=rnd(4,15),b=rnd(2,l-1); return { format:'mc4', text:`Rechteck: ${l} m × ${b} m — Umfang?`, answer:String(2*(l+b))+' m', choices:[String(2*(l+b))+' m',String(l*b)+' m²',String(l+b)+' m',String(2*(l+b)+2)+' m'], hintFull:'2 × (Länge + Breite).', hintShort:'2 × (l + b).' }; } },
  { type:'geo_peri_rect', stufe:1,
    gen:()=>{ const s=rnd(3,12); return { format:'mc4', text:`Ein Garten ist ${s} m × ${s} m groß.\nWie viel Meter Zaun brauchst du?`, answer:String(4*s)+' m', choices:[String(4*s)+' m',String(s*s)+' m²',String(3*s)+' m',String(2*s)+' m'], hintFull:'Zaun = Umfang = 4 × Seite beim Quadrat.', hintShort:'4 × Seite.' }; } },
  { type:'geo_peri_rect', stufe:1,
    gen:()=>{ const l=rnd(5,20),b=rnd(3,l-2); return { format:'input', text:`Ein Schulhof ist ${l} m lang und ${b} m breit.\nWie viel Meter Zaun braucht man?`, answer:2*(l+b), hintFull:'Umfang Rechteck = 2 × (Länge + Breite).', hintShort:'2 × (l + b).' }; } },

  // ══ STUFE 2 — Fläche Rechteck & Quadrat ══════════════════════
  { type:'geo_area_rect', stufe:2,
    gen:()=>{ const a=rnd(2,12); return { format:'input', text:`Ein Quadrat hat eine Seite von ${a} m.\nWie groß ist die Fläche?`, answer:a*a, hintFull:'Fläche Quadrat = Seite × Seite.', hintShort:'Seite × Seite.' }; } },
  { type:'geo_area_rect', stufe:2,
    gen:()=>{ const l=rnd(3,15),b=rnd(2,l-1); return { format:'input', text:`Ein Zimmer ist ${l} m lang und ${b} m breit.\nWie viele m² Teppich brauchst du?`, answer:l*b, hintFull:'Fläche = Länge × Breite.', hintShort:'Länge × Breite.' }; } },
  { type:'geo_area_rect', stufe:2,
    gen:()=>{ const l=rnd(3,10),b=rnd(2,l-1); return { format:'mc4', text:`Rechteck ${l} m × ${b} m — Fläche?`, answer:String(l*b)+' m²', choices:[String(l*b)+' m²',String(2*(l+b))+' m',String(l+b)+' m²',String(l*b+b)+' m²'], hintFull:'Fläche = Länge × Breite.', hintShort:'l × b.' }; } },
  { type:'geo_area_rect', stufe:2,
    gen:()=>{ const s=rnd(3,9); return { format:'mc4', text:`Ein Badezimmer ist ${s} m × ${s} m.\nWie viele m² Fliesen brauchst du?`, answer:String(s*s)+' m²', choices:[String(s*s)+' m²',String(4*s)+' m',String(s*s+s)+' m²',String(s*s-s)+' m²'], hintFull:'Quadrat: Seite × Seite.', hintShort:'Seite × Seite.' }; } },
  { type:'geo_area_rect', stufe:2,
    gen:()=>{ const l=rnd(4,12),b=rnd(3,l-1); return { format:'input', text:`Ein Wohnzimmer ist ${l} m × ${b} m.\nWie viele m² Laminat brauchst du?`, answer:l*b, hintFull:'Fläche = Länge × Breite.', hintShort:'l × b.' }; } },
  { type:'geo_area_rect', stufe:2,
    gen:()=>{ const l=rnd(5,15),b=rnd(3,l-2); return { format:'input', text:`Ein Garten ist ${l} m lang und ${b} m breit.\nWie groß ist die Fläche?`, answer:l*b, hintFull:'Fläche Rechteck = Länge × Breite.', hintShort:'l × b.' }; } },
  // Feste Aufgabe: Konzeptverständnis
  { type:'geo_area_rect', stufe:2, format:'mc4',
    text:'Was ist der Unterschied zwischen Umfang und Fläche?', answer:'Umfang = Rand, Fläche = innen',
    choices:['Umfang = Rand, Fläche = innen','Beides ist gleich','Umfang = innen, Fläche = Rand','Umfang ist immer größer'],
    hintFull:'Umfang = Länge des Randes (in m). Fläche = Inhalt (in m²).', hintShort:'Rand vs. Inhalt.' },

  // ══ STUFE 3 — Dreieck ════════════════════════════════════════
  { type:'geo_triangle', stufe:3,
    gen:()=>{ const a=rnd(3,10),b=rnd(3,10),c=rnd(3,10); return { format:'input', text:`Ein Dreieck hat die Seiten ${a} cm, ${b} cm und ${c} cm.\nWie lang ist der Umfang?`, answer:a+b+c, hintFull:'Umfang Dreieck = alle 3 Seiten addieren.', hintShort:'a + b + c.' }; } },
  { type:'geo_triangle', stufe:3,
    gen:()=>{ const g=pick([4,6,8,10,12]),h=pick([3,4,5,6,8]); return { format:'input', text:`Ein Dreieck hat die Grundlinie ${g} cm und die Höhe ${h} cm.\nWie groß ist die Fläche?`, answer:(g*h)/2, hintFull:'Fläche Dreieck = (Grundlinie × Höhe) ÷ 2.', hintShort:'(g × h) ÷ 2.' }; } },
  { type:'geo_triangle', stufe:3,
    gen:()=>{ const g=pick([4,6,8,10,12]),h=pick([3,4,5,6]); const a=(g*h)/2; return { format:'mc4', text:`Dreieck: Grundlinie ${g} cm, Höhe ${h} cm — Fläche?`, answer:String(a)+' cm²', choices:[String(a)+' cm²',String(g*h)+' cm²',String(a+h)+' cm²',String(g+h)+' cm²'], hintFull:'Fläche = (Grundlinie × Höhe) ÷ 2.', hintShort:'(g × h) ÷ 2.' }; } },
  { type:'geo_triangle', stufe:3,
    gen:()=>{ const a=rnd(3,8),b=rnd(3,8),c=rnd(3,8); return { format:'mc4', text:`Dreieck: Seiten ${a} m, ${b} m, ${c} m — Umfang?`, answer:String(a+b+c)+' m', choices:[String(a+b+c)+' m',String(a*b*c)+' m',String(a+b)+' m',String((a+b+c)*2)+' m'], hintFull:'Alle 3 Seiten addieren.', hintShort:'a + b + c.' }; } },
  // Feste Konzeptaufgabe
  { type:'geo_triangle', stufe:3, format:'mc4',
    text:'Wie berechnet man die Fläche eines Dreiecks?', answer:'(Grundlinie × Höhe) ÷ 2',
    choices:['(Grundlinie × Höhe) ÷ 2','Grundlinie + Höhe','Grundlinie × Höhe','3 × Seite'],
    hintFull:'Ein Dreieck ist die Hälfte eines Rechtecks mit denselben Maßen.', hintShort:'Halb so groß wie Rechteck.' },

  // ══ STUFE 4 — Kombiniert ══════════════════════════════════════
  { type:'geo_combined', stufe:4,
    gen:()=>{ const l1=rnd(4,8),b1=rnd(3,5),l2=rnd(2,3),b2=rnd(2,3); return { format:'mc4', text:`L-Form:\nRechteck A: ${l1} m × ${b1} m\nRechteck B: ${l2} m × ${b2} m\nGesamtfläche?`, answer:String(l1*b1+l2*b2)+' m²', choices:[String(l1*b1+l2*b2)+' m²',String((l1+l2)*(b1+b2))+' m²',String(l1*b1)+' m²',String(l1*b1+l2*b2+2)+' m²'], hintFull:'Zerlege in zwei Rechtecke, berechne jede Fläche einzeln, dann addieren.', hintShort:'A₁ + A₂.' }; } },
  { type:'geo_combined', stufe:4,
    gen:()=>{ const l=rnd(6,12),b=rnd(4,8),cut=rnd(2,3); return { format:'mc4', text:`Rechteck ${l} × ${b} m,\neine Ecke ${cut} × ${cut} m ausgeschnitten.\nVerbleibende Fläche?`, answer:String(l*b-cut*cut)+' m²', choices:[String(l*b-cut*cut)+' m²',String(l*b)+' m²',String(l*b-cut)+' m²',String(l*b+cut*cut)+' m²'], hintFull:'Gesamtfläche berechnen, dann Aussparung abziehen.', hintShort:'Gesamt − Aussparung.' }; } },
  { type:'geo_combined', stufe:4,
    gen:()=>{ const s=rnd(3,6); return { format:'input', text:`Zwei Quadrate nebeneinander,\njeweils Seite ${s} m.\nGesamtfläche?`, answer:2*s*s, hintFull:'Jedes Quadrat einzeln berechnen (Seite²), dann addieren.', hintShort:'2 × (Seite × Seite).' }; } },

  // ══ STUFE 5 — Alltagsaufgaben ════════════════════════════════
  { type:'geo_word', stufe:5,
    gen:()=>{ const l=rnd(5,20),b=rnd(3,l-2); return { format:'input', text:`Du möchtest einen Rasen einzäunen.\nDer Rasen ist ${l} m lang und ${b} m breit.\nWie viel Meter Zaun brauchst du?`, answer:2*(l+b), hintFull:'Der Zaun geht rund herum = Umfang = 2 × (Länge + Breite).', hintShort:'2 × (l + b).' }; } },
  { type:'geo_word', stufe:5,
    gen:()=>{ const l=rnd(4,12),b=rnd(3,l-1); return { format:'input', text:`Ein Zimmer ist ${l} m × ${b} m groß.\nWie viele m² Laminat brauchst du?`, answer:l*b, hintFull:'Für den Boden brauchst du die Fläche: Länge × Breite.', hintShort:'l × b.' }; } },
  { type:'geo_word', stufe:5,
    gen:()=>{ const s=rnd(3,10); return { format:'input', text:`Ein quadratisches Beet hat eine Seite von ${s} m.\nWie viel m² Erde brauchst du?`, answer:s*s, hintFull:'Quadrat: Fläche = Seite × Seite.', hintShort:'Seite².' }; } },
  { type:'geo_word', stufe:5,
    gen:()=>{ const l=rnd(5,20),b=rnd(3,l-2); return { format:'mc4', text:`Ein Spielplatz ist ${l} m × ${b} m.\nWie viel Meter Zaun rundum?`, answer:String(2*(l+b))+' m', choices:[String(2*(l+b))+' m',String(l*b)+' m²',String(l+b)+' m',String(2*l*b)+' m'], hintFull:'Umfang = 2 × (Länge + Breite).', hintShort:'2 × (l + b).' }; } },
  { type:'geo_word', stufe:5,
    gen:()=>{ const l=rnd(6,15),b=rnd(4,l-2); return { format:'input', text:`Ein Schwimmbecken ist ${l} m lang und ${b} m breit.\nWie groß ist die Wasserfläche?`, answer:l*b, hintFull:'Fläche = Länge × Breite.', hintShort:'l × b.' }; } },
  { type:'geo_word', stufe:5,
    gen:()=>{ const g=pick([4,6,8,10]),h=pick([3,4,5,6]); return { format:'input', text:`Ein dreieckiges Beet hat Grundlinie ${g} m und Höhe ${h} m.\nWie groß ist die Fläche?`, answer:(g*h)/2, hintFull:'Fläche Dreieck = (Grundlinie × Höhe) ÷ 2.', hintShort:'(g × h) ÷ 2.' }; } },
];
