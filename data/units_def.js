/* data/units_def.js — Einheiten-Definitionstabelle
   EINZIGE QUELLE DER WAHRHEIT für alle Einheiten-Umrechnungen in der App.
   Keine andere Datei darf Faktoren selbst definieren.
   ─────────────────────────────────────────────────────────────────────────
   LESEANLEITUNG:
     factor: X bedeutet "1 [unit] = X [nextSmaller]"
     Pfeil immer: GROSSE → KLEINE Einheit (Multiplikation)
     Rückwärts:   KLEINE → GROSSE Einheit (Division)
   ─────────────────────────────────────────────────────────────────────────
*/

const UNITS_DEF = {

  // ── LÄNGE (SI) ────────────────────────────────────────────────
  length: {
    label: 'Länge',
    units: [
      { symbol: 'km',  name: 'Kilometer',   factorToNext: 1000,  nextSmaller: 'm'  },
      { symbol: 'm',   name: 'Meter',        factorToNext: 100,   nextSmaller: 'cm' },
      { symbol: 'cm',  name: 'Zentimeter',   factorToNext: 10,    nextSmaller: 'mm' },
      { symbol: 'mm',  name: 'Millimeter',   factorToNext: null,  nextSmaller: null },
    ],
    // Absolute Faktoren relativ zu mm (der kleinsten Einheit)
    absFactors: { km: 1000000, m: 1000, cm: 10, mm: 1 },
    // VERBOTEN: dm ist nicht Teil dieses Systems (Verwirrung ↔ dm)
    forbidden: ['dm'],
  },

  // ── GEWICHT (SI) ──────────────────────────────────────────────
  weight: {
    label: 'Gewicht',
    units: [
      { symbol: 't',  name: 'Tonne',      factorToNext: 1000, nextSmaller: 'kg' },
      { symbol: 'kg', name: 'Kilogramm',   factorToNext: 1000, nextSmaller: 'g'  },
      { symbol: 'g',  name: 'Gramm',       factorToNext: 1000, nextSmaller: 'mg' },
      { symbol: 'mg', name: 'Milligramm',  factorToNext: null, nextSmaller: null },
    ],
    absFactors: { t: 1000000000, kg: 1000000, g: 1000, mg: 1 },
    forbidden: [],
  },

  // ── VOLUMEN ───────────────────────────────────────────────────
  volume: {
    label: 'Volumen',
    units: [
      { symbol: 'l',  name: 'Liter',       factorToNext: 1000, nextSmaller: 'ml' },
      { symbol: 'ml', name: 'Milliliter',   factorToNext: null, nextSmaller: null },
    ],
    absFactors: { l: 1000, ml: 1 },
    // cl (Centiliter) ist erlaubt aber NUR in Stufe 5+
    optional: { cl: { name: 'Centiliter', absFactorInMl: 10 } },
    forbidden: ['dl'],
  },

  // ── ZEIT ──────────────────────────────────────────────────────
  time: {
    label: 'Zeit',
    units: [
      { symbol: 'h',   name: 'Stunde',   factorToNext: 60, nextSmaller: 'min' },
      { symbol: 'min', name: 'Minute',   factorToNext: 60, nextSmaller: 's'   },
      { symbol: 's',   name: 'Sekunde',  factorToNext: null, nextSmaller: null },
    ],
    absFactors: { h: 3600, min: 60, s: 1 },
    forbidden: [],
  },

  // ── DIGITALE EINHEITEN — DEZIMAL (Einsteiger) ─────────────────
  // Faktor ist IMMER 1000 — NIEMALS 1024 in diesem System!
  data_decimal: {
    label: 'Datenmenge (dezimal)',
    note: 'Einsteiger-System. Faktor = 1000. Nicht mit binär mischen!',
    units: [
      { symbol: 'GB', name: 'Gigabyte',  factorToNext: 1000, nextSmaller: 'MB' },
      { symbol: 'MB', name: 'Megabyte',  factorToNext: 1000, nextSmaller: 'kB' },
      { symbol: 'kB', name: 'Kilobyte',  factorToNext: 1000, nextSmaller: 'B'  },
      { symbol: 'B',  name: 'Byte',      factorToNext: null, nextSmaller: null },
    ],
    absFactors: { GB: 1000000000, MB: 1000000, kB: 1000, B: 1 },
    forbidden: ['KiB', 'MiB', 'GiB', 'kb', 'mb', 'gb'], // Kleinbuchstaben = Bit, nicht Byte!
  },

  // ── DIGITALE EINHEITEN — BINÄR (Fortgeschritten) ─────────────
  // Faktor ist IMMER 1024 — NIEMALS 1000 in diesem System!
  data_binary: {
    label: 'Datenmenge (binär)',
    note: 'Fortgeschritten-System. Faktor = 1024. Nicht mit dezimal mischen!',
    units: [
      { symbol: 'GiB', name: 'Gibibyte',  factorToNext: 1024, nextSmaller: 'MiB' },
      { symbol: 'MiB', name: 'Mebibyte',  factorToNext: 1024, nextSmaller: 'KiB' },
      { symbol: 'KiB', name: 'Kibibyte',  factorToNext: 1024, nextSmaller: 'B'   },
      { symbol: 'B',   name: 'Byte',      factorToNext: null, nextSmaller: null  },
    ],
    absFactors: { GiB: 1073741824, MiB: 1048576, KiB: 1024, B: 1 },
    forbidden: ['kB', 'MB', 'GB'],
  },

  // ── BIT / BYTE ────────────────────────────────────────────────
  bit_byte: {
    label: 'Bit und Byte',
    note: '1 Byte = 8 Bit. Nicht mit kB/MB etc. mischen.',
    units: [
      { symbol: 'B', name: 'Byte', factorToNext: 8, nextSmaller: 'b' },
      { symbol: 'b', name: 'Bit',  factorToNext: null, nextSmaller: null },
    ],
    absFactors: { B: 8, b: 1 },
    forbidden: [],
  },
};

// ── VALIDIERUNGS-HILFSFUNKTION (für Entwicklung/Debug) ────────
// Gibt true zurück wenn eine Umrechnung korrekt ist
function validateUnitConversion(fromSymbol, toSymbol, factor, system) {
  const def = UNITS_DEF[system];
  if (!def) return false;
  const absFrom = def.absFactors[fromSymbol];
  const absTo   = def.absFactors[toSymbol];
  if (!absFrom || !absTo) return false;
  const expectedFactor = absFrom / absTo; // größer→kleiner = mult
  return Math.abs(factor - expectedFactor) < 0.001;
}

// ── FAKTOR-ABFRAGE (sicherer Abruf) ──────────────────────────
// Gibt den Faktor zurück um von fromSymbol nach toSymbol zu rechnen
// Positiv = Multiplikation (groß→klein), Negativ-Interpretation = Division (klein→groß)
function getUnitFactor(fromSymbol, toSymbol, system) {
  const def = UNITS_DEF[system];
  if (!def) return null;
  const absFrom = def.absFactors[fromSymbol];
  const absTo   = def.absFactors[toSymbol];
  if (!absFrom || !absTo) return null;
  return absFrom / absTo;
}
