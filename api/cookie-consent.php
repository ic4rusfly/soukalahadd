<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');

$cookieName = 'souk_privacy_choice';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode([
        'choice' => ($_COOKIE[$cookieName] ?? null) === 'essential' ? 'essential' : null,
    ], JSON_UNESCAPED_SLASHES);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: GET, POST');
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$payload = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($payload) || ($payload['choice'] ?? null) !== 'essential') {
    http_response_code(400);
    echo json_encode(['error' => 'Choose essential storage']);
    exit;
}

$isHttps = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== '' && strtolower((string) $_SERVER['HTTPS']) !== 'off';
setcookie($cookieName, 'essential', [
    'expires' => time() + 60 * 60 * 24 * 365,
    'path' => '/',
    'secure' => $isHttps,
    'httponly' => false,
    'samesite' => 'Lax',
]);

http_response_code(200);
echo json_encode(['ok' => true, 'choice' => 'essential'], JSON_UNESCAPED_SLASHES);
