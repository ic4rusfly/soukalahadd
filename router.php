<?php
declare(strict_types=1);

$path = parse_url((string) ($_SERVER['REQUEST_URI'] ?? '/'), PHP_URL_PATH) ?: '/';

$routes = [
    '/sitemap.xml' => __DIR__ . '/sitemap.php',
    '/robots.txt' => __DIR__ . '/robots.php',
    '/api/cookie-consent' => __DIR__ . '/api/cookie-consent.php',
    '/api/cookie-consent.php' => __DIR__ . '/api/cookie-consent.php',
];

if (isset($routes[$path])) {
    require $routes[$path];
    exit;
}

$file = __DIR__ . $path;
if ($path !== '/' && is_file($file)) {
    return false;
}

return false;
