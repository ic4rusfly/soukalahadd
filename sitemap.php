<?php
declare(strict_types=1);

header('Content-Type: application/xml; charset=utf-8');
header('Cache-Control: public, max-age=3600');
header('X-Content-Type-Options: nosniff');

function publicSiteBase(): string
{
    $configured = trim((string) getenv('SITE_URL'));
    if ($configured !== '') {
        $parts = parse_url($configured);
        if (
            !is_array($parts)
            || !in_array(strtolower((string) ($parts['scheme'] ?? '')), ['http', 'https'], true)
            || empty($parts['host'])
            || isset($parts['user'])
            || isset($parts['pass'])
            || isset($parts['query'])
            || isset($parts['fragment'])
        ) {
            http_response_code(500);
            exit('SITE_URL must be a public http or https URL without credentials, query or fragment.');
        }
        return rtrim($configured, '/');
    }

    $host = (string) ($_SERVER['SERVER_NAME'] ?? '');
    if ($host === '' || (!filter_var($host, FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME) && !filter_var($host, FILTER_VALIDATE_IP))) {
        http_response_code(500);
        exit('Set SITE_URL in the web server environment to generate the sitemap.');
    }
    $https = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== '' && strtolower((string) $_SERVER['HTTPS']) !== 'off';
    $scheme = $https ? 'https' : 'http';
    $port = (int) ($_SERVER['SERVER_PORT'] ?? ($https ? 443 : 80));
    $portSuffix = (($https && $port !== 443) || (!$https && $port !== 80)) ? ':' . $port : '';
    return $scheme . '://' . $host . $portSuffix;
}

$base = publicSiteBase();
$pages = [
    '',
    'visit/',
    'planner/',
    'market/',
    'map/',
    'wayfinding/',
    'field-notes/',
    'faq/',
    'explore/',
    'souk/',
    'history/',
    'culture/',
    'agriculture/',
    'nearby/',
    'privacy/',
    'terms/',
];

$xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];
foreach ($pages as $path) {
    $location = htmlspecialchars($base . '/' . $path, ENT_XML1 | ENT_QUOTES, 'UTF-8');
    $file = __DIR__ . '/' . $path . 'index.html';
    $modified = is_file($file) ? filemtime($file) : false;

    $xml[] = '  <url>';
    $xml[] = '    <loc>' . $location . '</loc>';
    if ($modified !== false) {
        $xml[] = '    <lastmod>' . gmdate('Y-m-d', $modified) . '</lastmod>';
    }
    $xml[] = '  </url>';
}
$xml[] = '</urlset>';
echo implode("\n", $xml);
