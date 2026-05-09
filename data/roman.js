/* data/roman.js — Römische Zahlen — stufenweise Zeicheneinführung
   Stufe 1: I, V, X       (1–39)
   Stufe 2: + L           (40–89)
   Stufe 3: + C           (90–399)
   Stufe 4: + D           (400–899)
   Stufe 5: + M           (1000–3999)
*/
const DB_ROMAN = [

  // ══ STUFE 1 — I, V, X (Zahlen 1–39) ══════════════════════════

  // Zeichen kennenlernen
  {type:'roman_single',stufe:1,format:'mc4',text:'Was bedeutet das Zeichen  I  ?',answer:'1',choices:['1','5','10','50'],
   hintFull:'I ist das kleinste Zeichen. Merke: I = 1.',hintShort:'I = 1.'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was bedeutet das Zeichen  V  ?',answer:'5',choices:['5','1','10','50'],
   hintFull:'V steht für 5. Merkhilfe: Eine Hand hat 5 Finger — stelle dir ein V vor.',hintShort:'V = 5.'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was bedeutet das Zeichen  X  ?',answer:'10',choices:['10','5','1','20'],
   hintFull:'X steht für 10. Merkhilfe: Zwei V zusammengelegt ergeben X.',hintShort:'X = 10.'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Welches Zeichen steht für 5?',answer:'V',choices:['V','I','X','L'],
   hintFull:'Die drei Zeichen dieser Stufe: I = 1, V = 5, X = 10.',hintShort:'I, V, X — von klein nach groß.'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Welches Zeichen steht für 10?',answer:'X',choices:['X','V','I','L'],
   hintFull:'Die drei Zeichen dieser Stufe: I = 1, V = 5, X = 10.',hintShort:'X = 10.'},

  // Einfache Addition
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  II  als Zahl?',answer:'2',choices:['2','1','3','11'],
   hintFull:'Gleiche Zeichen werden addiert: I + I = ?',hintShort:'I + I = ?'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  III  als Zahl?',answer:'3',choices:['3','1','2','4'],
   hintFull:'Drei gleiche Zeichen — alle addieren: I + I + I = ?',hintShort:'I + I + I = ?'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  VI  als Zahl?',answer:'6',choices:['6','4','5','7'],
   hintFull:'Größeres Zeichen zuerst = Addition. V + I = ?',hintShort:'V + I = ?'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  VII  als Zahl?',answer:'7',choices:['7','5','8','6'],
   hintFull:'V = 5, dann I dahinter addieren: 5 + 1 + 1 = ?',hintShort:'V + I + I = ?'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  VIII  als Zahl?',answer:'8',choices:['8','7','9','3'],
   hintFull:'V = 5, dann drei I addieren: 5 + 3 = ?',hintShort:'V + III = ?'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  XI  als Zahl?',answer:'11',choices:['11','9','12','10'],
   hintFull:'X = 10, dann I dahinter addieren: 10 + 1 = ?',hintShort:'X + I = ?'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  XV  als Zahl?',answer:'15',choices:['15','10','5','20'],
   hintFull:'X = 10, V = 5. Größer zuerst = addieren: 10 + 5 = ?',hintShort:'X + V = ?'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  XX  als Zahl?',answer:'20',choices:['20','10','2','200'],
   hintFull:'Zwei gleiche Zeichen nebeneinander: X + X = ?',hintShort:'X + X = ?'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  XXX  als Zahl?',answer:'30',choices:['30','3','300','20'],
   hintFull:'Drei gleiche Zeichen: X + X + X = ?',hintShort:'X + X + X = ?'},

  // Subtraktionsregel mit I, V, X
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  IV  als Zahl?',answer:'4',choices:['4','6','1','5'],
   hintFull:'I steht VOR V — kleiner vor größer bedeutet Subtraktion: V − I = ?',hintShort:'Kleiner vor Größer = subtrahieren.'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  IX  als Zahl?',answer:'9',choices:['9','11','1','10'],
   hintFull:'I steht VOR X — kleiner vor größer: X − I = ?',hintShort:'X − I = ?'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  XIV  als Zahl?',answer:'14',choices:['14','16','9','15'],
   hintFull:'X = 10. Dann IV: I vor V = Subtraktion = 4. Addiere: 10 + 4 = ?',hintShort:'X + IV = ?'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Was ist  XIX  als Zahl?',answer:'19',choices:['19','21','9','18'],
   hintFull:'X = 10. Dann IX: I vor X = 9. Addiere: 10 + 9 = ?',hintShort:'X + IX = ?'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Wie schreibt man 4?',answer:'IV',choices:['IV','IIII','VI','IIV'],
   hintFull:'4 = 5 − 1. I vor V zeigt Subtraktion.',hintShort:'4 = V − I → IV'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Wie schreibt man 9?',answer:'IX',choices:['IX','VIIII','XI','IIX'],
   hintFull:'9 = 10 − 1. I vor X zeigt Subtraktion.',hintShort:'9 = X − I → IX'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Wie schreibt man 24?',answer:'XXIV',choices:['XXIV','XXIIIII','IXXV','XXVI'],
   hintFull:'24 = 20 + 4. XX = 20, IV = 4.',hintShort:'20 + 4 = XX + IV'},
  {type:'roman_single',stufe:1,format:'mc4',text:'Wie schreibt man 39?',answer:'XXXIX',choices:['XXXIX','XXXXI','XXIX','XXXIIX'],
   hintFull:'39 = 30 + 9. XXX = 30, IX = 9.',hintShort:'30 + 9 = XXX + IX'},


  // ══ STUFE 2 — + L (Zahlen 40–89) ═════════════════════════════

  {type:'roman_easy',stufe:2,format:'mc4',text:'Was bedeutet das neue Zeichen  L  ?',answer:'50',choices:['50','100','5','10'],
   hintFull:'L ist das vierte Zeichen. Es liegt zwischen X (10) und C (100).',hintShort:'L = 50.'},
  {type:'roman_easy',stufe:2,format:'mc4',text:'Was ist  XL  als Zahl?',answer:'40',choices:['40','60','14','50'],
   hintFull:'X steht VOR L — kleiner vor größer: L − X = ?',hintShort:'L − X = ?'},
  {type:'roman_easy',stufe:2,format:'mc4',text:'Was ist  LX  als Zahl?',answer:'60',choices:['60','40','50','70'],
   hintFull:'L ist größer als X — Größer zuerst = addieren: L + X = ?',hintShort:'L + X = ?'},
  {type:'roman_easy',stufe:2,format:'mc4',text:'Was ist  LXX  als Zahl?',answer:'70',choices:['70','60','80','50'],
   hintFull:'L = 50, XX = 20. Addiere: 50 + 20 = ?',hintShort:'L + X + X = ?'},
  {type:'roman_easy',stufe:2,format:'mc4',text:'Was ist  LXXX  als Zahl?',answer:'80',choices:['80','70','50','30'],
   hintFull:'L = 50, XXX = 30. Addiere: 50 + 30 = ?',hintShort:'L + XXX = ?'},
  {type:'roman_easy',stufe:2,format:'mc4',text:'Was ist  XLII  als Zahl?',answer:'42',choices:['42','38','52','32'],
   hintFull:'XL = 40 (Subtraktion), II = 2. Addiere: 40 + 2 = ?',hintShort:'XL + II = ?'},
  {type:'roman_easy',stufe:2,format:'mc4',text:'Was ist  LXIV  als Zahl?',answer:'64',choices:['64','66','54','74'],
   hintFull:'L = 50, X = 10, IV = 4. Addiere alle Teile.',hintShort:'L + X + IV = ?'},
  {type:'roman_easy',stufe:2,format:'mc4',text:'Wie schreibt man 40?',answer:'XL',choices:['XL','XXXX','LX','LL'],
   hintFull:'40 = 50 − 10. X vor L zeigt Subtraktion.',hintShort:'40 = L − X → XL'},
  {type:'roman_easy',stufe:2,format:'mc4',text:'Wie schreibt man 50?',answer:'L',choices:['L','XXXXX','VX','LL'],
   hintFull:'50 hat ein eigenes Zeichen — L. Maximal 3 gleiche Zeichen erlaubt!',hintShort:'50 = L'},
  {type:'roman_easy',stufe:2,format:'mc4',text:'Wie schreibt man 75?',answer:'LXXV',choices:['LXXV','VIIX','LXXIV','LXX'],
   hintFull:'75 = 50 + 20 + 5. L = 50, XX = 20, V = 5.',hintShort:'L + XX + V = ?'},
  {type:'roman_easy',stufe:2,format:'mc4',text:'Wie schreibt man 49?',answer:'XLIX',choices:['XLIX','IL','XXXXIX','XLVIIII'],
   hintFull:'49 = 40 + 9. XL = 40, IX = 9.',hintShort:'XL + IX = ?'},


  // ══ STUFE 3 — + C (Zahlen 90–399) ════════════════════════════

  {type:'roman_sub',stufe:3,format:'mc4',text:'Was bedeutet das neue Zeichen  C  ?',answer:'100',choices:['100','50','1000','10'],
   hintFull:'C kommt von „Centum" (lateinisch für hundert). Merkhilfe: Cent = 1/100 Euro.',hintShort:'C = 100.'},
  {type:'roman_sub',stufe:3,format:'mc4',text:'Was ist  XC  als Zahl?',answer:'90',choices:['90','110','10','100'],
   hintFull:'X steht VOR C — kleiner vor größer: C − X = ?',hintShort:'C − X = ?'},
  {type:'roman_sub',stufe:3,format:'mc4',text:'Was ist  CC  als Zahl?',answer:'200',choices:['200','20','2','2000'],
   hintFull:'Zwei gleiche Zeichen nebeneinander: C + C = ?',hintShort:'C + C = ?'},
  {type:'roman_sub',stufe:3,format:'mc4',text:'Was ist  CCC  als Zahl?',answer:'300',choices:['300','30','3','3000'],
   hintFull:'Drei gleiche Zeichen: C + C + C = ?',hintShort:'C + C + C = ?'},
  {type:'roman_sub',stufe:3,format:'mc4',text:'Was ist  CXX  als Zahl?',answer:'120',choices:['120','100','20','220'],
   hintFull:'C = 100, XX = 20. Addiere: 100 + 20 = ?',hintShort:'C + XX = ?'},
  {type:'roman_sub',stufe:3,format:'mc4',text:'Was ist  CXLV  als Zahl?',answer:'145',choices:['145','155','135','165'],
   hintFull:'C = 100, XL = 40, V = 5. Addiere alle Teile.',hintShort:'C + XL + V = ?'},
  {type:'roman_sub',stufe:3,format:'mc4',text:'Was ist  XCIX  als Zahl?',answer:'99',choices:['99','89','109','91'],
   hintFull:'XC = 90 (Subtraktion), IX = 9 (Subtraktion). Addiere: 90 + 9 = ?',hintShort:'XC + IX = ?'},
  {type:'roman_sub',stufe:3,format:'mc4',text:'Was ist  CCXLIV  als Zahl?',answer:'244',choices:['244','254','234','264'],
   hintFull:'CC = 200, XL = 40, IV = 4. Addiere alle Teile.',hintShort:'CC + XL + IV = ?'},
  {type:'roman_sub',stufe:3,format:'mc4',text:'Wie schreibt man 90?',answer:'XC',choices:['XC','LXXXX','CX','XCC'],
   hintFull:'90 = 100 − 10. X vor C zeigt Subtraktion.',hintShort:'90 = C − X → XC'},
  {type:'roman_sub',stufe:3,format:'mc4',text:'Wie schreibt man 100?',answer:'C',choices:['C','LXXXXX','VC','CC'],
   hintFull:'100 hat ein eigenes Zeichen: C.',hintShort:'100 = C'},
  {type:'roman_sub',stufe:3,format:'mc4',text:'Wie schreibt man 399?',answer:'CCCXCIX',choices:['CCCXCIX','CDIX','CCCIC','CCCXIX'],
   hintFull:'399 = 300 + 90 + 9. CCC = 300, XC = 90, IX = 9.',hintShort:'CCC + XC + IX = ?'},


  // ══ STUFE 4 — + D (Zahlen 400–899) ═══════════════════════════

  {type:'roman_medium',stufe:4,format:'mc4',text:'Was bedeutet das neue Zeichen  D  ?',answer:'500',choices:['500','100','50','1000'],
   hintFull:'D liegt zwischen C (100) und M (1000). D = 500.',hintShort:'D = 500.'},
  {type:'roman_medium',stufe:4,format:'mc4',text:'Was ist  CD  als Zahl?',answer:'400',choices:['400','600','100','500'],
   hintFull:'C steht VOR D — kleiner vor größer: D − C = ?',hintShort:'D − C = ?'},
  {type:'roman_medium',stufe:4,format:'mc4',text:'Was ist  DC  als Zahl?',answer:'600',choices:['600','400','500','700'],
   hintFull:'D ist größer als C — Größer zuerst = addieren: D + C = ?',hintShort:'D + C = ?'},
  {type:'roman_medium',stufe:4,format:'mc4',text:'Was ist  DCC  als Zahl?',answer:'700',choices:['700','600','800','500'],
   hintFull:'D = 500, CC = 200. Addiere: 500 + 200 = ?',hintShort:'D + CC = ?'},
  {type:'roman_medium',stufe:4,format:'mc4',text:'Was ist  DCCC  als Zahl?',answer:'800',choices:['800','700','900','500'],
   hintFull:'D = 500, CCC = 300. Addiere: 500 + 300 = ?',hintShort:'D + CCC = ?'},
  {type:'roman_medium',stufe:4,format:'mc4',text:'Was ist  CDXLIV  als Zahl?',answer:'444',choices:['444','454','434','464'],
   hintFull:'CD = 400, XL = 40, IV = 4. Addiere alle Teile.',hintShort:'CD + XL + IV = ?'},
  {type:'roman_medium',stufe:4,format:'mc4',text:'Was ist  DCCLXXVI  als Zahl?',answer:'776',choices:['776','766','786','756'],
   hintFull:'DCC = 700, LXX = 70, VI = 6. Addiere alle Teile.',hintShort:'DCC + LXX + VI = ?'},
  {type:'roman_medium',stufe:4,format:'mc4',text:'Was ist  CDXCIX  als Zahl?',answer:'499',choices:['499','489','509','491'],
   hintFull:'CD = 400, XC = 90, IX = 9. Addiere alle Teile.',hintShort:'CD + XC + IX = ?'},
  {type:'roman_medium',stufe:4,format:'mc4',text:'Wie schreibt man 400?',answer:'CD',choices:['CD','DC','CCCC','DX'],
   hintFull:'400 = 500 − 100. C vor D zeigt Subtraktion.',hintShort:'400 = D − C → CD'},
  {type:'roman_medium',stufe:4,format:'mc4',text:'Wie schreibt man 500?',answer:'D',choices:['D','CCCCC','LD','DD'],
   hintFull:'500 hat ein eigenes Zeichen: D.',hintShort:'500 = D'},
  {type:'roman_medium',stufe:4,format:'mc4',text:'Wie schreibt man 849?',answer:'DCCCXLIX',choices:['DCCCXLIX','DCCCIL','DCCXLIX','DCCCLIX'],
   hintFull:'849 = 800 + 40 + 9. DCCC = 800, XL = 40, IX = 9.',hintShort:'DCCC + XL + IX = ?'},


  // ══ STUFE 5 — + M (Zahlen 1000–3999) ═════════════════════════

  {type:'roman_hard',stufe:5,format:'mc4',text:'Was bedeutet das neue Zeichen  M  ?',answer:'1000',choices:['1000','500','100','10000'],
   hintFull:'M kommt von „Mille" (lateinisch für tausend). Merkhilfe: Millennium = 1000 Jahre.',hintShort:'M = 1000.'},
  {type:'roman_hard',stufe:5,format:'mc4',text:'Was ist  MC  als Zahl?',answer:'1100',choices:['1100','900','1000','1010'],
   hintFull:'M = 1000, C = 100. Größer zuerst = addieren: 1000 + 100 = ?',hintShort:'M + C = ?'},
  {type:'roman_hard',stufe:5,format:'mc4',text:'Was ist  CM  als Zahl?',answer:'900',choices:['900','1100','100','1000'],
   hintFull:'C steht VOR M — kleiner vor größer: M − C = ?',hintShort:'M − C = ?'},
  {type:'roman_hard',stufe:5,format:'mc4',text:'Was ist  MM  als Zahl?',answer:'2000',choices:['2000','200','20','3000'],
   hintFull:'Zwei gleiche Zeichen: M + M = ?',hintShort:'M + M = ?'},
  {type:'roman_hard',stufe:5,format:'mc4',text:'Was ist  MMI  als Zahl?',answer:'2001',choices:['2001','2100','2010','201'],
   hintFull:'MM = 2000, I = 1. Addiere: 2000 + 1 = ?',hintShort:'MM + I = ?'},
  {type:'roman_hard',stufe:5,format:'mc4',text:'Was ist  MCMXCIX  als Zahl?',answer:'1999',choices:['1999','1899','2099','1909'],
   hintFull:'Zerlege: M = 1000, CM = 900, XC = 90, IX = 9. Alle addieren.',hintShort:'M + CM + XC + IX = ?'},
  {type:'roman_hard',stufe:5,format:'mc4',text:'Was ist  MMXXIV  als Zahl?',answer:'2024',choices:['2024','2014','2044','2124'],
   hintFull:'Zerlege: MM = 2000, XX = 20, IV = 4. Addiere alle Teile.',hintShort:'MM + XX + IV = ?'},
  {type:'roman_hard',stufe:5,format:'mc4',text:'Was ist  MMMCMXCIX  als Zahl?',answer:'3999',choices:['3999','2999','3899','3909'],
   hintFull:'MMM = 3000, CM = 900, XC = 90, IX = 9. Addiere alle Teile.',hintShort:'MMM + CM + XC + IX = ?'},
  {type:'roman_hard',stufe:5,format:'mc4',text:'Wie schreibt man 1000?',answer:'M',choices:['M','DCCC','CM','MM'],
   hintFull:'1000 hat ein eigenes Zeichen: M.',hintShort:'1000 = M'},
  {type:'roman_hard',stufe:5,format:'mc4',text:'Wie schreibt man 1500?',answer:'MD',choices:['MD','MCD','ML','MC'],
   hintFull:'1500 = 1000 + 500. M = 1000, D = 500.',hintShort:'M + D = ?'},
  {type:'roman_hard',stufe:5,format:'mc4',text:'Wie schreibt man 2000?',answer:'MM',choices:['MM','MMMM','CM','II'],
   hintFull:'M = 1000. Für 2000 zwei M. Achtung: Maximal 3 gleiche Zeichen!',hintShort:'M + M = MM'},
  {type:'roman_hard',stufe:5,format:'mc4',text:'Was ist die größte Zahl im klassischen System?',answer:'3999 (MMMCMXCIX)',choices:['3999 (MMMCMXCIX)','9999','4000','MMMM'],
   hintFull:'Maximal 3 × M = 3000 als Basis. Mit CM + XC + IX kommt man auf 3999.',hintShort:'Max. 3 × M + CM + XC + IX.'},
];
