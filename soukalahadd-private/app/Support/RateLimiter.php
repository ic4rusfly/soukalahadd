<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

/**
 * Login throttling backed by the private login_attempts table.
 *
 * Only a hash of the email address and the IP address are stored, so the table
 * never keeps a plain visitor identifier.
 */
final class RateLimiter
{
    public function __construct(
        private Database $database,
        private Config $config,
        private Logger $logger
    ) {
    }

    public function isBlocked(string $email): bool
    {
        $max = $this->config->int('security.login_max_attempts', 5);
        $window = $this->config->int('security.login_window_seconds', 900);

        if ($max <= 0) {
            return false;
        }

        return $this->failures($email, $window) >= $max;
    }

    public function secondsUntilReset(string $email): int
    {
        $window = $this->config->int('security.login_window_seconds', 900);
        $since = gmdate('Y-m-d H:i:s', time() - $window);

        $row = $this->database->selectOne(
            'SELECT MIN(created_at) AS first_attempt FROM login_attempts WHERE email_hash = :hash AND successful = 0 AND created_at >= :since',
            ['hash' => $this->hash($email), 'since' => $since]
        );

        if ($row === null || $row['first_attempt'] === null) {
            return 0;
        }

        $elapsed = time() - (int) strtotime((string) $row['first_attempt'] . ' UTC');

        return max(0, $window - $elapsed);
    }

    /**
     * @param array<string, mixed> $request
     */
    public function recordFailure(string $email, array $request = []): void
    {
        try {
            $this->database->insert('login_attempts', [
                'email_hash' => $this->hash($email),
                'ip_hash' => $this->hash((string) ($request['ip'] ?? '')),
                'successful' => 0,
                'created_at' => gmdate('Y-m-d H:i:s'),
            ]);
        } catch (\Throwable $exception) {
            $this->logger->warning('Could not record a failed login attempt.', ['error' => $exception->getMessage()]);
        }
    }

    public function clear(string $email): void
    {
        try {
            $this->database->delete('login_attempts', 'email_hash = :hash', ['hash' => $this->hash($email)]);
        } catch (\Throwable $exception) {
            $this->logger->warning('Could not clear login attempts.', ['error' => $exception->getMessage()]);
        }
    }

    public function prune(): int
    {
        $days = $this->config->int('privacy.login_attempt_retention_days', 30);
        if ($days <= 0) {
            return 0;
        }

        $cutoff = gmdate('Y-m-d H:i:s', time() - ($days * 86400));

        try {
            return $this->database->delete('login_attempts', 'created_at < :cutoff', ['cutoff' => $cutoff]);
        } catch (\Throwable $exception) {
            $this->logger->warning('Could not prune login attempts.', ['error' => $exception->getMessage()]);

            return 0;
        }
    }

    private function failures(string $email, int $window): int
    {
        $since = gmdate('Y-m-d H:i:s', time() - $window);

        try {
            $row = $this->database->selectOne(
                'SELECT COUNT(*) AS total FROM login_attempts WHERE email_hash = :hash AND successful = 0 AND created_at >= :since',
                ['hash' => $this->hash($email), 'since' => $since]
            );
        } catch (\Throwable $exception) {
            $this->logger->warning('Could not read login attempts.', ['error' => $exception->getMessage()]);

            return 0;
        }

        return (int) ($row['total'] ?? 0);
    }

    private function hash(string $value): string
    {
        return hash('sha256', $value);
    }
}
