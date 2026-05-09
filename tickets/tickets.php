<?php
/**
 * tickets.php — Mathe-Trainer Ticket-System
 * Speichert Fehler-Tickets in tickets.json
 *
 * Endpunkte:
 *   POST  action=submit  → neues Ticket anlegen
 *   GET   action=list    → alle Tickets ausgeben (Admin)
 *   POST  action=resolve → Ticket als erledigt markieren
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

define('TICKETS_FILE', __DIR__ . '/tickets.json');
define('MAX_TICKETS',  500);
define('MAX_DESC_LEN', 1000);

/* ══ LADEN ══════════════════════════════════ */
function loadTickets(): array {
    if (!file_exists(TICKETS_FILE)) return [];
    $raw = file_get_contents(TICKETS_FILE);
    if (!$raw) return [];
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

/* ══ SPEICHERN ══════════════════════════════ */
function saveTickets(array $tickets): void {
    $tmp = TICKETS_FILE . '.tmp';
    file_put_contents($tmp, json_encode($tickets, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
    rename($tmp, TICKETS_FILE);
}

/* ══ TEXT BEREINIGEN ════════════════════════ */
function cleanText(string $s, int $maxLen = 500): string {
    $s = trim(strip_tags($s));
    return mb_substr($s, 0, $maxLen);
}

/* ══ ROUTING ════════════════════════════════ */
$action = $_GET['action'] ?? 'list';
$req    = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $body = file_get_contents('php://input');
    $req  = json_decode($body, true) ?? [];
    $action = $req['action'] ?? $action;
}

/* ── SUBMIT ─────────────────────────────────────────────────── */
if ($action === 'submit') {
    $d = $req['data'] ?? [];

    $type = in_array($d['type'] ?? '', ['manual','auto']) ? $d['type'] : 'manual';
    $desc = cleanText($d['description'] ?? '', MAX_DESC_LEN);

    // Spielzustand
    $gameState = [];
    if (!empty($d['gameState']) && is_array($d['gameState'])) {
        $gs = $d['gameState'];
        $gameState = [
            'topic'    => cleanText($gs['topic']    ?? ''),
            'stage'    => cleanText($gs['stage']    ?? ''),
            'question' => cleanText($gs['question'] ?? '', 500),
            'answer'   => cleanText($gs['answer']   ?? ''),
            'format'   => cleanText($gs['format']   ?? ''),
            'stufe'    => intval($gs['stufe']        ?? 0),
        ];
    }

    // Fehlerinfo (nur bei auto-Tickets)
    $errorInfo = [];
    if ($type === 'auto' && !empty($d['errorInfo']) && is_array($d['errorInfo'])) {
        $ei = $d['errorInfo'];
        $errorInfo = [
            'message' => cleanText($ei['message'] ?? '', 500),
            'source'  => cleanText($ei['source']  ?? ''),
            'line'    => intval($ei['line']   ?? 0),
            'col'     => intval($ei['col']    ?? 0),
        ];
    }

    $tickets = loadTickets();

    // Duplikat-Check: gleiche Fehlermeldung innerhalb 60 Sekunden nicht doppelt speichern
    $now = time();
    foreach (array_slice($tickets, -20) as $t) {
        if ($t['type'] === $type
            && $t['description'] === $desc
            && ($now - ($t['ts'] ?? 0)) < 60) {
            echo json_encode(['ok' => true, 'duplicate' => true]);
            exit;
        }
    }

    $id = 'T' . str_pad(count($tickets) + 1, 4, '0', STR_PAD_LEFT);

    $ticket = [
        'id'          => $id,
        'ts'          => $now,
        'timestamp'   => date('d.m.Y H:i:s', $now),
        'type'        => $type,
        'description' => $desc,
        'gameState'   => $gameState,
        'errorInfo'   => $errorInfo,
        'resolved'    => false,
    ];

    $tickets[] = $ticket;

    // Maximal MAX_TICKETS behalten (älteste löschen)
    if (count($tickets) > MAX_TICKETS) {
        $tickets = array_slice($tickets, -MAX_TICKETS);
    }

    saveTickets($tickets);
    echo json_encode(['ok' => true, 'id' => $id]);
    exit;
}

/* ── RESOLVE ────────────────────────────────────────────────── */
if ($action === 'resolve') {
    $id = cleanText($req['id'] ?? '');
    if (!$id) { echo json_encode(['ok' => false, 'error' => 'Missing id']); exit; }

    $tickets = loadTickets();
    $found = false;
    foreach ($tickets as &$t) {
        if ($t['id'] === $id) {
            $t['resolved'] = true;
            $t['resolvedAt'] = date('d.m.Y H:i:s');
            $found = true;
            break;
        }
    }
    unset($t);

    if ($found) {
        saveTickets($tickets);
        echo json_encode(['ok' => true]);
    } else {
        echo json_encode(['ok' => false, 'error' => 'Not found']);
    }
    exit;
}

/* ── LIST ───────────────────────────────────────────────────── */
if ($action === 'list') {
    $tickets = loadTickets();
    $filter  = $_GET['filter'] ?? 'all'; // all | open | resolved | auto | manual
    $sort    = $_GET['sort']   ?? 'desc'; // desc | asc

    $filtered = array_filter($tickets, function($t) use ($filter) {
        if ($filter === 'open')     return !$t['resolved'];
        if ($filter === 'resolved') return  $t['resolved'];
        if ($filter === 'auto')     return  $t['type'] === 'auto';
        if ($filter === 'manual')   return  $t['type'] === 'manual';
        return true;
    });

    $filtered = array_values($filtered);
    if ($sort === 'desc') $filtered = array_reverse($filtered);

    $open     = count(array_filter($tickets, fn($t) => !$t['resolved']));
    $resolved = count($tickets) - $open;

    echo json_encode([
        'tickets'  => $filtered,
        'total'    => count($tickets),
        'open'     => $open,
        'resolved' => $resolved,
        'updated'  => date('d.m.Y H:i:s'),
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

echo json_encode(['ok' => false, 'error' => 'Unknown action']);
