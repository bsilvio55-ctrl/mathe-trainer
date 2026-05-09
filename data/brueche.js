/* data/brueche.js — Bruchrechnen (einfache Brüche im Alltag)
   Nur einfache Brüche: 1/2, 1/3, 1/4, 3/4, 2/3 — alles kopfrechenbar.
   Stufe 1: Brüche verstehen und erkennen
   Stufe 2: Brüche im Alltag anwenden
   Stufe 3: Brüche berechnen und vergleichen
   Stufe 4: Brüche kombiniert mit Alltagssituationen
*/
const DB_BRUECHE = [

  // ══ STUFE 1 — Brüche verstehen und erkennen ═════════════════════

  { type:'bruch_basic', stufe:1,
    gen:()=>{ const g=pick([4,6,8,10,12]); const h=g/2;
      return { format:'input', text:`Was ist die Hälfte von ${g}?`, answer:h, hintFull:`Die Hälfte bedeutet: durch 2 teilen. Rechne: ${g} ÷ 2.`, hintShort:'Durch 2 teilen.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ const g=pick([4,8,12,16,20]); const v=g/4;
      return { format:'input', text:`Was ist ein Viertel (1/4) von ${g}?`, answer:v, hintFull:`Ein Viertel bedeutet: durch 4 teilen. Rechne: ${g} ÷ 4.`, hintShort:'Durch 4 teilen.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ const g=pick([6,9,12,15,18]); const d=g/3;
      return { format:'input', text:`Was ist ein Drittel (1/3) von ${g}?`, answer:d, hintFull:`Ein Drittel bedeutet: durch 3 teilen. Rechne: ${g} ÷ 3.`, hintShort:'Durch 3 teilen.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ const stuecke=pick([4,6,8,10]); const isst=stuecke/2;
      return { format:'mc4', text:`Eine Pizza hat ${stuecke} Stücke.\nDu isst die Hälfte (1/2) davon.\nWie viele Stücke isst du?`, answer:String(isst), choices:[String(isst),String(isst+1),String(isst-1),String(isst+2)], hintFull:`Die Hälfte bedeutet: durch 2 teilen. Rechne: ${stuecke} ÷ 2.`, hintShort:'Hälfte = ÷ 2.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ const g=pick([8,12,16,20]); const v=g/4*3;
      return { format:'input', text:`Was sind drei Viertel (3/4) von ${g}?`, answer:v, hintFull:`Zuerst ein Viertel berechnen: ${g} ÷ 4 = ${g/4}. Diesen Wert dann mit 3 multiplizieren.`, hintShort:'(÷ 4) × 3.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ return { format:'mc4', text:`Welcher Bruchteil ist größer:\n1/2 oder 1/4?`, answer:'1/2', choices:['1/2','1/4','beide gleich','keiner von beiden'], hintFull:'Stell dir eine Pizza vor: Eine Hälfte ist ein großes Stück, ein Viertel ein kleineres. Welcher Bruchteil ist größer?', hintShort:'1/2 ist größer als 1/4.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ return { format:'mc4', text:`Welcher Bruchteil ist kleiner:\n1/3 oder 1/2?`, answer:'1/3', choices:['1/3','1/2','beide gleich','2/3'], hintFull:'Je größer die Zahl unten (Nenner), desto kleiner der Bruchteil. Welcher Nenner ist größer — 3 oder 2?', hintShort:'Größerer Nenner = kleinerer Wert.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ const g=pick([2,4,6,8,10]); const h=g/2;
      return { format:'mc4', text:`Die Hälfte von ${g} ist ${h+1}.\nStimmt das?`, answer:'Nein', choices:['Nein','Ja'], hintFull:`Die Hälfte bedeutet: durch 2 teilen. Rechne: ${g} ÷ 2. Ist das Ergebnis ${h+1}?`, hintShort:`1/2 von ${g}: durch 2 teilen.` }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ const stuecke=pick([8,12]); const viertel=stuecke/4;
      return { format:'input', text:`Du schneidest einen Kuchen in ${stuecke} gleiche Stücke.\nWie viele Stücke sind ein Viertel (1/4) des Kuchens?`, answer:viertel, hintFull:`Ein Viertel bedeutet: durch 4 teilen. Rechne: ${stuecke} ÷ 4.`, hintShort:'Gesamtzahl ÷ 4.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ return { format:'mc4', text:`Ein Glas ist halbvoll.\nWelcher Bruchteil beschreibt das?`, answer:'1/2', choices:['1/2','1/4','1/3','3/4'], hintFull:'Halbvoll bedeutet: genau die Hälfte ist gefüllt. Welches Zeichen steht für „die Hälfte"?', hintShort:'Halb = 1/2.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ const g=pick([6,9,12,15]); const d=g/3;
      return { format:'mc4', text:`Du teilst ${g} Bonbons gleichmäßig auf 3 Kinder auf.\nWie viele bekommt jedes Kind?\n(Das ist 1/3 von ${g}.)`, answer:String(d), choices:[String(d),String(d+1),String(d+2),String(d-1)], hintFull:`1/3 bedeutet: durch 3 teilen. Rechne: ${g} ÷ 3.`, hintShort:'÷ 3.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ return { format:'mc4', text:`Was ist größer: 3/4 oder 1/2?`, answer:'3/4', choices:['3/4','1/2','beide gleich','1/4'], hintFull:'Stell dir vor: 3/4 = drei Viertel, 1/2 = zwei Viertel. Was ist mehr — zwei oder drei Viertel?', hintShort:'3/4 > 1/2.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ const g=pick([4,8,12,20]); const h=g/2;
      return { format:'mc4', text:`Die Hälfte von ${g} ist ${h}.\nStimmt das?`, answer:'Ja', choices:['Ja','Nein'], hintFull:`Rechne: ${g} ÷ 2. Kommt ${h} heraus?`, hintShort:`${g} ÷ 2 ausrechnen.` }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ const g=pick([6,9,12,18]); const d=g/3; const zd=d*2;
      return { format:'input', text:`Was sind zwei Drittel (2/3) von ${g}?`, answer:zd, hintFull:`Zuerst ein Drittel berechnen: ${g} ÷ 3 = ${d}. Dann diesen Wert mit 2 multiplizieren.`, hintShort:'(÷ 3) × 2.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ return { format:'mc4', text:`Du hast eine Tafel Schokolade mit 12 Stücken.\nDein Freund bekommt 1/4 davon.\nWie viele Stücke sind das?`, answer:'3', choices:['3','4','2','6'], hintFull:'1/4 bedeutet: durch 4 teilen. Rechne: 12 ÷ 4.', hintShort:'12 ÷ 4.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ return { format:'mc4', text:`Welcher Bruchteil bedeutet „ein halbes"?`, answer:'1/2', choices:['1/2','1/4','1/3','2/3'], hintFull:'Der Strich im Bruchteil bedeutet „geteilt durch". „Ein halbes" heißt: 1 geteilt durch 2.', hintShort:'1/2 = ein halb.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ const g=pick([4,8,12,16]); const v=g/4;
      return { format:'mc4', text:`Ein Viertel von ${g} ist ${v+1}.\nStimmt das?`, answer:'Nein', choices:['Nein','Ja'], hintFull:`1/4 bedeutet: durch 4 teilen. Rechne: ${g} ÷ 4. Ist das Ergebnis ${v+1}?`, hintShort:`${g} ÷ 4 ausrechnen.` }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ return { format:'mc4', text:`Du isst 1/2 einer Pizza und dein Bruder isst 1/4.\nWer hat mehr gegessen?`, answer:'Du', choices:['Du','Dein Bruder','beide gleich viel','keiner von beiden'], hintFull:'1/2 = zwei Viertel, 1/4 = ein Viertel. Wer hat den größeren Anteil bekommen?', hintShort:'1/2 > 1/4.' }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ const g=pick([6,9,12,15,18]); const d=g/3;
      return { format:'mc4', text:`1/3 von ${g} ist ${d}.\nStimmt das?`, answer:'Ja', choices:['Ja','Nein'], hintFull:`Rechne: ${g} ÷ 3. Kommt ${d} heraus?`, hintShort:`${g} ÷ 3 ausrechnen.` }; } },

  { type:'bruch_basic', stufe:1,
    gen:()=>{ return { format:'mc4', text:`Sortiere diese Brüche von klein nach groß:\n1/4, 1/2, 3/4`, answer:'1/4, 1/2, 3/4', choices:['1/4, 1/2, 3/4','1/2, 1/4, 3/4','3/4, 1/2, 1/4','1/4, 3/4, 1/2'], hintFull:'Stell dir alles als Viertel vor: 1/4 = ein Viertel, 1/2 = zwei Viertel, 3/4 = drei Viertel. Sortiere von klein nach groß.', hintShort:'Als Viertel denken: 1, 2, 3.' }; } },


  // ══ STUFE 2 — Brüche im Alltag anwenden ═════════════════════════

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const ml=pick([400,600,800,1000]); const h=ml/2;
      return { format:'input', text:`Du hast eine Flasche mit ${ml} ml Saft.\nDu trinkst die Hälfte (1/2) davon.\nWie viele ml hast du getrunken?`, answer:h, hintFull:`1/2 bedeutet: durch 2 teilen. Rechne: ${ml} ÷ 2.`, hintShort:'÷ 2.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const g=pick([200,400,600,800]); const v=g/4*3;
      return { format:'input', text:`Ein Rezept braucht ${g} g Mehl.\nDu möchtest nur 3/4 davon nehmen.\nWie viele Gramm sind das?`, answer:v, hintFull:`Zuerst 1/4 berechnen: ${g} ÷ 4 = ${g/4}. Dann diesen Wert mit 3 multiplizieren.`, hintShort:'(÷ 4) × 3.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const km=pick([6,9,12,15,18]); const d=km/3;
      return { format:'input', text:`Du gehst ${km} km spazieren.\nNach 1/3 der Strecke machst du eine Pause.\nNach wie vielen km rastest du?`, answer:d, hintFull:`1/3 bedeutet: durch 3 teilen. Rechne: ${km} ÷ 3.`, hintShort:'÷ 3.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const preis=pick([20,40,60,80,100]); const h=preis/2;
      return { format:'input', text:`Ein T-Shirt kostet ${preis} €.\nEs ist auf die Hälfte (1/2) reduziert.\nWas zahlst du?`, answer:h, hintFull:`Die Hälfte bedeutet: durch 2 teilen. Rechne: ${preis} ÷ 2.`, hintShort:'Preis ÷ 2.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const min=pick([60,120,180]); const v=min/4;
      return { format:'input', text:`Ein Film dauert ${min} Minuten.\nNach 1/4 der Laufzeit gibt es eine kurze Pause.\nNach wie vielen Minuten ist das?`, answer:v, hintFull:`1/4 bedeutet: durch 4 teilen. Rechne: ${min} ÷ 4.`, hintShort:'÷ 4.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const pers=pick([3,6,9,12]); const d=pers/3;
      return { format:'input', text:`Ihr seid ${pers} Personen.\nEin Drittel (1/3) von euch möchte Pizza, der Rest Pasta.\nWie viele Personen wollen Pizza?`, answer:d, hintFull:`1/3 bedeutet: durch 3 teilen. Rechne: ${pers} ÷ 3.`, hintShort:'÷ 3.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const g=pick([200,300,400,600]); const h=g/2;
      return { format:'input', text:`Ein Rezept für 4 Personen braucht ${g} g Zucker.\nDu kochst nur für 2 Personen (also die Hälfte).\nWie viel Zucker brauchst du?`, answer:h, hintFull:`Die Hälfte der Zutaten: ${g} ÷ 2.`, hintShort:'÷ 2.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const preis=pick([40,60,80,120]); const v=preis/4*3;
      return { format:'input', text:`Du hast ${preis} € Taschengeld.\nDu gibst 3/4 davon aus.\nWie viel hast du ausgegeben?`, answer:v, hintFull:`Zuerst 1/4 berechnen: ${preis} ÷ 4 = ${preis/4}. Dann diesen Wert mit 3 multiplizieren.`, hintShort:'(÷ 4) × 3.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const l=pick([6,9,12,15]); const d=l/3*2;
      return { format:'input', text:`Eine Wandfarbe reicht für ${l} m².\nDu streichst 2/3 der möglichen Fläche.\nWie viele m² streichst du?`, answer:d, hintFull:`Zuerst 1/3 berechnen: ${l} ÷ 3 = ${l/3}. Dann diesen Wert mit 2 multiplizieren.`, hintShort:'(÷ 3) × 2.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const km=pick([8,12,16,20]); const v=km/4;
      return { format:'mc4', text:`Der Schulweg ist ${km} km lang.\nDu fährst 1/4 davon mit dem Bus, den Rest zu Fuß.\nWie viele km fährst du mit dem Bus?`, answer:`${v} km`, choices:[`${v} km`,`${v+1} km`,`${v*2} km`,`${km-v} km`], hintFull:`1/4 bedeutet: durch 4 teilen. Rechne: ${km} ÷ 4.`, hintShort:'÷ 4.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const preis=pick([12,24,36,48]); const d=preis/3;
      return { format:'input', text:`Drei Freunde teilen sich ein Geschenk für ${preis} €.\nJeder zahlt ein Drittel (1/3).\nWas zahlt jeder?`, answer:d, hintFull:`1/3 bedeutet: durch 3 teilen. Rechne: ${preis} ÷ 3.`, hintShort:'÷ 3.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const g=pick([400,600,800,1200]); const h=g/2;
      return { format:'input', text:`Eine Packung Nudeln wiegt ${g} g.\nDu kochst die Hälfte davon.\nWie viele Gramm kochst du?`, answer:h, hintFull:`Die Hälfte bedeutet: durch 2 teilen. Rechne: ${g} ÷ 2.`, hintShort:'÷ 2.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const n=pick([8,12,16,20]); const v=n/4*3;
      return { format:'input', text:`Du hast ${n} Aufgaben für die Hausaufgaben.\nDu hast 3/4 davon schon erledigt.\nWie viele Aufgaben hast du noch?`, answer:n-v, hintFull:`Zuerst 3/4 berechnen: ${n} ÷ 4 = ${n/4}, × 3 = ${v} erledigt. Diese Zahl dann von ${n} abziehen.`, hintShort:'Gesamt − 3/4.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const ml=pick([300,600,900]); const d=ml/3;
      return { format:'input', text:`Du hast ${ml} ml Orangensaft.\nDu gibst einem Freund 1/3 ab.\nWie viele ml bleiben bei dir?`, answer:ml-d, hintFull:`Zuerst 1/3 berechnen: ${ml} ÷ 3 = ${d}. Diesen Anteil dann von ${ml} abziehen.`, hintShort:'Gesamt − 1/3.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const preis=pick([20,40,60,80]); const v=preis/4;
      return { format:'input', text:`Ein Buch kostet ${preis} €.\nDu bekommst 1/4 Rabatt.\nWas zahlst du?`, answer:preis-v, hintFull:`Zuerst den Rabatt berechnen: ${preis} ÷ 4 = ${v} €. Diesen Betrag dann vom Preis abziehen.`, hintShort:'Preis − 1/4.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const stunden=pick([6,9,12]); const d=stunden/3;
      return { format:'input', text:`Du schläfst ${stunden} Stunden.\nDie erste 1/3 des Schlafs ist Tiefschlaf.\nWie viele Stunden sind das?`, answer:d, hintFull:`1/3 bedeutet: durch 3 teilen. Rechne: ${stunden} ÷ 3.`, hintShort:'÷ 3.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const n=pick([8,12,16,20]); const h=n/2;
      return { format:'mc4', text:`Eine Klasse hat ${n} Schüler.\nDie Hälfte macht Sport, der Rest Kunst.\nWie viele machen Sport?`, answer:String(h), choices:[String(h),String(h+2),String(h-1),String(n)], hintFull:`Die Hälfte bedeutet: durch 2 teilen. Rechne: ${n} ÷ 2.`, hintShort:'÷ 2.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const g=pick([6,9,12,15]); const zd=g/3*2;
      return { format:'input', text:`Du hast ${g} Kekse gebacken.\nDu verschenkst 2/3 davon.\nWie viele Kekse bleiben dir?`, answer:g-zd, hintFull:`Zuerst 1/3 berechnen: ${g} ÷ 3 = ${g/3}. Dann × 2 = ${zd} verschenkt. Diesen Wert von ${g} abziehen.`, hintShort:'Gesamt − 2/3.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const preis=pick([8,12,16,20]); const v=preis/4*3;
      return { format:'input', text:`Du hast 3/4 deines Geldes schon ausgegeben.\nDu hattest ${preis} € dabei.\nWie viel hast du noch?`, answer:preis-v, hintFull:`Zuerst 3/4 berechnen: ${preis} ÷ 4 = ${preis/4}, × 3 = ${v} € ausgegeben. Diesen Wert von ${preis} abziehen.`, hintShort:'Gesamt − 3/4.' }; } },

  { type:'bruch_alltag', stufe:2,
    gen:()=>{ const km=pick([6,9,12,15,18]); const zd=km/3*2;
      return { format:'input', text:`Ein Wanderweg ist ${km} km lang.\nDu hast 2/3 schon geschafft.\nWie viele km hast du noch vor dir?`, answer:km-zd, hintFull:`Zuerst 2/3 berechnen: ${km} ÷ 3 = ${km/3}, × 2 = ${zd} km geschafft. Diesen Wert von ${km} abziehen.`, hintShort:'Gesamt − 2/3.' }; } },


  // ══ STUFE 3 — Brüche berechnen und vergleichen ══════════════════

  { type:'bruch_calc', stufe:3,
    gen:()=>{ return { format:'mc4', text:`Was ergibt 1/2 + 1/4?`, answer:'3/4', choices:['3/4','1/2','2/3','1'], hintFull:'1/2 in Viertel umrechnen: 1/2 = 2/4. Dann: 2/4 + 1/4 = ?', hintShort:'1/2 = 2/4, dann addieren.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ return { format:'mc4', text:`Was ergibt 3/4 − 1/4?`, answer:'1/2', choices:['1/2','1/4','1/3','3/4'], hintFull:'Gleicher Nenner — einfach die Zähler subtrahieren: 3 − 1 = ? Dann kürzen.', hintShort:'Zähler subtrahieren, dann kürzen.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ return { format:'mc4', text:`Was ergibt 1/3 + 1/3?`, answer:'2/3', choices:['2/3','1/2','3/4','1'], hintFull:'Gleicher Nenner — einfach die Zähler addieren: 1 + 1 = ?', hintShort:'Zähler addieren.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([12,24,36,48]); const h=g/2; const v=g/4;
      return { format:'input', text:`Du teilst ${g} € auf:\n1/2 sparst du, 1/4 gibst du aus.\nWas bleibt noch übrig?`, answer:g-h-v, hintFull:`1/2 von ${g} = ${h} €. 1/4 von ${g} = ${v} €. Diese beiden Beträge von ${g} abziehen.`, hintShort:'Gesamt − 1/2 − 1/4.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([12,24,36]); const d=g/3; const zd=d*2;
      return { format:'mc4', text:`Von ${g} Schülern kommen 1/3 zu spät.\nWie viele sind pünktlich?`, answer:String(zd), choices:[String(zd),String(d),String(g-d-1),String(zd+1)], hintFull:`Zuerst 1/3 berechnen: ${g} ÷ 3 = ${d} Schüler kommen zu spät. Diesen Wert von ${g} abziehen.`, hintShort:'Gesamt − 1/3.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([100,200,400]); const h=g/2; const v=g/4;
      return { format:'input', text:`Ein Tank fasst ${g} Liter.\nEr ist zu 1/2 voll.\nDu tankst noch 1/4 des Tanks dazu.\nWie viel Liter sind jetzt im Tank?`, answer:h+v, hintFull:`1/2 von ${g} = ${h} l bereits drin. 1/4 von ${g} = ${v} l dazu. Beide Werte addieren.`, hintShort:'1/2 + 1/4 vom Fassungsvermögen.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ return { format:'mc4', text:`Ordne diese Brüche von groß nach klein:\n3/4, 1/3, 1/2`, answer:'3/4, 1/2, 1/3', choices:['3/4, 1/2, 1/3','1/2, 3/4, 1/3','1/3, 1/2, 3/4','3/4, 1/3, 1/2'], hintFull:'Als Dezimalzahl: 3/4 = 0,75 — 1/2 = 0,5 — 1/3 ≈ 0,33. Sortiere von groß nach klein.', hintShort:'3/4 > 1/2 > 1/3.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([20,40,60,80]); const h=g/2; const v=g/4;
      return { format:'input', text:`Du hast ${g} € gespart.\nDu gibst 1/2 davon für Kleidung aus\nund 1/4 für Essen.\nWie viel hast du danach noch?`, answer:g-h-v, hintFull:`1/2 von ${g} = ${h} € für Kleidung. 1/4 von ${g} = ${v} € für Essen. Beide Beträge von ${g} abziehen.`, hintShort:'Gesamt − 1/2 − 1/4.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([6,9,12,15]); const zd=g/3*2;
      return { format:'input', text:`In einem Kurs sind ${g} Teilnehmer.\n1/3 davon sind Anfänger, 2/3 sind Fortgeschrittene.\nWie viele Fortgeschrittene gibt es?`, answer:zd, hintFull:`Zuerst 1/3 berechnen: ${g} ÷ 3 = ${g/3}. Dann diesen Wert mit 2 multiplizieren.`, hintShort:'(÷ 3) × 2.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([8,12,16,20]); const h=g/2; const v=g/4;
      return { format:'mc4', text:`Du hast ${g} Bonbons.\nDu gibst 1/2 an deine Schwester\nund 1/4 an deinen Bruder.\nWie viele behältst du?`, answer:String(g-h-v), choices:[String(g-h-v),String(v),String(h),String(g-h)], hintFull:`1/2 von ${g} = ${h}. 1/4 von ${g} = ${v}. Beide Werte von ${g} abziehen.`, hintShort:'Gesamt − 1/2 − 1/4.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ return { format:'mc4', text:`Was ist mehr: 2/3 oder 1/2?`, answer:'2/3', choices:['2/3','1/2','beide gleich','1/4'], hintFull:'Als Dezimalzahl: 2/3 ≈ 0,67 und 1/2 = 0,5. Was ist größer?', hintShort:'2/3 > 1/2.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([12,24,36,48]); const d=g/3; const v=g/4;
      return { format:'input', text:`Du hast ${g} Minuten Zeit.\n1/3 davon lernst du,\n1/4 davon machst du Sport.\nWie viele Minuten bleiben für anderes?`, answer:g-d-v, hintFull:`1/3 von ${g} = ${d} min. 1/4 von ${g} = ${v} min. Beide Werte von ${g} abziehen.`, hintShort:'Gesamt − 1/3 − 1/4.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([200,400,800]); const v=g/4*3; const h=v/2;
      return { format:'input', text:`Eine Flasche fasst ${g} ml.\nSie ist zu 3/4 voll.\nDu trinkst die Hälfte des Inhalts.\nWie viel hast du getrunken?`, answer:h, hintFull:`Zuerst 3/4 von ${g} berechnen: ${g} ÷ 4 = ${g/4}, × 3 = ${v} ml im Glas. Dann die Hälfte davon berechnen.`, hintShort:'3/4 von Gesamt, dann ÷ 2.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([6,9,12,15,18]); const zd=g/3*2; const h=g/2;
      return { format:'mc4', text:`Was ist mehr: 2/3 von ${g} oder 1/2 von ${g}?`, answer:`2/3 von ${g} (= ${zd})`, choices:[`2/3 von ${g} (= ${zd})`,`1/2 von ${g} (= ${h})`,`beide gleich`,'weiß nicht'], hintFull:`Berechne beide Anteile: 2/3 von ${g} = (${g} ÷ 3) × 2. 1/2 von ${g} = ${g} ÷ 2. Dann vergleichen.`, hintShort:'Beide Anteile ausrechnen, dann vergleichen.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([4,8,12,16]); const v=g/4; const h=g/2;
      return { format:'input', text:`Du hast ${g} Stücke Kuchen.\nDu isst heute 1/4\nund morgen 1/2 davon.\nWie viele Stücke bleiben noch übrig?`, answer:g-v-h, hintFull:`1/4 von ${g} = ${v}. 1/2 von ${g} = ${h}. Beide Werte von ${g} abziehen.`, hintShort:'Gesamt − 1/4 − 1/2.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([60,120,180]); const d=g/3; const h=g/2;
      return { format:'input', text:`Ein Ausflug dauert ${g} Minuten.\nDavon fährst du 1/3 mit dem Bus\nund 1/2 läufst du.\nWie viele Minuten bist du auf andere Weise unterwegs?`, answer:g-d-h, hintFull:`1/3 von ${g} = ${d} min. 1/2 von ${g} = ${h} min. Beide Werte von ${g} abziehen.`, hintShort:'Gesamt − 1/3 − 1/2.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([12,24,36]); const v=g/4; const d=g/3;
      return { format:'mc4', text:`Welches ist kleiner: 1/4 von ${g} oder 1/3 von ${g}?`, answer:`1/4 von ${g} (= ${v})`, choices:[`1/4 von ${g} (= ${v})`,`1/3 von ${g} (= ${d})`,`beide gleich`,'keines von beiden'], hintFull:`Berechne beide Anteile: 1/4 von ${g} = ${g} ÷ 4. 1/3 von ${g} = ${g} ÷ 3. Welcher Wert ist kleiner?`, hintShort:'Beide ausrechnen, dann vergleichen.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([8,16,24,32]); const h=g/2; const v=h/4;
      return { format:'input', text:`Du hast ${g} € zur Verfügung.\nDu legst 1/2 auf dein Sparkonto.\nVom Rest gibst du wiederum 1/4 für Essen aus.\nWie viel hast du am Ende noch übrig?`, answer:h-v, hintFull:`Zuerst 1/2 von ${g} = ${h} € gespart. Vom Rest (${h} €) nochmal 1/4 berechnen und abziehen.`, hintShort:'1/2 sparen, dann 1/4 vom Rest ausgeben.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ return { format:'mc4', text:`Was ergibt 1/2 + 1/3?`, answer:'5/6', choices:['5/6','3/4','2/3','1'], hintFull:'Auf gleichen Nenner bringen: 1/2 = 3/6, 1/3 = 2/6. Dann die Zähler addieren: 3 + 2 = ?', hintShort:'Gleicher Nenner: 3/6 + 2/6.' }; } },

  { type:'bruch_calc', stufe:3,
    gen:()=>{ const g=pick([12,24,36,48]); const zd=g/3*2; const v=g/4;
      return { format:'input', text:`Du hast ${g} Fotos gemacht.\n2/3 davon löschst du.\n1/4 davon teilst du mit Freunden.\nWie viele behältst du für dich?`, answer:g-zd-v, hintFull:`2/3 von ${g}: ${g} ÷ 3 = ${g/3}, × 2 = ${zd} gelöscht. 1/4 von ${g} = ${v} geteilt. Beide Werte von ${g} abziehen.`, hintShort:'Gesamt − 2/3 − 1/4.' }; } },


  // ══ STUFE 4 — Brüche kombiniert mit Alltagssituationen ══════════

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const preis=pick([40,60,80,100]); const sale1=preis/2; const sale2=preis-preis/4;
      return { format:'mc4', text:`Eine Jacke kostet ${preis} €.\nSale 1: du zahlst nur 1/2 des Preises.\nSale 2: du bekommst 1/4 Rabatt.\nWelcher Sale ist günstiger?`, answer:`Sale 1 (${sale1} €)`, choices:[`Sale 1 (${sale1} €)`,`Sale 2 (${sale2} €)`,`beide gleich`,'weiß nicht'], hintFull:`Sale 1: 1/2 von ${preis} = ${preis} ÷ 2. Sale 2: 1/4 Rabatt = ${preis} ÷ 4, dann vom Preis abziehen. Welcher Endpreis ist niedriger?`, hintShort:'Beide Endpreise ausrechnen, dann vergleichen.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const km=pick([12,18,24]); const bus=km/3; const rad=km/2; const rest=km-bus-rad;
      return { format:'input', text:`Ein Schulweg ist ${km} km lang.\nDu fährst 1/3 mit dem Bus,\n1/2 mit dem Fahrrad\nund den Rest zu Fuß.\nWie viele km gehst du zu Fuß?`, answer:rest, hintFull:`Bus: 1/3 von ${km} = ${bus} km. Rad: 1/2 von ${km} = ${rad} km. Beide Werte von ${km} abziehen.`, hintShort:'Gesamt − 1/3 − 1/2.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([400,800,1200]); const h=g/2; const v=h/4;
      return { format:'input', text:`Ein Behälter fasst ${g} ml.\nEr ist zu 1/2 gefüllt.\nDu trinkst 1/4 des vorhandenen Inhalts.\nWie viel ml sind danach noch im Behälter?`, answer:h-v, hintFull:`Zuerst: 1/2 von ${g} = ${h} ml im Behälter. Dann: 1/4 von ${h} berechnen und abziehen.`, hintShort:'1/2 vom Behälter, dann 1/4 davon abziehen.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([24,36,48,60]); const d=g/3; const v=d/4;
      return { format:'input', text:`Du hast ${g} Sticker.\nDu gibst 1/3 an deine Schwester.\nVon ihrem Anteil gibt sie dir 1/4 zurück.\nWie viele Sticker hast du am Ende?`, answer:g-d+v, hintFull:`1/3 von ${g} = ${d} weggegeben. Dann: 1/4 von ${d} zurückbekommen. Von ${g} den Anteil abziehen und den Rückgabeanteil addieren.`, hintShort:'Gesamt − 1/3, dann + 1/4 davon.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const budget=pick([60,80,100,120]); const essen=budget/4; const freizeit=budget/2; const rest=budget-essen-freizeit;
      return { format:'input', text:`Du hast ${budget} € Urlaubsgeld.\nDu gibst 1/4 für Essen aus\nund 1/2 für Freizeitaktivitäten.\nWie viel legst du zurück?`, answer:rest, hintFull:`Essen: 1/4 von ${budget} = ${essen} €. Freizeit: 1/2 von ${budget} = ${freizeit} €. Beide Beträge von ${budget} abziehen.`, hintShort:'Gesamt − 1/4 − 1/2.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([12,18,24,30]); const zd=g/3*2; const rest=g-zd; const uebrig=rest/2;
      return { format:'input', text:`Ein Teich fasst ${g} Kubikmeter Wasser.\nNach einer Woche sind 2/3 verdampft.\nVom Rest verdampft nochmal die Hälfte.\nWie viel Wasser ist am Ende noch übrig?`, answer:uebrig, hintFull:`Zuerst: 2/3 von ${g} berechnen und abziehen → Rest ist ${rest}. Davon dann die Hälfte berechnen — das ist der zweite Verlust. Was bleibt übrig?`, hintShort:'2/3 weg, dann 1/2 vom Rest berechnen.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([8,12,16,20]); const anna=g; const ben=g*2;
      const anna_anteil=anna; const ben_anteil=ben/3*2;
      return { format:'mc4', text:`Wer hat mehr bekommen?\nAnna: 1/2 von ${anna*2} €\nBen: 2/3 von ${ben} €`, answer:`Ben (${ben_anteil} €)`, choices:[`Ben (${ben_anteil} €)`,`Anna (${anna_anteil} €)`,`beide gleich`,'weiß nicht'], hintFull:`Rechne beide Anteile aus: Anna = ${anna*2} ÷ 2. Ben = (${ben} ÷ 3) × 2. Dann vergleichen.`, hintShort:'Beide Anteile ausrechnen, dann vergleichen.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const preis=pick([20,40,60,80]); const rabatt=preis/4; const aufschlag=Math.round((preis-rabatt)*0.1);
      return { format:'input', text:`Ein Artikel kostet ${preis} €.\nDu bekommst 1/4 Rabatt.\nAuf den reduzierten Preis kommen noch 10 % Aufschlag.\nWas zahlst du am Ende?`, answer:preis-rabatt+aufschlag, hintFull:`Zuerst 1/4 Rabatt berechnen: ${preis} ÷ 4 = ${rabatt} €. Zwischenpreis: ${preis} − ${rabatt} = ${preis-rabatt} €. Dann 10 % davon berechnen und addieren.`, hintShort:'Preis − 1/4, dann + 10 %.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([12,24,36,48]); const h=g/2; const d=g/3;
      return { format:'input', text:`Ein Projekt dauert ${g} Stunden.\n1/2 davon plant die Gruppe,\n1/3 davon wird präsentiert.\nWie viele Stunden sind für anderes übrig?`, answer:g-h-d, hintFull:`1/2 von ${g} = ${h} h Planung. 1/3 von ${g} = ${d} h Präsentation. Beide Werte von ${g} abziehen.`, hintShort:'Gesamt − 1/2 − 1/3.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([16,20,24,32]); const v=g/4; const h=g/2;
      return { format:'input', text:`Du backst ${g} Muffins.\nDu isst 1/4 davon selbst.\nDeine Familie isst 1/2 davon.\nDen Rest bringst du zur Arbeit.\nWie viele Muffins bringst du mit?`, answer:g-v-h, hintFull:`1/4 von ${g} = ${v}. 1/2 von ${g} = ${h}. Beide Werte von ${g} abziehen.`, hintShort:'Gesamt − 1/4 − 1/2.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const km=pick([6,12,18]); const zd=km/3*2; const h=km/2;
      return { format:'mc4', text:`Zwei Wanderer starten auf einem ${km} km langen Weg.\nWanderer A geht 2/3 der Strecke.\nWanderer B geht 1/2 der Strecke.\nWer ist weiter gegangen, und um wie viele km?`, answer:`A, um ${zd-h} km`, choices:[`A, um ${zd-h} km`,`B, um ${h} km`,`beide gleich`,`A, um ${zd} km`], hintFull:`Berechne beide Strecken: A = (${km} ÷ 3) × 2. B = ${km} ÷ 2. Dann die Differenz bestimmen.`, hintShort:'Beide Strecken ausrechnen, dann Differenz.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([16,24,32,40]); const h=g/2; const viertel_rest=h/4;
      return { format:'input', text:`Du hast ${g} Fotos auf deinem Handy.\nDu löschst 1/2 davon.\nVom Rest teilst du 1/4 mit Freunden.\nWie viele Fotos bleiben nur für dich?`, answer:h-viertel_rest, hintFull:`Zuerst 1/2 von ${g} = ${h} Fotos bleiben. Dann 1/4 von ${h} berechnen und abziehen.`, hintShort:'1/2 löschen, dann 1/4 vom Rest abziehen.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([12,18,24,30]); const h=g/2; const d=g/3;
      return { format:'mc4', text:`Du hast ${g} Karten zum Verteilen.\n1/2 gehen an die Klasse,\n1/3 an die Familie.\nWie viele Karten bleiben übrig?`, answer:String(g-h-d), choices:[String(g-h-d),String(g/4),String(h),String(d)], hintFull:`1/2 von ${g} = ${h}. 1/3 von ${g} = ${d}. Beide Werte von ${g} abziehen.`, hintShort:'Gesamt − 1/2 − 1/3.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const preis=pick([40,60,80,120]); const h=preis/2; const v=h/4;
      return { format:'input', text:`Ein Kurs kostet ${preis} €.\nDu bekommst 1/2 Frühbucherrabatt.\nZusätzlich gibt es 1/4 des Restpreises als Treuerabatt.\nWas zahlst du am Ende?`, answer:h-v, hintFull:`Zuerst 1/2 von ${preis} = ${h} € Zwischenpreis. Dann 1/4 von ${h} berechnen und abziehen.`, hintShort:'1/2 des Preises, dann 1/4 davon abziehen.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([12,16,20,24]); const zd=g/4*3; const rest=g-zd; const schlaf=rest/2;
      return { format:'input', text:`Du hast ${g} Stunden Urlaub.\nDu verbringst 3/4 davon am Strand.\nVom Rest schläfst du die Hälfte.\nWie viele Stunden machst du noch etwas anderes?`, answer:schlaf, hintFull:`Zuerst 3/4 von ${g} berechnen → das ist die Zeit am Strand. Rest = ${rest} h. Davon die Hälfte ist der Schlaf. Was bleibt dann noch übrig?`, hintShort:'3/4 Strand berechnen, Rest bestimmen, dann ÷ 2.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([6,9,12,15]); const d=g/3; const v=g/4; const erg=g-d-v;
      return { format:'input', text:`Ein Bäcker backt ${g} Dutzend Brötchen.\nEr verkauft 1/3 am Morgen\nund 1/4 am Mittag.\nWie viele Dutzend hat er noch?`, answer:erg, hintFull:`1/3 von ${g} = ${d} Dutzend morgens. 1/4 von ${g} = ${v} Dutzend mittags. Beide Werte von ${g} abziehen.`, hintShort:'Gesamt − 1/3 − 1/4.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([24,36,48,60]); const h=g/2; const d=g/3;
      return { format:'input', text:`Du hast ${g} Minuten für dein Hobby.\n1/2 davon verbringst du mit Lesen,\n1/3 davon mit Zeichnen.\nWie viele Minuten bleiben für anderes?`, answer:g-h-d, hintFull:`1/2 von ${g} = ${h} min Lesen. 1/3 von ${g} = ${d} min Zeichnen. Beide Werte von ${g} abziehen.`, hintShort:'Gesamt − 1/2 − 1/3.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([12,24,36]); const v=g/4; const zd=g/3*2;
      return { format:'mc4', text:`Ein Lager hat ${g} Pakete.\n1/4 werden heute geliefert.\n2/3 kommen morgen.\nWie viele Pakete fehlen noch?`, answer:String(g-v-zd), choices:[String(g-v-zd),String(v),String(zd),String(g-v)], hintFull:`1/4 von ${g} = ${v} heute. 2/3 von ${g} = ${zd} morgen. Beide Werte von ${g} abziehen.`, hintShort:'Gesamt − 1/4 − 2/3.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([24,36,48]); const h=g/2; const v=h/4;
      return { format:'input', text:`Ein Projekt hat ${g} Aufgaben.\nDu erledigst 1/2 davon alleine.\nVon deinem Anteil übernimmt ein Kollege 1/4.\nWie viele Aufgaben machst du am Ende wirklich?`, answer:h-v, hintFull:`Zuerst 1/2 von ${g} = ${h} — das ist dein Anteil. Dann 1/4 von ${h} berechnen und abziehen.`, hintShort:'1/2 des Projekts, dann 1/4 davon abgeben.' }; } },

  { type:'bruch_komplex', stufe:4,
    gen:()=>{ const g=pick([16,24,32,40]); const v=g/4; const uebrig=g-v; const gelesen=uebrig/4*3;
      return { format:'input', text:`Du hast ${g} Bücher.\nDu verleihst 1/4 an Freunde.\nVon den verbleibenden Büchern liest du 3/4.\nWie viele Bücher hast du noch nicht gelesen?`, answer:uebrig-gelesen, hintFull:`Zuerst 1/4 von ${g} = ${v} verliehen. Verbleibend: ${uebrig}. Davon 3/4 berechnen — das sind die gelesenen Bücher. Den Rest bestimmen.`, hintShort:'Erst 1/4 abziehen, dann 3/4 vom Rest berechnen.' }; } },

];
