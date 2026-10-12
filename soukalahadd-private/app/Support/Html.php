<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

/**
 * Escaping and formatting helpers used by the templates.
 */
final class Html
{
    public static function escape(mixed $value): string
    {
        return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }

    /** @param array<string, scalar|int|null> $attributes */
    public static function attributes(array $attributes): string
    {
        $parts = [];
        foreach ($attributes as $name => $value) {
            if ($value === null || $value === false) {
                continue;
            }
            if ($value === true) {
                $parts[] = self::escape($name);
                continue;
            }
            $parts[] = self::escape($name) . '="' . self::escape($value) . '"';
        }

        return implode(' ', $parts);
    }

    public static function url(string $path): string
    {
        if (preg_match('#^[a-zA-Z][a-zA-Z0-9+.-]*:#', $path) === 1 || str_starts_with($path, '//')) {
            return $path;
        }

        return '/' . ltrim($path, '/');
    }

    /**
     * Trims text for use in a meta description.
     */
    public static function summary(?string $text, int $limit = 160): string
    {
        $flat = trim((string) preg_replace('/\s+/', ' ', strip_tags((string) $text)) ?? '');

        if (function_exists('mb_strlen')) {
            if (mb_strlen($flat) <= $limit) {
                return $flat;
            }

            return rtrim(mb_substr($flat, 0, $limit - 1)) . '…';
        }

        if (strlen($flat) <= $limit) {
            return $flat;
        }

        return rtrim(substr($flat, 0, $limit - 1)) . '…';
    }
}
