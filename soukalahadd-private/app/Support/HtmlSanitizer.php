<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

/**
 * Allow-list HTML sanitizer for admin-authored article content.
 *
 * The guide pages use a known set of elements and attributes; anything else is
 * stripped so that a compromised admin account cannot inject scripts.
 */
final class HtmlSanitizer
{
    /** @var array<string, list<string>> */
    private const ALLOWED = [
        'p' => ['class', 'id', 'dir', 'lang'],
        'span' => ['class', 'id', 'dir', 'lang', 'aria-hidden'],
        'div' => ['class', 'id', 'dir', 'lang', 'role', 'aria-labelledby', 'aria-label', 'aria-hidden', 'aria-live'],
        'br' => [],
        'hr' => [],
        'strong' => [],
        'b' => [],
        'em' => [],
        'i' => [],
        'u' => [],
        'small' => [],
        'sup' => [],
        'sub' => [],
        'h1' => ['class', 'id'],
        'h2' => ['class', 'id'],
        'h3' => ['class', 'id'],
        'h4' => ['class', 'id'],
        'h5' => ['class', 'id'],
        'h6' => ['class', 'id'],
        'ul' => ['class', 'id'],
        'ol' => ['class', 'id'],
        'li' => ['class', 'id'],
        'dl' => ['class', 'id'],
        'dt' => ['class', 'id'],
        'dd' => ['class', 'id'],
        'blockquote' => ['class', 'id', 'cite'],
        'figure' => ['class', 'id'],
        'figcaption' => ['class', 'id'],
        'a' => ['class', 'id', 'href', 'target', 'rel', 'title', 'lang', 'dir'],
        'img' => ['class', 'id', 'src', 'alt', 'title', 'width', 'height', 'loading', 'decoding', 'srcset', 'sizes'],
        'section' => ['class', 'id', 'aria-labelledby', 'aria-label', 'aria-hidden'],
        'article' => ['class', 'id', 'aria-labelledby', 'aria-label'],
        'nav' => ['class', 'id', 'aria-label', 'aria-labelledby'],
        'aside' => ['class', 'id', 'aria-label'],
        'header' => ['class', 'id'],
        'footer' => ['class', 'id'],
        'main' => ['class', 'id'],
        'table' => ['class', 'id'],
        'thead' => ['class', 'id'],
        'tbody' => ['class', 'id'],
        'tr' => ['class', 'id'],
        'th' => ['class', 'id', 'scope', 'colspan', 'rowspan'],
        'td' => ['class', 'id', 'colspan', 'rowspan'],
        'details' => ['class', 'id', 'open'],
        'summary' => ['class', 'id'],
        'time' => ['class', 'id', 'datetime'],
        'abbr' => ['class', 'id', 'title'],
        'code' => ['class', 'id'],
        'pre' => ['class', 'id'],
    ];

    /** @var array<string, list<string>> */
    private const ALLOWED_SVG = [
        'svg' => ['class', 'id', 'viewBox', 'xmlns', 'role', 'aria-label', 'aria-hidden', 'focusable', 'width', 'height', 'fill', 'stroke'],
        'g' => ['class', 'id', 'transform', 'fill', 'stroke', 'opacity'],
        'path' => ['class', 'id', 'd', 'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'fill-rule', 'clip-rule', 'opacity'],
        'rect' => ['class', 'id', 'x', 'y', 'width', 'height', 'rx', 'ry', 'fill', 'stroke', 'opacity'],
        'circle' => ['class', 'id', 'cx', 'cy', 'r', 'fill', 'stroke', 'opacity'],
        'ellipse' => ['class', 'id', 'cx', 'cy', 'rx', 'ry', 'fill', 'stroke', 'opacity'],
        'line' => ['class', 'id', 'x1', 'y1', 'x2', 'y2', 'stroke', 'stroke-width'],
        'polyline' => ['class', 'id', 'points', 'fill', 'stroke'],
        'polygon' => ['class', 'id', 'points', 'fill', 'stroke'],
        'defs' => [],
        'title' => [],
        'desc' => [],
        'clippath' => ['class', 'id'],
        'lineargradient' => ['class', 'id', 'x1', 'y1', 'x2', 'y2', 'gradientUnits'],
        'stop' => ['class', 'id', 'offset', 'stop-color', 'stop-opacity'],
        'pattern' => ['class', 'id', 'width', 'height', 'patternUnits', 'patternTransform'],
        'filter' => ['class', 'id', 'x', 'y', 'width', 'height', 'filterUnits'],
        'fedropshadow' => ['class', 'id', 'dx', 'dy', 'stdDeviation', 'flood-color', 'flood-opacity'],
        'mask' => ['class', 'id'],
        'use' => ['class', 'id', 'href', 'xlink:href'],
        'symbol' => ['class', 'id', 'viewBox'],
        'text' => ['class', 'id', 'x', 'y', 'dx', 'dy', 'fill', 'font-size', 'text-anchor'],
        'tspan' => ['class', 'id', 'x', 'y', 'dx', 'dy'],
    ];

    /** Tags that never have a closing partner. */
    private const VOID = ['br', 'hr', 'img', 'input', 'meta', 'link', 'source', 'area', 'base', 'col', 'embed', 'param', 'track', 'wbr'];

    public static function clean(?string $html): string
    {
        $input = trim((string) $html);
        if ($input === '') {
            return '';
        }

        $allowed = array_merge(self::ALLOWED, self::ALLOWED_SVG);
        $output = '';
        $index = 0;
        $length = strlen($input);
        $openStack = [];

        while ($index < $length) {
            $next = strpos($input, '<', $index);
            if ($next === false) {
                $output .= self::escapeText(substr($input, $index));
                break;
            }

            if ($next > $index) {
                $output .= self::escapeText(substr($input, $index, $next - $index));
            }

            if (preg_match('#^<!--.*?-->#s', substr($input, $next), $comment) === 1) {
                $index = $next + strlen($comment[0]);
                continue;
            }

            $closing = $next + 1 < $length && $input[$next + 1] === '/';
            $tagStart = $closing ? $next + 2 : $next + 1;

            if (preg_match('#^([a-zA-Z][a-zA-Z0-9:-]*)((?:[^>"\']|"[^"]*"|\'[^\']*\')*?)(/?)>#s', substr($input, $tagStart), $tag) !== 1) {
                // Not a tag we understand: escape the bracket and move on.
                $output .= '&lt;';
                $index = $next + 1;
                continue;
            }

            $name = strtolower($tag[1]);
            $attributes = self::parseAttributes($tag[2]);
            $selfClosing = $tag[3] === '/' || in_array($name, self::VOID, true);
            $index = $tagStart + strlen($tag[0]);

            if (!isset($allowed[$name])) {
                // Drop the tag but keep any text it contained.
                continue;
            }

            if ($closing) {
                $position = array_search($name, array_reverse($openStack, true), true);
                if ($position !== false) {
                    // Close everything opened after this tag, then the tag itself.
                    foreach (array_reverse(array_slice($openStack, $position + 1, null, true), true) as $tagName => $_) {
                        $output .= '</' . $tagName . '>';
                        unset($openStack[$tagName]);
                    }
                    $output .= '</' . $name . '>';
                    unset($openStack[$position]);
                }
                continue;
            }

            $output .= '<' . $name . self::renderAttributes($name, $attributes, $allowed[$name]);
            if ($selfClosing) {
                $output .= ' />';
            } else {
                $output .= '>';
                $openStack[] = $name;
            }
        }

        foreach (array_reverse($openStack) as $name) {
            $output .= '</' . $name . '>';
        }

        return $output;
    }

    private static function escapeText(string $text): string
    {
        return htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }

    /**
     * @return array<string, string|null>
     */
    private static function parseAttributes(string $raw): array
    {
        $attributes = [];
        if (preg_match_all('#([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s"\'>]+)))?#s', $raw, $matches, PREG_SET_ORDER) === false) {
            return $attributes;
        }

        foreach ($matches as $match) {
            $name = strtolower($match[1]);
            if ($name === '' || isset($attributes[$name])) {
                continue;
            }
            $value = $match[2] ?? $match[3] ?? $match[4] ?? null;
            $attributes[$name] = $value === null ? null : self::decode((string) $value);
        }

        return $attributes;
    }

    private static function decode(string $value): string
    {
        return html_entity_decode($value, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    }

    /**
     * @param array<string, string|null> $attributes
     * @param list<string> $allowedAttributes
     */
    private static function renderAttributes(string $tag, array $attributes, array $allowedAttributes): string
    {
        $rendered = '';

        foreach ($attributes as $name => $value) {
            if (!in_array($name, $allowedAttributes, true)) {
                continue;
            }

            if (str_starts_with($name, 'on')) {
                continue;
            }

            if ($value === null) {
                continue;
            }

            if (($name === 'href' || $name === 'src' || $name === 'cite') && !self::isSafeUrl($value)) {
                continue;
            }

            if ($tag === 'a' && $name === 'target' && $value !== '_blank') {
                continue;
            }

            $rendered .= ' ' . $name . '="' . self::escapeText($value) . '"';
        }

        if ($tag === 'a') {
            $target = $attributes['target'] ?? null;
            if ($target === '_blank' && !isset($attributes['rel'])) {
                $rendered .= ' rel="noopener noreferrer"';
            }
        }

        if ($tag === 'img') {
            $src = $attributes['src'] ?? null;
            if (is_string($src) && !str_starts_with($src, 'data:')) {
                $rendered .= ' loading="lazy" decoding="async"';
            }
        }

        return $rendered;
    }

    private static function isSafeUrl(string $url): bool
    {
        $trimmed = trim($url);
        if ($trimmed === '') {
            return false;
        }

        if (str_starts_with($trimmed, '/') || str_starts_with($trimmed, '#') || str_starts_with($trimmed, './') || str_starts_with($trimmed, '../')) {
            return true;
        }

        if (preg_match('#^https?://#i', $trimmed) === 1) {
            return true;
        }

        if (preg_match('#^(mailto|tel):#i', $trimmed) === 1) {
            return true;
        }

        return false;
    }
}
