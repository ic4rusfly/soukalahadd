<?php

declare(strict_types=1);

/**
 * Souk El Had visitor guide — public front controller.
 *
 * This is the only PHP file that belongs in public_html. It hands every
 * request that is not a real file (an asset or an uploaded image) to the
 * private application, which lives outside the document root.
 *
 * Deployment reminder:
 *   public/index.php, public/.htaccess, public/assets/ and public/uploads/
 *     -> public_html/
 *   soukalahadd-private/
 *     -> a sibling folder outside public_html
 */

$privateCandidates = [];

$configured = getenv('SOUK_PRIVATE_PATH');
if (is_string($configured) && $configured !== '') {
    $privateCandidates[] = $configured;
}

$privateCandidates[] = __DIR__ . '/../soukalahadd-private';
$privateCandidates[] = dirname(__DIR__) . '/soukalahadd-private';

$privatePath = null;
foreach ($privateCandidates as $candidate) {
    $candidate = rtrim((string) $candidate, '/');
    if ($candidate !== '' && is_file($candidate . '/app/bootstrap.php')) {
        $privatePath = $candidate;
        break;
    }
}

if ($privatePath === null) {
    http_response_code(500);
    header('Content-Type: text/plain; charset=utf-8');
    header('X-Content-Type-Options: nosniff');

    echo "The Souk El Had application folder could not be found.\n\n";
    echo "Upload the contents of soukalahadd-private/ to a folder outside public_html,\n";
    echo "next to public_html itself, then reload this page.\n";
    exit(1);
}

require $privatePath . '/app/bootstrap.php';

$kernel = new SoukAlAhad\Kernel($privatePath);
$kernel->handle()->send();
