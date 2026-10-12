<?php

declare(strict_types=1);

namespace SoukAlAhad\Services;

use SoukAlAhad\Repositories\AuditRepository;
use SoukAlAhad\Repositories\ConsentRepository;
use SoukAlAhad\Services\ConsentService;
use SoukAlAhad\Support\RateLimiter;

/**
 * Retention cleanup for the private storage tables.
 *
 * Run from the command line (`php bin/console.php cleanup`) or from the admin
 * audit screen. Nothing personal is stored, so this is housekeeping rather than
 * a data-subject request handler.
 */
final class RetentionService
{
    public function __construct(
        private AuditRepository $audit,
        private ConsentService $consent,
        private RateLimiter $limiter
    ) {
    }

    /** @return array{audit_log: int, consents: int, login_attempts: int} */
    public function run(): array
    {
        return [
            'audit_log' => $this->audit->prune(gmdate('Y-m-d H:i:s', time() - (365 * 86400))),
            'consents' => $this->consent->pruneExpired(),
            'login_attempts' => $this->limiter->prune(),
        ];
    }
}
