<?php

declare(strict_types=1);

namespace SoukAlAhad\Policies;

/**
 * Allow-list of URL schemes used across the guide.
 */
final class UrlPolicy
{
    public static function isHttpUrl(string $url): bool
    {
        $parts = parse_url($url);
        if (!is_array($parts) || empty($parts['host'])) {
            return false;
        }

        $scheme = strtolower((string) ($parts['scheme'] ?? ''));
        if (!in_array($scheme, ['http', 'https'], true)) {
            return false;
        }

        return filter_var($parts['host'], FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME) !== false
            || filter_var($parts['host'], FILTER_VALIDATE_IP) !== false;
    }

    public static function normalize(string $url): string
    {
        $url = trim($url);
        if ($url === '') {
            return '';
        }

        if (!preg_match('#^[a-zA-Z][a-zA-Z0-9+.-]*://#', $url) === 1) {
            $url = 'https://' . $url;
        }

        return $url;
    }
}
