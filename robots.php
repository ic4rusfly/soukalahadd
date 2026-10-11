<?php
declare(strict_types=1);

header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: public, max-age=3600');
header('X-Content-Type-Options: nosniff');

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
    $base = rtrim($configured, '/');
} else {
    $host = (string) ($_SERVER['SERVER_NAME'] ?? '');
    if ($host === '' || (!filter_var($host, FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME) && !filter_var($host, FILTER_VALIDATE_IP))) {
        http_response_code(500);
        exit('Set SITE_URL in the web server environment to generate the sitemap link.');
    }
    $https = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== '' && strtolower((string) $_SERVER['HTTPS']) !== 'off';
    $scheme = $https ? 'https' : 'http';
    $port = (int) ($_SERVER['SERVER_PORT'] ?? ($https ? 443 : 80));
    $portSuffix = (($https && $port !== 443) || (!$https && $port !== 80)) ? ':' . $port : '';
    $base = $scheme . '://' . $host . $portSuffix;
}

echo "User-agent: *\n";
echo "Allow: /\n";
echo "Disallow: /api/\n";
echo 'Sitemap: ' . $base . "/sitemap.xml\n";
