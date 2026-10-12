<?php

declare(strict_types=1);

namespace SoukAlAhad\Policies;

use SoukAlAhad\Support\Config;

/**
 * Rules for publishing a shop listing.
 *
 * A shop may only be published when all of the following are true:
 *   1. it has a current HTTPS source that a person can check,
 *   2. an explicit permission record exists, and
 *   3. it was verified inside the allowed verification window.
 *
 * The guide never publishes invented or unverified merchants, so the default
 * seed ships zero shop records.
 */
final class ShopPolicy
{
    public function __construct(private Config $config)
    {
    }

    public function verificationWindowDays(): int
    {
        return max(1, $this->config->int('shops.verification_window_days', 365));
    }

    public function sourceWindowDays(): int
    {
        return max(1, $this->config->int('shops.source_window_days', 365));
    }

    public function requiresPermission(): bool
    {
        return $this->config->bool('shops.require_permission', true);
    }

    /**
     * @param array<string, mixed> $shop
     * @return list<string> Human readable reasons the shop cannot be published.
     */
    public function publicationProblems(array $shop): array
    {
        $problems = [];

        $name = trim((string) ($shop['name'] ?? ''));
        if ($name === '') {
            $problems[] = 'A shop needs a name.';
        }

        $source = trim((string) ($shop['source_url'] ?? ''));
        if ($source === '') {
            $problems[] = 'A published shop needs a public HTTPS source.';
        } elseif (!$this->isHttpsUrl($source)) {
            $problems[] = 'The shop source must be an https:// address.';
        } elseif (!$this->isFresh($shop['source_checked_at'] ?? null, $this->sourceWindowDays())) {
            $problems[] = sprintf(
                'The shop source must have been checked within the last %d days.',
                $this->sourceWindowDays()
            );
        }

        if ($this->requiresPermission() && empty($shop['permission_granted_at'])) {
            $problems[] = 'A published shop needs an explicit permission record.';
        }

        $verifiedAt = $shop['verified_at'] ?? null;
        if ($verifiedAt === null || $verifiedAt === '') {
            $problems[] = 'A published shop must be verified.';
        } elseif (!$this->isFresh($verifiedAt, $this->verificationWindowDays())) {
            $problems[] = sprintf(
                'Verification is older than %d days; re-verify before publishing.',
                $this->verificationWindowDays()
            );
        }

        return $problems;
    }

    /**
     * @param array<string, mixed> $shop
     */
    public function canPublish(array $shop): bool
    {
        return $this->publicationProblems($shop) === [];
    }

    public function isHttpsUrl(string $url): bool
    {
        if (preg_match('#^https://#i', $url) !== 1) {
            return false;
        }

        $parts = parse_url($url);
        if (!is_array($parts) || empty($parts['host'])) {
            return false;
        }

        return filter_var($parts['host'], FILTER_VALIDATE_DOMAIN, FILTER_FLAG_HOSTNAME) !== false
            || filter_var($parts['host'], FILTER_VALIDATE_IP) !== false;
    }

    public function isFresh(mixed $timestamp, int $windowDays): bool
    {
        if ($timestamp === null || $timestamp === '' || $timestamp === '0000-00-00 00:00:00') {
            return false;
        }

        $moment = is_int($timestamp) ? $timestamp : strtotime((string) $timestamp . ' UTC');
        if ($moment === false) {
            return false;
        }

        return $moment >= (time() - ($windowDays * 86400)) && $moment <= (time() + 86400);
    }

    /**
     * Normalises a date input to a UTC datetime string, or null.
     */
    public function normalizeDate(mixed $value): ?string
    {
        if ($value === null) {
            return null;
        }

        $text = trim((string) $value);
        if ($text === '') {
            return null;
        }

        if (preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $text, $matches) === 1) {
            return $matches[1] . '-' . $matches[2] . '-' . $matches[3] . ' 00:00:00';
        }

        $moment = strtotime($text . ' UTC');

        return $moment === false ? null : gmdate('Y-m-d H:i:s', $moment);
    }
}
