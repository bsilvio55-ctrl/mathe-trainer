<?php
/**
 * highscore.php — Mathe-Trainer Globales Highscore-System
 * Speichert Scores in scores.json (kein Datenbank-Setup nötig)
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

define('SCORES_FILE', __DIR__ . '/scores.json');
define('MAX_ENTRIES',  200);
define('MAX_NAME_LEN',  18);
define('RATE_LIMIT_SEC', 30);

// Gültige Kategorie-IDs
define('VALID_TOPICS', ['basic','pvs','units','mixed','pct','time','geo','roman','alltag','brueche']);

/* ══ SAISON ══════════════════════════════════ */
define('SEASON_FILE', __DIR__ . '/season.json');

function loadSeason(): array {
  if (!file_exists(SEASON_FILE)) return ['month' => 0, 'year' => 0];
  $raw = file_get_contents(SEASON_FILE);
  $data = json_decode($raw, true);
  return is_array($data) ? $data : ['month' => 0, 'year' => 0];
}

function saveSeason(array $data): void {
  file_put_contents(SEASON_FILE, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
}

function getCurrentSeason(): array {
  $month = (int)date('n');
  $year  = (int)date('Y');
  $months = ['','Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  $lastDay = date('d', mktime(0,0,0,$month+1,0,$year));
  return [
    'month'     => $month,
    'year'      => $year,
    'label'     => $months[$month] . ' ' . $year,
    'resetDate' => '01.' . str_pad($month+1>12?1:$month+1,2,'0',STR_PAD_LEFT) . '.' . ($month+1>12?$year+1:$year),
    'endDate'   => $lastDay . '.' . str_pad($month,2,'0',STR_PAD_LEFT) . '.' . $year,
  ];
}

// Monatswechsel erkennen und Punkte resetten (Speed-Zeiten bleiben erhalten)
function checkSeasonReset(array &$scores): bool {
  $season = loadSeason();
  $now    = getCurrentSeason();
  if ($season['month'] === $now['month'] && $season['year'] === $now['year']) return false;

  // Neuer Monat — Punkte nullen, Speed-Zeiten behalten
  foreach ($scores as &$entry) {
    $entry['pts']        = 0;
    $entry['acc']        = 0;
    $entry['total']      = 0;
    $entry['correct']    = 0;
    // speedTimes bleiben erhalten
  }
  unset($entry);

  saveSeason(['month' => $now['month'], 'year' => $now['year']]);
  return true;
}

/* ══ LADEN ══════════════════════════════════ */
function loadScores(): array {
  if (!file_exists(SCORES_FILE)) return [];
  $raw = file_get_contents(SCORES_FILE);
  if (!$raw) return [];
  $data = json_decode($raw, true);
  return is_array($data) ? $data : [];
}

/* ══ SPEICHERN ══════════════════════════════ */
function saveScores(array $scores): void {
  $tmp = SCORES_FILE . '.tmp';
  file_put_contents($tmp, json_encode($scores, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
  rename($tmp, SCORES_FILE);
}

/* ══ NAME BEREINIGEN ════════════════════════ */
function cleanName(string $name): string {
  $name = trim(strip_tags($name));
  $name = preg_replace('/[<>&"\'\/\\\\]/', '', $name);
  return mb_substr($name, 0, MAX_NAME_LEN);
}

/* ══ speedTimes validieren ══════════════════ */
function cleanSpeedTimes($raw): array {
  if (!is_array($raw)) return [];
  $clean = [];
  foreach (VALID_TOPICS as $topic) {
    if (isset($raw[$topic]) && is_numeric($raw[$topic]) && $raw[$topic] > 0) {
      $clean[$topic] = (int)$raw[$topic];
    }
  }
  return $clean;
}

/* ══ ROUTING ════════════════════════════════ */
$action = $_GET['action'] ?? 'list';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $body = file_get_contents('php://input');
  $req  = json_decode($body, true);
  $action = $req['action'] ?? 'submit';
}

/* ── SUBMIT ─────────────────────────────── */
if ($action === 'submit' && isset($req['data'])) {
  $d = $req['data'];

  if (empty($d['name']) || !isset($d['pts'])) {
    echo json_encode(['ok' => false, 'error' => 'Missing fields']);
    exit;
  }

  $name = cleanName((string)($d['name']));
  if (strlen($name) < 1) {
    echo json_encode(['ok' => false, 'error' => 'Invalid name']);
    exit;
  }

  $scores = loadScores();
  $now    = time();

  $existingIdx = null;
  foreach ($scores as $i => $s) {
    if ($s['name'] === $name) { $existingIdx = $i; break; }
  }

  if ($existingIdx !== null) {
    $lastUpdate = $scores[$existingIdx]['ts'] ?? 0;
    if (($now - $lastUpdate) < RATE_LIMIT_SEC) {
      echo json_encode(['ok' => true, 'msg' => 'rate_limited']);
      exit;
    }
  }

  // Neue speedTimes aus Request
  $newSpeedTimes = cleanSpeedTimes($d['speedTimes'] ?? []);

  // Alte speedTimes aus bestehendem Eintrag
  $oldSpeedTimes = [];
  if ($existingIdx !== null && isset($scores[$existingIdx]['speedTimes'])) {
    $oldSpeedTimes = cleanSpeedTimes($scores[$existingIdx]['speedTimes']);
  }

  // Merge: pro Kategorie die kleinere Zeit behalten
  $mergedSpeedTimes = $oldSpeedTimes;
  foreach ($newSpeedTimes as $topic => $ms) {
    if (!isset($mergedSpeedTimes[$topic]) || $ms < $mergedSpeedTimes[$topic]) {
      $mergedSpeedTimes[$topic] = $ms;
    }
  }

  // Beste Einzelzeit für Abwärtskompatibilität
  $bestSpeedMs    = null;
  $bestSpeedStage = '';
  if (!empty($mergedSpeedTimes)) {
    $bestSpeedMs    = min($mergedSpeedTimes);
    $bestSpeedStage = array_search($bestSpeedMs, $mergedSpeedTimes);
  }

  $entry = [
    'name'       => $name,
    'avatar'     => mb_substr((string)($d['avatar'] ?? '🧑'), 0, 8),
    'gender'     => in_array($d['gender'] ?? 'm', ['m','f']) ? $d['gender'] : 'm',
    'pts'        => max(0, (int)($d['pts'] ?? 0)),
    'correct'    => max(0, (int)($d['correct'] ?? 0)),
    'total'      => max(0, (int)($d['total'] ?? 0)),
    'acc'        => max(0, min(100, (int)($d['acc'] ?? 0))),
    'bestStreak' => max(0, (int)($d['bestStreak'] ?? 0)),
    'levelName'  => mb_substr(strip_tags((string)($d['levelName'] ?? '')), 0, 30),
    'levelIcon'  => mb_substr((string)($d['levelIcon'] ?? ''), 0, 8),
    'levelIdx'   => max(0, (int)($d['levelIdx'] ?? 0)),
    'stagesDone' => max(0, (int)($d['stagesDone'] ?? 0)),
    'speedTimes' => $mergedSpeedTimes,
    'speedMs'    => $bestSpeedMs,    // Abwärtskompatibilität
    'speedStage' => $bestSpeedStage, // Abwärtskompatibilität
    'ts'         => $now,
    'date'       => date('d.m.Y'),
  ];

  if ($existingIdx !== null) {
    $old = $scores[$existingIdx];
    $entry['pts']        = max($old['pts'],        $entry['pts']);
    $entry['correct']    = max($old['correct'],    $entry['correct']);
    $entry['total']      = max($old['total'],      $entry['total']);
    $entry['bestStreak'] = max($old['bestStreak'], $entry['bestStreak']);
    $entry['stagesDone'] = max($old['stagesDone'], $entry['stagesDone']);
    $scores[$existingIdx] = $entry;
  } else {
    $scores[] = $entry;
  }

  if (count($scores) > MAX_ENTRIES) {
    usort($scores, fn($a,$b) => $b['pts'] - $a['pts']);
    $scores = array_slice($scores, 0, MAX_ENTRIES);
  }

  saveScores($scores);
  echo json_encode(['ok' => true]);
  exit;
}

/* ── LIST ───────────────────────────────── */
if ($action === 'list') {
  $sort  = $_GET['sort']  ?? 'pts';
  $limit = min(50, max(1, (int)($_GET['limit'] ?? 50)));
  $scores = loadScores();

  // Saison-Reset prüfen (beim ersten Aufruf im neuen Monat)
  $wasReset = checkSeasonReset($scores);
  if ($wasReset) saveScores($scores);

  switch ($sort) {
    case 'acc':
      usort($scores, function($a, $b) {
        if ($b['acc'] !== $a['acc']) return $b['acc'] - $a['acc'];
        return $b['pts'] - $a['pts'];
      });
      break;
    case 'speed':
      usort($scores, fn($a,$b) => $b['pts'] - $a['pts']);
      break;
    default:
      usort($scores, fn($a,$b) => $b['pts'] - $a['pts']);
  }

  $result  = array_slice($scores, 0, $limit);
  $lastTs  = count($scores) > 0 ? max(array_column($scores, 'ts')) : 0;
  $updated = $lastTs > 0 ? date('d.m.Y H:i', $lastTs) . ' Uhr' : '';

  $season = getCurrentSeason();
  echo json_encode([
    'ok'      => true,
    'scores'  => $result,
    'total'   => count($scores),
    'updated' => $updated,
    'season'  => $season,
    'wasReset'=> $wasReset,
  ], JSON_UNESCAPED_UNICODE);
  exit;
}

/* ── SPEED-TOP3 ─────────────────────────── */
if ($action === 'speed') {
  $scores = loadScores();

  // Pro Kategorie: alle Zeiten sammeln, Top 3 ermitteln
  $topicNames = [
    'basic'   => 'Grundrechenarten',
    'pvs'     => 'Punkt vor Strich',
    'units'   => 'Einheiten',
    'mixed'   => 'Alles gemischt',
    'pct'     => 'Prozentrechnung',
    'time'    => 'Uhrzeiten',
    'geo'     => 'Geometrie',
    'roman'   => 'Römische Zahlen',
    'alltag'  => 'Alltagsaufgaben',
    'brueche' => 'Bruchrechnen',
  ];

  $byTopic = [];
  foreach ($scores as $entry) {
    $times = $entry['speedTimes'] ?? [];
    // Abwärtskompatibilität: altes speedMs/speedStage einbeziehen
    if (empty($times) && !empty($entry['speedMs']) && !empty($entry['speedStage'])) {
      $topic = $entry['speedStage']; // war früher stageId, jetzt topicId
      if (in_array($topic, VALID_TOPICS)) {
        $times[$topic] = (int)$entry['speedMs'];
      }
    }
    foreach ($times as $topic => $ms) {
      if (!in_array($topic, VALID_TOPICS)) continue;
      $byTopic[$topic][] = [
        'name'   => $entry['name'],
        'avatar' => $entry['avatar'] ?? '🧑',
        'ms'     => $ms,
      ];
    }
  }

  // Sortieren und Top 3
  $result = [];
  foreach ($byTopic as $topic => $entries) {
    usort($entries, fn($a,$b) => $a['ms'] - $b['ms']);
    $result[$topic] = [
      'label' => $topicNames[$topic] ?? $topic,
      'top3'  => array_slice($entries, 0, 3),
    ];
  }

  // Sortierung nach Kategorie-Reihenfolge
  $ordered = [];
  foreach (VALID_TOPICS as $t) {
    if (isset($result[$t])) $ordered[$t] = $result[$t];
  }

  echo json_encode(['ok' => true, 'topics' => $ordered, 'season' => getCurrentSeason()], JSON_UNESCAPED_UNICODE);
  exit;
}

/* ── FALLBACK ───────────────────────────── */
http_response_code(400);
echo json_encode(['ok' => false, 'error' => 'Unknown action']);
