/* data/mixed.js — Gemischt Aufgabendatenbank
   Zieht Aufgaben aus allen anderen Datenbanken — nur Referenzliste der Typen
   Die Aufgaben selbst kommen aus den jeweiligen DB_* Arrays.
*/
const DB_MIXED = [
  // Diese Datei definiert nur welche Typen in welcher Stufe verwendet werden.
  // Die eigentlichen Aufgaben liefern die anderen Datenbanken.
  // questions.js zieht entsprechend aus den passenden DBs.
  { stufe: 1, types: ['add_easy','sub_easy','missing_easy'] },
  { stufe: 2, types: ['add','sub','mul','unit_length','unit_weight'] },
  { stufe: 3, types: ['add','sub','mul','div','pvs_simple','pvs2','unit_time'] },
  { stufe: 4, types: ['mul','div','pvs2','pvs3','pvs_missing','unit_word','unit_compare','pct_basic','pct_key','time_span','geo_peri_rect','geo_area_rect'] },
];
