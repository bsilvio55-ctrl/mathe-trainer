/* data/alltag.js — Alltagsaufgaben (Haushalt, Handwerk, Familie & Freizeit)
   Je 20 Aufgaben pro Stufe (1–4).
   Stufe 1: Ein Rechenschritt, einfache Zahlen.
   Stufe 2: Zwei Schritte, nachvollziehbare Situationen.
   Stufe 3: Realistisch, ein Zwischenergebnis nötig.
   Stufe 4: Mehrere Schritte, Handwerk korrekt (Wandflächen, Materialplanung).
*/
const DB_ALLTAG = [

  // ══ STUFE 1 — Ein Schritt, klare Situation ══════════════════════

  { type:'alltag_home', stufe:1,
    gen:()=>{ const n=rnd(2,6), p=rnd(1,4);
      return { format:'input', text:`Du kaufst ${n} Brötchen.\nEin Brötchen kostet ${p} €.\nWas bezahlst du insgesamt?`, answer:n*p, hintFull:'Anzahl × Preis pro Stück.', hintShort:'Anzahl × Preis.' }; } },

  { type:'alltag_home', stufe:1,
    gen:()=>{ const preis=pick([3,5,7,8,9,11,12,13,14,16,17,18]);
      const scheine=[5,10,15,20,25,50];
      const bezahlt=scheine.find(s=>s>preis);
      return { format:'input', text:`Du kaufst etwas für ${preis} €\nund bezahlst mit ${bezahlt} €.\nWie viel Wechselgeld bekommst du zurück?`, answer:bezahlt-preis, hintFull:'Bezahlter Betrag minus Preis.', hintShort:'Bezahlt − Preis.' }; } },

  { type:'alltag_home', stufe:1,
    gen:()=>{ const n=rnd(2,5), kg=rnd(1,3);
      return { format:'input', text:`Du kaufst ${n} Pakete Mehl.\nJedes Paket wiegt ${kg} kg.\nWie viele Kilogramm hast du insgesamt?`, answer:n*kg, hintFull:'Anzahl × Gewicht pro Paket.', hintShort:'Anzahl × Gewicht.' }; } },

  { type:'alltag_home', stufe:1,
    gen:()=>{ const n=rnd(2,5), l=rnd(1,3);
      return { format:'input', text:`Du kaufst ${n} Flaschen Wasser.\nJede Flasche fasst ${l} Liter.\nWie viele Liter hast du insgesamt?`, answer:n*l, hintFull:'Anzahl × Liter pro Flasche.', hintShort:'Anzahl × Liter.' }; } },

  { type:'alltag_home', stufe:1,
    gen:()=>{ const start=pick([7,8,9,10,14,15]), dur=pick([1,2,3]);
      return { format:'mc4', text:`Du fängst um ${start}:00 Uhr mit Kochen an.\nEs dauert ${dur} Stunde${dur>1?'n':''}.\nWann bist du fertig?`, answer:`${start+dur}:00 Uhr`, choices:[`${start+dur}:00 Uhr`,`${start+dur+1}:00 Uhr`,`${start+dur-1}:00 Uhr`,`${start}:00 Uhr`], hintFull:'Startzeit plus Dauer addieren.', hintShort:'Start + Dauer.' }; } },

  { type:'alltag_home', stufe:1,
    gen:()=>{ const n=rnd(3,7), p=pick([2,3,4,5]);
      return { format:'input', text:`Du bestellst ${n} Kaffees.\nEin Kaffee kostet ${p} €.\nWas kostet das zusammen?`, answer:n*p, hintFull:'Anzahl × Preis pro Tasse.', hintShort:'Anzahl × Preis.' }; } },

  { type:'alltag_home', stufe:1,
    gen:()=>{ const stuecke=pick([6,8,10,12]); const isst=rnd(1,Math.floor(stuecke/2));
      return { format:'input', text:`Eine Pizza hat ${stuecke} Stücke.\nDu isst ${isst} davon.\nWie viele Stücke bleiben übrig?`, answer:stuecke-isst, hintFull:'Gesamtzahl minus gegessene Stücke.', hintShort:'Gesamt − gegessen.' }; } },

  { type:'alltag_home', stufe:1,
    gen:()=>{ const n=rnd(2,5), p=pick([1,2,3]);
      return { format:'input', text:`Du kaufst ${n} Äpfel.\nEin Apfel kostet ${p} €.\nWas bezahlst du?`, answer:n*p, hintFull:'Anzahl × Preis pro Apfel.', hintShort:'Anzahl × Preis.' }; } },

  { type:'alltag_home', stufe:1,
    gen:()=>{ const pers=rnd(2,5), g=pick([100,150,200,250]);
      return { format:'input', text:`Ihr seid ${pers} Personen beim Abendessen.\nJeder isst etwa ${g} g Nudeln.\nWie viele Gramm brauchst du insgesamt?`, answer:pers*g, hintFull:'Personen × Gramm pro Person.', hintShort:'Personen × Gramm.' }; } },

  { type:'alltag_home', stufe:1,
    gen:()=>{ const km=rnd(2,6);
      return { format:'input', text:`Du gehst ${km} km zum Supermarkt\nund denselben Weg wieder zurück.\nWie viele Kilometer läufst du insgesamt?`, answer:km*2, hintFull:'Hin und zurück: Strecke mal 2.', hintShort:'Strecke × 2.' }; } },

  { type:'alltag_family', stufe:1,
    gen:()=>{ const pers=rnd(2,5), p=pick([8,10,12,15]);
      return { format:'input', text:`Ihr geht zu ${pers} Personen ins Kino.\nEin Ticket kostet ${p} €.\nWas kosten alle Tickets zusammen?`, answer:pers*p, hintFull:'Anzahl Personen × Preis pro Ticket.', hintShort:'Personen × Ticket.' }; } },

  { type:'alltag_family', stufe:1,
    gen:()=>{ const ges=rnd(2,5)*pick([2,3,4,5]); const pers=rnd(2,5);
      const teilbar = pers * Math.ceil(ges/pers);
      return { format:'input', text:`${pers} Freunde teilen sich ${pers * Math.ceil(ges/pers)} €.\nWie viel bekommt jeder?`, answer:Math.ceil(ges/pers), hintFull:'Gesamtbetrag geteilt durch Anzahl Personen.', hintShort:'Betrag ÷ Personen.' }; } },

  { type:'alltag_family', stufe:1,
    gen:()=>{ const start=pick([18,19,20]), dur=pick([1,2]);
      return { format:'mc4', text:`Ein Film beginnt um ${start}:00 Uhr\nund dauert ${dur} Stunde${dur>1?'n':''}.\nWann ist er zu Ende?`, answer:`${start+dur}:00 Uhr`, choices:[`${start+dur}:00 Uhr`,`${start+dur+1}:00 Uhr`,`${start-1}:00 Uhr`,`${start+dur}:30 Uhr`], hintFull:'Startzeit plus Dauer ergibt das Ende.', hintShort:'Start + Dauer.' }; } },

  { type:'alltag_family', stufe:1,
    gen:()=>{ const n=rnd(2,5), g=pick([200,250,300]);
      return { format:'input', text:`Ein Apfel wiegt ${g} g.\nDu kaufst ${n} Äpfel.\nWie viele Gramm wiegen sie zusammen?`, answer:n*g, hintFull:'Anzahl × Gewicht pro Stück.', hintShort:'Anzahl × Gramm.' }; } },

  { type:'alltag_family', stufe:1,
    gen:()=>{ const reihen=rnd(3,6), sitze=rnd(4,8);
      return { format:'input', text:`Ein Bus hat ${reihen} Sitzreihen.\nIn jeder Reihe gibt es ${sitze} Plätze.\nWie viele Sitzplätze hat der Bus insgesamt?`, answer:reihen*sitze, hintFull:'Reihen × Plätze pro Reihe.', hintShort:'Reihen × Plätze.' }; } },

  { type:'alltag_craft', stufe:1,
    gen:()=>{ const stufen=rnd(5,12), h=pick([15,16,18,20]);
      return { format:'input', text:`Eine Treppe hat ${stufen} Stufen.\nJede Stufe ist ${h} cm hoch.\nWie hoch ist die Treppe insgesamt in cm?`, answer:stufen*h, hintFull:'Anzahl Stufen × Höhe pro Stufe.', hintShort:'Stufen × Höhe.' }; } },

  { type:'alltag_craft', stufe:1,
    gen:()=>{ const l=rnd(3,8), b=rnd(2,5);
      return { format:'input', text:`Dein Zimmer ist ${l} m lang und ${b} m breit.\nWie viele m² Teppich brauchst du?`, answer:l*b, hintFull:'Fläche = Länge × Breite.', hintShort:'Länge × Breite.' }; } },

  { type:'alltag_craft', stufe:1,
    gen:()=>{ const n=rnd(3,7), p=pick([2,3,4,5]);
      return { format:'input', text:`Du kaufst ${n} Dosen Farbe.\nEine Dose kostet ${p} €.\nWas bezahlst du insgesamt?`, answer:n*p, hintFull:'Anzahl × Preis pro Dose.', hintShort:'Anzahl × Preis.' }; } },

  { type:'alltag_home', stufe:1,
    gen:()=>{ const h=rnd(1,3), min=pick([15,20,30,45]);
      return { format:'mc4', text:`Das Backen dauert ${h} Stunde${h>1?'n':''} und ${min} Minuten.\nWie viele Minuten sind das insgesamt?`, answer:String(h*60+min), choices:[String(h*60+min),String(h*60),String(h+min),String(h*60+min+15)], hintFull:'Stunden in Minuten umrechnen (×60), dann die Minuten dazuaddieren.', hintShort:'h×60 + min.' }; } },

  { type:'alltag_home', stufe:1,
    gen:()=>{ const budget=pick([10,15,20]), preis=pick([2,3,4,5]);
      return { format:'input', text:`Du hast ${budget} € dabei.\nEin Artikel kostet ${preis} €.\nWie viele Artikel kannst du kaufen?`, answer:Math.floor(budget/preis), hintFull:'Schau, wie oft der Preis in dein Budget passt. Teile und runde ab.', hintShort:'Budget ÷ Preis.' }; } },


  // ══ STUFE 2 — Zwei Schritte, nachvollziehbar ════════════════════

  { type:'alltag_home', stufe:2,
    gen:()=>{ const n=pick([2,3,4]); const ei=rnd(2,4), mehl=pick([100,150,200]), zucker=pick([50,80,100]);
      return { format:'input', text:`Ein Kuchenrezept ist für ${n} Personen gedacht\nund braucht ${ei} Eier, ${mehl} g Mehl und ${zucker} g Zucker.\nDu möchtest den Kuchen für ${n*2} Personen backen.\nWie viele Eier brauchst du?`, answer:ei*2, hintFull:'Alle Zutaten verdoppeln, weil die doppelte Menge gebacken wird.', hintShort:'Menge × 2.' }; } },

  { type:'alltag_home', stufe:2,
    gen:()=>{ const pers=pick([3,4,5,6]); const pro=pick([150,200,250]);
      const gesamt=pers*pro; const pack=pick([400,500]);
      return { format:'mc4', text:`Für ${pers} Personen brauchst du je ${pro} g Reis.\nReis gibt es in ${pack}-g-Packungen.\nWie viele Packungen kaufst du?`, answer:String(Math.ceil(gesamt/pack)), choices:[String(Math.ceil(gesamt/pack)),String(Math.floor(gesamt/pack)),String(Math.ceil(gesamt/pack)+1),String(Math.ceil(gesamt/pack)-1)], hintFull:`Zuerst: ${pers} × ${pro} g = Gesamtmenge. Dann: Gesamtmenge ÷ ${pack} g, aufrunden.`, hintShort:'Gesamt ÷ Packungsgröße, aufrunden.' }; } },

  { type:'alltag_home', stufe:2,
    gen:()=>{ const artikel1=rnd(2,5), preis1=rnd(1,4); const artikel2=rnd(2,4), preis2=rnd(1,3); const bezahlt=pick([10,15,20]);
      const total=artikel1*preis1+artikel2*preis2;
      if(total>=bezahlt) return { format:'input', text:`Du kaufst ${artikel1} Brötchen à ${preis1} € und ${artikel2} Säfte à ${preis2} €.\nWas bezahlst du insgesamt?`, answer:total, hintFull:'Erst jede Position ausrechnen, dann addieren.', hintShort:'Position 1 + Position 2.' };
      return { format:'input', text:`Du kaufst ${artikel1} Brötchen à ${preis1} € und ${artikel2} Säfte à ${preis2} €.\nDu bezahlst mit ${bezahlt} €.\nWie viel Wechselgeld bekommst du zurück?`, answer:bezahlt-total, hintFull:'Erst beide Positionen addieren, dann vom Bezahlten abziehen.', hintShort:'Bezahlt − Gesamtpreis.' }; } },

  { type:'alltag_craft', stufe:2,
    gen:()=>{ const l=rnd(4,10), b=rnd(3,l-1);
      return { format:'input', text:`Du möchtest einen Garten einzäunen.\nDer Garten ist ${l} m lang und ${b} m breit.\nWie viele Meter Zaun brauchst du?`, answer:2*(l+b), hintFull:'Du brauchst den Umfang: 2 × Länge + 2 × Breite, oder kürzer: 2 × (Länge + Breite).', hintShort:'2 × (l + b).' }; } },

  { type:'alltag_craft', stufe:2,
    gen:()=>{ const l=rnd(3,8), b=rnd(2,l-1), preis=pick([15,20,25,30]);
      return { format:'input', text:`Du möchtest ein Zimmer neu fliesen.\nDas Zimmer ist ${l} m lang und ${b} m breit.\nFliesen kosten ${preis} € pro m².\nWas kostet das Material?`, answer:l*b*preis, hintFull:'Zuerst die Bodenfläche berechnen (l × b), dann mit dem Preis multiplizieren.', hintShort:'Fläche × Preis/m².' }; } },

  { type:'alltag_craft', stufe:2,
    gen:()=>{ const n=rnd(3,7), cm=pick([100,200,300,400]);
      const gesamt=n*cm; return { format:'input', text:`Du brauchst ${n} Latten à ${cm} cm.\nWie viele Meter Holz musst du kaufen?`, answer:gesamt/100, hintFull:`Zuerst: ${n} × ${cm} cm = Gesamtlänge in cm. Dann durch 100 teilen für Meter.`, hintShort:'Gesamt-cm ÷ 100 = m.' }; } },

  { type:'alltag_craft', stufe:2,
    gen:()=>{ const l=rnd(4,10), b=rnd(3,l-1); const preis=pick([8,10,12,15]);
      return { format:'input', text:`Ein Zimmer ist ${l} m × ${b} m.\nDu möchtest den Boden mit Laminat auslegen.\nLaminat kostet ${preis} € pro m².\nWas kostet das?`, answer:l*b*preis, hintFull:'Fläche berechnen (l × b), dann × Preis pro m².', hintShort:'Fläche × Preis.' }; } },

  { type:'alltag_family', stufe:2,
    gen:()=>{ const pers=rnd(3,6), preis=pick([10,12,15,18,20]);
      const total=pers*preis; const bezahlt=Math.ceil(total/10)*10;
      return { format:'input', text:`Ihr geht zu ${pers} Personen essen.\nJeder zahlt ${preis} €.\nIhr bezahlt zusammen mit ${bezahlt} €.\nWie viel Trinkgeld bleibt übrig?`, answer:bezahlt-total, hintFull:'Erst Gesamtkosten berechnen (Personen × Preis), dann vom bezahlten Betrag abziehen.', hintShort:'Bezahlt − Gesamtkosten.' }; } },

  { type:'alltag_family', stufe:2,
    gen:()=>{ const km=rnd(5,20); const preis=rnd(10,25);
      return { format:'input', text:`Du leihst dir für ${km} km ein Fahrrad.\nDas kostet ${preis} € pro 10 km (angefangene 10 km zählen).\nWas zahlst du?`, answer:Math.ceil(km/10)*preis, hintFull:'Zuerst: Wie oft passen 10 km in die Strecke (aufrunden)? Dann × Preis.', hintShort:'(km ÷ 10, aufrunden) × Preis.' }; } },

  { type:'alltag_family', stufe:2,
    gen:()=>{ const pers=rnd(2,5), ticket=pick([10,12,15,20]); const rabatt=pick([2,3,5]);
      return { format:'input', text:`Ihr seid ${pers} Personen und kauft Eintrittskarten à ${ticket} €.\nIhr habt einen Gutschein über ${rabatt} € pro Person.\nWas zahlt ihr insgesamt?`, answer:pers*(ticket-rabatt), hintFull:'Zuerst den reduzierten Preis pro Person berechnen, dann × Anzahl Personen.', hintShort:'(Preis − Rabatt) × Personen.' }; } },

  { type:'alltag_home', stufe:2,
    gen:()=>{ const tage=rnd(3,7), kcal=pick([2000,2200,2500]);
      return { format:'input', text:`Du planst deine Ernährung für ${tage} Tage.\nPro Tag nimmst du etwa ${kcal} Kalorien zu dir.\nWie viele Kalorien sind das insgesamt?`, answer:tage*kcal, hintFull:'Tage × Kalorien pro Tag.', hintShort:'Tage × kcal.' }; } },

  { type:'alltag_home', stufe:2,
    gen:()=>{ const wochen=rnd(2,5), pro=pick([20,25,30,50]);
      return { format:'input', text:`Du sparst ${wochen} Wochen lang je ${pro} € pro Woche.\nWie viel hast du am Ende gespart?`, answer:wochen*pro, hintFull:'Wochen × Sparbetrag pro Woche.', hintShort:'Wochen × Betrag.' }; } },

  { type:'alltag_craft', stufe:2,
    gen:()=>{ const l=rnd(4,10), b=rnd(3,l-1);
      return { format:'input', text:`Du möchtest eine Rasenfläche anlegen.\nSie ist ${l} m lang und ${b} m breit.\nWie viele m² Rasen brauchst du?`, answer:l*b, hintFull:'Fläche = Länge × Breite.', hintShort:'Länge × Breite.' }; } },

  { type:'alltag_family', stufe:2,
    gen:()=>{ const start=pick([8,9,10,14,15]), stunden=rnd(1,3), minuten=pick([15,30,45]);
      const endMin=(start*60+stunden*60+minuten); const endH=Math.floor(endMin/60); const endM=endMin%60;
      return { format:'mc4', text:`Ihr fahrt um ${start}:00 Uhr los.\nDie Fahrt dauert ${stunden} Stunde${stunden>1?'n':''} und ${minuten} Minuten.\nWann kommt ihr an?`, answer:`${String(endH).padStart(2,'0')}:${String(endM).padStart(2,'0')} Uhr`, choices:[`${String(endH).padStart(2,'0')}:${String(endM).padStart(2,'0')} Uhr`,`${String(endH+1).padStart(2,'0')}:${String(endM).padStart(2,'0')} Uhr`,`${String(endH).padStart(2,'0')}:${String((endM+15)%60).padStart(2,'0')} Uhr`,`${String(endH-1).padStart(2,'0')}:${String(endM).padStart(2,'0')} Uhr`], hintFull:'Startzeit plus Fahrtdauer: Stunden addieren, dann Minuten addieren.', hintShort:'Start + Stunden + Minuten.' }; } },

  { type:'alltag_home', stufe:2,
    gen:()=>{ const n=pick([3,4,6]), p=pick([2,3,4,5]); const rezept=rnd(2,4);
      return { format:'input', text:`Ein Rezept für ${rezept} Portionen braucht ${n} Eier und ${p} EL Mehl.\nDu möchtest ${rezept*2} Portionen kochen.\nWie viele Eier brauchst du?`, answer:n*2, hintFull:'Du verdoppelst das Rezept, also alle Zutaten × 2.', hintShort:'Menge × 2.' }; } },

  { type:'alltag_craft', stufe:2,
    gen:()=>{ const rollen=rnd(4,10); const preis=pick([3,4,5,6]);
      return { format:'input', text:`Du brauchst ${rollen} Rollen Malerkrepp.\nEine Rolle kostet ${preis} €.\nWas bezahlst du insgesamt?`, answer:rollen*preis, hintFull:'Anzahl Rollen × Preis pro Rolle.', hintShort:'Rollen × Preis.' }; } },

  { type:'alltag_family', stufe:2,
    gen:()=>{ const tage=rnd(3,7), p=pick([5,8,10]);
      return { format:'input', text:`Du bist ${tage} Tage im Urlaub.\nPro Tag gibst du etwa ${p} € für Eis und Snacks aus.\nWie viel Taschengeld solltest du mitnehmen?`, answer:tage*p, hintFull:'Tage × Ausgaben pro Tag.', hintShort:'Tage × Betrag.' }; } },

  { type:'alltag_home', stufe:2,
    gen:()=>{ const monat=pick([30,40,50,60]); const monate=rnd(3,6);
      return { format:'input', text:`Dein Handyvertrag kostet ${monat} € pro Monat.\nWie viel zahlst du in ${monate} Monaten?`, answer:monat*monate, hintFull:'Monatspreis × Anzahl Monate.', hintShort:'Preis × Monate.' }; } },

  { type:'alltag_craft', stufe:2,
    gen:()=>{ const laenge=rnd(5,15), pfosten=rnd(2,5);
      return { format:'input', text:`Du baust einen Zaun aus ${laenge} m langen Holzplatten.\nDu hast ${pfosten} solcher Platten.\nWie lang ist der Zaun insgesamt (in Metern)?`, answer:laenge*pfosten, hintFull:'Anzahl Platten × Länge pro Platte.', hintShort:'Anzahl × Länge.' }; } },

  { type:'alltag_home', stufe:2,
    gen:()=>{ const pers=pick([3,4,5,6]); const portionen=pick([2,3]);
      return { format:'input', text:`Ein Rezept ergibt ${portionen} Portionen.\nDu möchtest es für ${pers} Personen kochen.\nWie oft musst du das Rezept machen?`, answer:Math.ceil(pers/portionen), hintFull:'Personenzahl ÷ Portionen pro Rezept, aufrunden.', hintShort:'Personen ÷ Portionen, aufrunden.' }; } },


  // ══ STUFE 3 — Zwischenergebnis nötig, realistische Situation ════

  { type:'alltag_craft', stufe:3,
    gen:()=>{ const l=rnd(4,8), b=rnd(3,l-1), preis=pick([3,4,5]);
      const fl=l*b;
      return { format:'input', text:`Du möchtest einen Raum (${l} m × ${b} m) tapezieren.\nEine Tapetenbahn deckt 1 m² ab und kostet ${preis} €.\nWie viel kostet das Material für den Boden?`, answer:fl*preis, hintFull:'Zuerst Fläche berechnen (l × b), dann × Preis pro m².', hintShort:'Fläche × Preis.' }; } },

  { type:'alltag_family', stufe:3,
    gen:()=>{ const km=rnd(100,300); const verbrauch=pick([6,7,8]);
      const liter=Math.round(km*verbrauch/100);
      return { format:'input', text:`Ihr fahrt ${km} km in den Urlaub.\nEuer Auto verbraucht ${verbrauch} Liter Benzin auf 100 km.\nWie viele Liter braucht ihr für die Fahrt?`, answer:liter, hintFull:'Zuerst: km ÷ 100 ergibt die Anzahl der 100-km-Abschnitte. Dann × Verbrauch.', hintShort:'km ÷ 100 × Verbrauch.' }; } },

  { type:'alltag_family', stufe:3,
    gen:()=>{ const km=pick([100,150,200,250]); const verbrauch=pick([6,7,8]); const preis=pick([2,2,2]);
      const liter=Math.round(km*verbrauch/100);
      return { format:'input', text:`Du fährst ${km} km.\nDein Auto verbraucht ${verbrauch} Liter auf 100 km.\nBenzin kostet ${preis} € pro Liter.\nWas kostet dich der Sprit?`, answer:liter*preis, hintFull:'Zuerst den Verbrauch berechnen (km ÷ 100 × Verbrauch), dann × Preis.', hintShort:'Liter × Preis.' }; } },

  { type:'alltag_home', stufe:3,
    gen:()=>{ const portionen=pick([4,6]); const ziel=portionen*2;
      const mehl=pick([200,250,300]); const zucker=pick([100,120,150]); const eier=pick([3,4]);
      return { format:'input', text:`Ein Rezept für ${portionen} Personen braucht:\n${mehl} g Mehl, ${zucker} g Zucker, ${eier} Eier.\nDu möchtest es für ${ziel} Personen kochen.\nWie viel Mehl brauchst du?`, answer:mehl*2, hintFull:'Das Rezept wird verdoppelt — alle Zutaten × 2.', hintShort:'Mehl × 2.' }; } },

  { type:'alltag_home', stufe:3,
    gen:()=>{ const portionen=rnd(3,5); const ziel=portionen+rnd(2,4);
      const mehl=portionen*pick([50,60,80]);
      return { format:'mc4', text:`Ein Rezept für ${portionen} Portionen braucht ${mehl} g Mehl.\nDu möchtest ${ziel} Portionen machen.\nWie viel Mehl brauchst du?`, answer:String(Math.round(mehl/portionen*ziel))+' g', choices:[String(Math.round(mehl/portionen*ziel))+' g',String(mehl+50)+' g',String(mehl)+' g',String(Math.round(mehl/portionen*ziel)+100)+' g'], hintFull:`Zuerst: Mehl pro Portion = ${mehl} ÷ ${portionen}. Dann × ${ziel}.`, hintShort:'Menge pro Portion × neue Portionszahl.' }; } },

  { type:'alltag_craft', stufe:3,
    gen:()=>{ const l=rnd(4,8), b=rnd(3,l-1);
      // Feste Kombinationen die immer glatt aufgehen
      const kombi = pick([
        {l:4, b:2, abstand:2}, {l:6, b:4, abstand:2}, {l:8, b:4, abstand:2},
        {l:5, b:4, abstand:2}, {l:6, b:2, abstand:2}, {l:10, b:4, abstand:2},
        {l:6, b:3, abstand:3}, {l:9, b:6, abstand:3}, {l:12, b:6, abstand:3},
        {l:6, b:6, abstand:3}, {l:9, b:3, abstand:3}, {l:12, b:9, abstand:3},
      ]);
      const umfang=2*(kombi.l+kombi.b);
      return { format:'input', text:`Du zäunst einen Garten ein: ${kombi.l} m × ${kombi.b} m.\nDu setzt alle ${kombi.abstand} m einen Zaunpfosten.\nWie viele Pfosten brauchst du?`, answer:umfang/kombi.abstand, hintFull:'Zuerst den Umfang berechnen: 2 × (l + b). Dann ÷ Abstand zwischen Pfosten.', hintShort:'Umfang ÷ Abstand.' }; } },

  { type:'alltag_family', stufe:3,
    gen:()=>{ const ges=rnd(3,6)*pick([10,15,20]); const pers=rnd(3,5);
      const rabatt=pick([5,10]);
      return { format:'input', text:`Das Abendessen kostet ${ges} €.\nIhr seid ${pers} Personen und bekommt ${rabatt}% Gruppenrabatt.\nWas zahlt jeder?`, answer:Math.round(ges*(1-rabatt/100)/pers), hintFull:'Zuerst den Rabatt abziehen, dann durch die Personenzahl teilen.', hintShort:'(Gesamt − Rabatt%) ÷ Personen.' }; } },

  { type:'alltag_craft', stufe:3,
    gen:()=>{ const l=rnd(4,10), b=rnd(3,l-1), preis=pick([20,25,30]);
      const fl=l*b; const dose_deckt=pick([5,10]);
      return { format:'input', text:`Du möchtest den Boden eines Zimmers (${l} m × ${b} m) streichen.\nEine Dose Farbe deckt ${dose_deckt} m².\nEine Dose kostet ${preis} €.\nWas kostet das Material?`, answer:Math.ceil(fl/dose_deckt)*preis, hintFull:'Zuerst Fläche (l × b), dann: Wie viele Dosen brauchst du (aufrunden)? Dann × Preis.', hintShort:'(Fläche ÷ Deckkraft, aufrunden) × Preis.' }; } },

  { type:'alltag_home', stufe:3,
    gen:()=>{ const monat=pick([30,40,50]); const rabatt=pick([10,20,25]);
      return { format:'input', text:`Dein Streamingabo kostet ${monat} € pro Monat.\nDu bekommst ${rabatt}% Studentenrabatt.\nWas zahlst du pro Monat?`, answer:Math.round(monat*(1-rabatt/100)), hintFull:`${rabatt}% von ${monat} € berechnen und abziehen.`, hintShort:'Preis − Rabatt%.' }; } },

  { type:'alltag_family', stufe:3,
    gen:()=>{ const budget=rnd(3,8)*50; const hotel=rnd(2,4)*20; const essen=rnd(2,4)*10; const spass=rnd(1,3)*20;
      const ausgaben=hotel+essen+spass;
      if(ausgaben>=budget) return { format:'input', text:`Du planst einen Tagesausflug mit ${budget} € Budget.\nHotel: ${Math.min(hotel,budget-10)} €, Essen: ${Math.min(essen,10)} €, Aktivitäten: ${Math.min(spass,10)} €.\nWie viel bleibt übrig?`, answer:budget-Math.min(hotel,budget-10)-Math.min(essen,10)-Math.min(spass,10), hintFull:'Alle Ausgaben addieren, dann vom Budget abziehen.', hintShort:'Budget − alle Ausgaben.' };
      return { format:'input', text:`Du planst einen Kurzurlaub mit ${budget} € Budget.\nHotel: ${hotel} €, Essen: ${essen} €, Freizeitaktivitäten: ${spass} €.\nWie viel Geld hast du danach noch übrig?`, answer:budget-ausgaben, hintFull:'Alle Ausgaben addieren, dann vom Budget abziehen.', hintShort:'Budget − alle Ausgaben.' }; } },

  { type:'alltag_craft', stufe:3,
    gen:()=>{ const n=rnd(3,7), cm=pick([80,100,120,150,200]);
      const gesamt=n*cm;
      return { format:'input', text:`Du baust ein Regal aus ${n} Brettern.\nJedes Brett ist ${cm} cm lang.\nDu kaufst Holz in 3-Meter-Stangen (300 cm).\nWie viele Stangen brauchst du?`, answer:Math.ceil(gesamt/300), hintFull:`Zuerst die Gesamtlänge: ${n} × ${cm} cm. Dann ÷ 300 cm pro Stange, aufrunden.`, hintShort:'Gesamtlänge ÷ 300, aufrunden.' }; } },

  { type:'alltag_family', stufe:3,
    gen:()=>{ const ankunft_h=pick([18,19,20]); const fahrt=pick([90,120,150]);
      const start_min=ankunft_h*60-fahrt; const start_h=Math.floor(start_min/60); const start_m=start_min%60;
      return { format:'mc4', text:`Ihr wollt um ${ankunft_h}:00 Uhr ankommen.\nDie Fahrt dauert ${fahrt} Minuten.\nWann müsst ihr losfahren?`, answer:`${String(start_h).padStart(2,'0')}:${String(start_m).padStart(2,'0')} Uhr`, choices:[`${String(start_h).padStart(2,'0')}:${String(start_m).padStart(2,'0')} Uhr`,`${String(start_h-1).padStart(2,'0')}:${String(start_m).padStart(2,'0')} Uhr`,`${String(start_h).padStart(2,'0')}:${String((start_m+15)%60).padStart(2,'0')} Uhr`,`${String(start_h+1).padStart(2,'0')}:${String(start_m).padStart(2,'0')} Uhr`], hintFull:'Zielzeit minus Fahrtdauer ergibt die Abfahrtszeit.', hintShort:'Ankunft − Fahrtdauer.' }; } },

  { type:'alltag_home', stufe:3,
    gen:()=>{ const preis=pick([60,80,100]); const raten=pick([4,5,10]);
      return { format:'input', text:`Du kaufst ein Gerät für ${preis} €\nund zahlst es in ${raten} gleichen Raten.\nWie viel ist eine Rate?`, answer:preis/raten, hintFull:'Gesamtpreis ÷ Anzahl der Raten.', hintShort:'Preis ÷ Raten.' }; } },

  { type:'alltag_craft', stufe:3,
    gen:()=>{ const l=rnd(4,8), b=rnd(3,l-1); const ecke=pick([1,2]);
      return { format:'input', text:`Dein Garten ist ${l} m × ${b} m.\nIn einer Ecke steht ein Gartenhaus (${ecke} m × ${ecke} m).\nWie viel freie Rasenfläche hast du noch (in m²)?`, answer:l*b-ecke*ecke, hintFull:'Gartenfläche berechnen, dann die Fläche des Gartenhauses abziehen.', hintShort:'Gartenfläche − Geräteschuppenfläche.' }; } },

  { type:'alltag_family', stufe:3,
    gen:()=>{ const pkt=rnd(5,20)*10; const bonus=pick([10,20,25]);
      return { format:'input', text:`Du hast ${pkt} Treuepunkte gesammelt.\nAls Stammkunde bekommst du ${bonus}% Bonuspunkte dazu.\nWie viele Punkte hast du insgesamt?`, answer:pkt+Math.round(pkt*bonus/100), hintFull:`${bonus}% von ${pkt} berechnen und dazuaddieren.`, hintShort:'Punkte + Bonus%.' }; } },

  { type:'alltag_home', stufe:3,
    gen:()=>{ const l=pick([100,200,300,400]); const rollen=rnd(2,5);
      const gesamt=l*rollen;
      return { format:'input', text:`Du wickelst Weihnachtsgeschenke ein.\nDu hast ${rollen} Rollen Geschenkpapier à ${l} cm.\nWie viele Meter Papier hast du insgesamt?`, answer:gesamt/100, hintFull:'Zuerst die Gesamtlänge in cm (Rollen × Länge), dann ÷ 100 für Meter.', hintShort:'(Rollen × cm) ÷ 100 = m.' }; } },

  { type:'alltag_craft', stufe:3,
    gen:()=>{ const l=rnd(4,8), b=rnd(3,l-1); const preis_m2=pick([2,3,4]);
      const fl=l*b;
      return { format:'input', text:`Du möchtest deinen Garten (${l} m × ${b} m) mit Rindenmulch bedecken.\nRindenmulch kostet ${preis_m2} € pro m².\nWas kostet das?`, answer:fl*preis_m2, hintFull:'Zuerst die Gartenfläche berechnen (l × b), dann × Preis pro m².', hintShort:'Fläche × Preis/m².' }; } },

  { type:'alltag_home', stufe:3,
    gen:()=>{ const abschlag=pick([80,100,120,150]); const monate=pick([3,6]);
      const diff=pick([-30,-20,20,30,50]);
      const gesamt=abschlag*monate+diff;
      const richtung=diff>0?'nachzahlen':'zurückbekommen';
      return { format:'input', text:`Deine Stromrechnung für ${monate} Monate beträgt ${gesamt} €.\nDu hast monatlich ${abschlag} € als Abschlag gezahlt.\nWie viel musst du ${richtung}?`, answer:Math.abs(diff), hintFull:`Gezahlte Abschläge: ${abschlag} × ${monate} = ${abschlag*monate} €. Differenz zur Rechnung ergibt den Betrag.`, hintShort:'Abschläge gesamt − Rechnung.' }; } },

  { type:'alltag_family', stufe:3,
    gen:()=>{ const km=rnd(10,40); const tempo=pick([10,12,15,20]);
      const minuten=Math.round(km/tempo*60);
      return { format:'mc4', text:`Du fährst mit dem Fahrrad ${km} km.\nDein Tempo ist durchschnittlich ${tempo} km/h.\nWie lange bist du unterwegs? (in Minuten)`, answer:`${minuten} Minuten`, choices:[`${minuten} Minuten`,`${minuten+15} Minuten`,`${minuten-10} Minuten`,`${Math.round(minuten*1.5)} Minuten`], hintFull:'Zeit = Strecke ÷ Geschwindigkeit (in Stunden), dann × 60 für Minuten.', hintShort:'(km ÷ km/h) × 60.' }; } },

  { type:'alltag_home', stufe:3,
    gen:()=>{ const preis=pick([40,60,80,100]); const monate=pick([3,6,12]);
      return { format:'input', text:`Du möchtest ein Abonnement für ${monate} Monate kündigen.\nEs kostet ${preis} € pro Monat.\nWie viel Geld sparst du insgesamt?`, answer:preis*monate, hintFull:'Preis pro Monat × Anzahl der Monate.', hintShort:'Preis × Monate.' }; } },


  // ══ STUFE 4 — Mehrere Schritte, Handwerk korrekt ════════════════

  { type:'alltag_craft', stufe:4,
    gen:()=>{ const l=rnd(4,8), b=rnd(3,l-1), h=pick([2,2.5,3]);
      const wand1=l*h*2; const wand2=b*h*2; const gesamt=wand1+wand2;
      return { format:'input', text:`Ein Zimmer ist ${l} m lang, ${b} m breit und ${h} m hoch.\nDu möchtest alle vier Wände tapezieren.\nWie viele m² Tapete brauchst du?`, answer:gesamt, hintFull:`Zwei Wände à ${l} m × ${h} m und zwei Wände à ${b} m × ${h} m.\nAlso: 2×(${l}×${h}) + 2×(${b}×${h}).`, hintShort:'2×(l×h) + 2×(b×h).' }; } },

  { type:'alltag_craft', stufe:4,
    gen:()=>{ const l=rnd(4,7), b=rnd(3,l-1), h=pick([2,2.5]);
      const wandflaeche=2*(l+b)*h;
      const dose_deckt=pick([5,10]); const preis=pick([15,20,25]);
      return { format:'input', text:`Ein Zimmer ist ${l} m × ${b} m, Raumhöhe ${h} m.\nDu möchtest alle Wände streichen.\nEine Dose Farbe deckt ${dose_deckt} m² und kostet ${preis} €.\nWas kostet das Material?`, answer:Math.ceil(wandflaeche/dose_deckt)*preis, hintFull:`Wandfläche: 2×(${l}×${h}) + 2×(${b}×${h}). Dann: Wie viele Dosen? (aufrunden) × Preis.`, hintShort:'Wandfläche → Dosen (aufrunden) → Kosten.' }; } },

  { type:'alltag_craft', stufe:4,
    gen:()=>{ const l=rnd(4,8), b=rnd(3,l-1), h=pick([2,2.5]);
      const wandflaeche=2*(l+b)*h;
      const tuer_h=2, tuer_b=pick([0.8,0.9,1.0]); const fenster=pick([1,2]);
      const abzug=tuer_h*tuer_b+fenster*1.2;
      const nutzflaeche=Math.round((wandflaeche-abzug)*10)/10;
      return { format:'input', text:`Du möchtest ein Zimmer (${l} m × ${b} m, Höhe ${h} m) tapezieren.\nAbzüge: 1 Tür (${tuer_b} m × 2 m) und ${fenster} Fenster (je 1,2 m²).\nWie viele m² Tapete brauchst du netto?`, answer:nutzflaeche, hintFull:`Wandfläche = 2×(l×h) + 2×(b×h). Dann Tür und Fenster abziehen.`, hintShort:'Wandfläche − Tür − Fenster.' }; } },

  { type:'alltag_craft', stufe:4,
    gen:()=>{ const l=rnd(4,8), b=rnd(3,l-1), h=pick([2,2.5]);
      const wandflaeche=2*(l*h+b*h);
      const bahnBreite=0.5; const bahnLaenge=h; const bahn_m2=bahnBreite*bahnLaenge;
      const bahnen=Math.ceil(wandflaeche/bahn_m2);
      return { format:'input', text:`Dein Zimmer ist ${l} m × ${b} m, Höhe ${h} m.\nTapetenbahnen sind 50 cm breit und so lang wie die Raumhöhe.\nWie viele Bahnen brauchst du für alle vier Wände?`, answer:bahnen, hintFull:`Wandfläche berechnen, dann ÷ Fläche pro Bahn (${bahnBreite} m × ${h} m). Aufrunden.`, hintShort:'Wandfläche ÷ Bahnfläche, aufrunden.' }; } },

  { type:'alltag_craft', stufe:4,
    gen:()=>{ const l=rnd(4,8), b=rnd(3,l-1); const h=pick([2,2.5,3]);
      const boden=l*b; const decke=l*b; const waende=2*(l+b)*h;
      const gesamt=boden+decke+waende;
      return { format:'input', text:`Du renovierst ein Zimmer (${l} m × ${b} m, Höhe ${h} m) komplett:\nBoden, Decke und alle vier Wände.\nWie viele m² musst du insgesamt behandeln?`, answer:gesamt, hintFull:'Boden + Decke + 4 Wände.\nBoden = Decke = l×b. Wände = 2×(l×h) + 2×(b×h).', hintShort:'Boden + Decke + Wandflächen.' }; } },

  { type:'alltag_craft', stufe:4,
    gen:()=>{ const l=rnd(4,8), b=rnd(3,l-1), h=pick([2,2.5]);
      const wandflaeche=2*(l+b)*h;
      const preis=pick([4,5,6]); const rollen_deckt=pick([5,6]);
      const rollen=Math.ceil(wandflaeche/rollen_deckt);
      return { format:'input', text:`Du tapezierst ein Zimmer (${l} m × ${b} m, Höhe ${h} m).\nEine Tapetenrolle deckt ${rollen_deckt} m² und kostet ${preis} €.\nWas kostet das Material insgesamt?`, answer:rollen*preis, hintFull:`Wandfläche: 2×(l×h) + 2×(b×h). Dann ÷ ${rollen_deckt} m² pro Rolle (aufrunden). Dann × ${preis} €.`, hintShort:'Wandfläche → Rollen → Kosten.' }; } },

  { type:'alltag_family', stufe:4,
    gen:()=>{ const km=rnd(200,400); const verbrauch=pick([6,7,8]); const preis=pick([2,2,2]);
      const liter=Math.round(km*verbrauch/100);
      const kosten=liter*preis; const tank=pick([40,50,60]);
      const voll=Math.ceil(liter/tank);
      return { format:'input', text:`Ihr fahrt ${km} km in den Urlaub.\nDas Auto verbraucht ${verbrauch} l/100 km, Benzin kostet ${preis} €/l.\nDer Tank fasst ${tank} Liter (ihr startet leer).\nWie oft müsst ihr tanken?`, answer:voll, hintFull:'Zuerst den Gesamtverbrauch berechnen. Dann: Wie oft passt der Tank hinein? (aufrunden)', hintShort:'Gesamtverbrauch ÷ Tankgröße, aufrunden.' }; } },

  { type:'alltag_home', stufe:4,
    gen:()=>{ const mwst=pick([10,20]); const netto=rnd(2,10)*20;
      const brutto=netto+netto*mwst/100;
      return { format:'input', text:`Du kaufst ein Gerät für ${netto} € netto.\nDarauf kommen ${mwst}% Steuer.\nWas zahlst du als Endkunde?`, answer:brutto, hintFull:`${mwst}% von ${netto} € berechnen und dazuaddieren.`, hintShort:`Netto + ${mwst}%.` }; } },

  { type:'alltag_craft', stufe:4,
    gen:()=>{ const l=rnd(5,10), b=rnd(4,l-1), h=pick([2,2.5]);
      const wandflaeche=2*(l+b)*h;
      const tuer=2*1; const fenster=rnd(1,2)*1.5;
      const nutz=Math.round((wandflaeche-tuer-fenster)*10)/10;
      const preis=pick([4,5,6]);
      return { format:'input', text:`Zimmer: ${l} m × ${b} m, Höhe ${h} m.\nAbzüge: Türfläche 2 m², Fensterflächen ${fenster} m².\nFarbe kostet ${preis} €/m².\nWas kostet das Streichen der Wände?`, answer:Math.round(nutz*preis), hintFull:'Wandfläche berechnen, Öffnungen abziehen, dann × Preis.', hintShort:'(Wandfläche − Abzüge) × Preis.' }; } },

  { type:'alltag_family', stufe:4,
    gen:()=>{ const budget=pick([200,250,300]); const hotel=pick([60,70,80]); const tage=rnd(2,4);
      const essen_p_tag=pick([20,25,30]); const eintritt=pick([15,20,25]);
      const ausgaben=hotel*tage+essen_p_tag*tage+eintritt;
      return { format:'input', text:`Du planst ${tage} Tage Kurzurlaub mit ${budget} € Budget.\nHotel: ${hotel} € pro Nacht.\nEssen: ${essen_p_tag} € pro Tag.\nMuseum: ${eintritt} € Eintritt.\nWie viel Geld hast du danach noch übrig?`, answer:budget-ausgaben, hintFull:'Alle Ausgaben berechnen und addieren: Hotel (×Tage) + Essen (×Tage) + Eintritt. Dann vom Budget abziehen.', hintShort:'Budget − (Hotel×Tage) − (Essen×Tage) − Eintritt.' }; } },

  { type:'alltag_craft', stufe:4,
    gen:()=>{ const l=rnd(4,8), b=rnd(3,l-1), h=pick([2,2.5]);
      const boden=l*b; const preis_boden=pick([15,20,25]);
      const waende=2*(l+b)*h; const preis_wand=pick([4,5]);
      const gesamt=boden*preis_boden+waende*preis_wand;
      return { format:'input', text:`Du renovierst ein Zimmer (${l} m × ${b} m, Höhe ${h} m).\nNeuer Boden: ${preis_boden} €/m².\nWände streichen: ${preis_wand} €/m².\nWas kostet die Renovierung insgesamt?`, answer:gesamt, hintFull:'Zuerst Bodenfläche × Preis, dann Wandfläche × Preis, dann addieren.', hintShort:'(Boden × Preis) + (Wände × Preis).' }; } },

  { type:'alltag_family', stufe:4,
    gen:()=>{ const stunden=pick([4,5,8,10]); const lohn=pick([10,20]);
      const tage=pick([4,5]); const steuer=pick([10,20]);
      const brutto=stunden*lohn*tage;
      const netto=brutto-brutto*steuer/100;
      return { format:'input', text:`Du arbeitest ${tage} Tage à ${stunden} Stunden.\nDein Stundenlohn ist ${lohn} €.\nVom Bruttolohn werden ${steuer}% Abgaben abgezogen.\nWas bekommst du ausgezahlt?`, answer:netto, hintFull:`Erst Brutto: ${stunden} × ${tage} × ${lohn} €. Dann ${steuer}% abziehen.`, hintShort:`Brutto − ${steuer}%.` }; } },

  { type:'alltag_craft', stufe:4,
    gen:()=>{ const l=rnd(4,8), b=rnd(3,l-1), h=pick([2,2.5]);
      const wandflaeche=2*(l+b)*h;
      const bahn_breite=0.5;
      const umfang=2*(l+b);
      const bahnen_pro_runde=Math.ceil(umfang/bahn_breite);
      const bahnen_gesamt=bahnen_pro_runde;
      const laenge_pro_rolle=pick([10,12,15]);
      const rollen=Math.ceil(bahnen_gesamt*h/laenge_pro_rolle);
      return { format:'input', text:`Zimmer: ${l} m × ${b} m, Höhe ${h} m.\nTapetenbahnen sind 50 cm (0,5 m) breit.\nEine Tapetenrolle ist ${laenge_pro_rolle} m lang.\nWie viele Rollen brauchst du?`, answer:rollen, hintFull:`Wandumfang = 2×(l+b). Bahnen = Umfang ÷ 0,5 m (aufrunden). Gesamtlänge = Bahnen × ${h} m. Rollen = Länge ÷ ${laenge_pro_rolle} m (aufrunden).`, hintShort:'Umfang → Bahnen → Länge → Rollen (immer aufrunden).' }; } },

  { type:'alltag_home', stufe:4,
    gen:()=>{ const rabatt=pick([10,20,25,50]);
      const preis=rnd(2,8)*20;
      const ersparnis=preis*rabatt/100;
      const endpreis=preis-ersparnis;
      return { format:'input', text:`Ein Gerät kostet ${preis} €.\nDu bekommst ${rabatt}% Händlerrabatt.\nWas zahlst du am Ende?`, answer:endpreis, hintFull:`${rabatt}% von ${preis} € berechnen und abziehen.`, hintShort:`Preis − ${rabatt}%.` }; } },

  { type:'alltag_family', stufe:4,
    gen:()=>{ const monat=pick([800,1000,1200]); const monate=pick([3,6]);
      const miete=pick([300,350,400]); const lebenshaltung=pick([200,250,300]); const sonstiges=pick([50,80,100]);
      const ausgaben=(miete+lebenshaltung+sonstiges)*monate;
      const einnahmen=monat*monate;
      return { format:'input', text:`Du verdienst ${monat} € im Monat (netto).\nDeine monatlichen Ausgaben:\nMiete: ${miete} €, Lebenshaltung: ${lebenshaltung} €, Sonstiges: ${sonstiges} €.\nWie viel hast du nach ${monate} Monaten gespart?`, answer:einnahmen-ausgaben, hintFull:'Zuerst Gesamteinnahmen und Gesamtausgaben berechnen, dann subtrahieren.', hintShort:'Einnahmen − Ausgaben.' }; } },

  { type:'alltag_craft', stufe:4,
    gen:()=>{ const l=rnd(5,9), b=rnd(4,l-1), h=pick([2,2.5]);
      const fl_boden=l*b;
      const fl_wand=2*(l+b)*h;
      const pkg_deckt=pick([5,8,10]);
      const preis_pkg=pick([20,25,30]);
      const pkg=Math.ceil((fl_boden+fl_wand)/pkg_deckt);
      return { format:'input', text:`Du sanierst einen Kellerraum (${l} m × ${b} m, Höhe ${h} m).\nBoden und alle Wände werden mit Feuchtigkeitsschutz gestrichen.\nEin Paket deckt ${pkg_deckt} m² und kostet ${preis_pkg} €.\nWie viel kostet das Material?`, answer:pkg*preis_pkg, hintFull:'Boden + Wandflächen zusammenzählen, dann ÷ Deckfläche pro Paket (aufrunden), dann × Preis.', hintShort:'(Boden+Wände) → Pakete → Kosten.' }; } },

  { type:'alltag_home', stufe:4,
    gen:()=>{ const verbrauch=pick([200,250,300]); const preis_kwh=pick([30,35,40]);
      const monate=pick([3,6]); const abschlag=pick([60,70,80]);
      const gesamt_kwh=verbrauch*monate;
      const rechnung=Math.round(gesamt_kwh*preis_kwh/100);
      const gezahlt=abschlag*monate;
      const diff=rechnung-gezahlt;
      return { format:'input', text:`Du verbrauchst im Schnitt ${verbrauch} kWh Strom pro Monat.\nDer Preis beträgt ${preis_kwh} Cent pro kWh.\nDu hast ${monate} Monate lang je ${abschlag} € Abschlag gezahlt.\nWie viel musst du nachzahlen?`, answer:Math.abs(diff), hintFull:'Zuerst den tatsächlichen Verbrauch × Preis in € ausrechnen. Dann die gezahlten Abschläge abziehen.', hintShort:'Rechnung − gezahlte Abschläge.' }; } },

  { type:'alltag_craft', stufe:4,
    gen:()=>{ const l=rnd(4,8), b=rnd(3,l-1), h=pick([2,2.5]);
      const boden=l*b; const preis_fliesen=pick([20,25,30]);
      const waende=2*(l+b)*h; const preis_farbe=pick([4,5,6]);
      const fliesen_kosten=boden*preis_fliesen;
      const farb_kosten=Math.ceil(waende/5)*pick([15,20]);
      return { format:'input', text:`Du renovierst ein Bad (${l} m × ${b} m, Höhe ${h} m).\nBoden fliesen: ${preis_fliesen} €/m².\nWände streichen: eine Dose (5 m²) kostet ${farb_kosten/Math.ceil(waende/5)} €.\nWas kostet alles zusammen?`, answer:fliesen_kosten+farb_kosten, hintFull:'Bodenfläche × Fliesenpreis + Wandfläche → Dosen → Kosten addieren.', hintShort:'Boden + Wände separat rechnen, dann addieren.' }; } },

  { type:'alltag_family', stufe:4,
    gen:()=>{ const pers=pick([2,4,5,10]); const preis=pick([20,40,60,80]); const rabatt=pick([10,20,50]);
      const gesamt=pers*preis;
      const nach_rabatt=gesamt-gesamt*rabatt/100;
      return { format:'input', text:`Ihr bucht einen Ausflug für ${pers} Personen à ${preis} €.\nIhr bekommt ${rabatt}% Gruppenrabatt.\nWas zahlt ihr insgesamt?`, answer:nach_rabatt, hintFull:`Erst Gesamtpreis: ${pers} × ${preis} €. Dann ${rabatt}% abziehen.`, hintShort:`Gesamt − ${rabatt}%.` }; } },

  { type:'alltag_craft', stufe:4,
    gen:()=>{ const l=rnd(5,9), b=rnd(4,l-1), h=pick([2,2.5]);
      const wandflaeche=2*(l+b)*h;
      const grundierung_preis=pick([8,10,12]); const farbe_preis=pick([12,15,18]);
      const grundierung_dosen=Math.ceil(wandflaeche/10);
      const farbe_dosen=Math.ceil(wandflaeche/8);
      return { format:'input', text:`Zimmer: ${l} m × ${b} m, Höhe ${h} m.\nErst eine Schicht Grundierung (1 Dose = 10 m², Preis: ${grundierung_preis} €),\ndann eine Schicht Farbe (1 Dose = 8 m², Preis: ${farbe_preis} €).\nWas kostet das Streichen der Wände?`, answer:grundierung_dosen*grundierung_preis+farbe_dosen*farbe_preis, hintFull:'Wandfläche berechnen. Dann separat: Grundierung-Dosen × Preis + Farb-Dosen × Preis.', hintShort:'Wände → Grundierung + Farbe separat berechnen.' }; } },

];
