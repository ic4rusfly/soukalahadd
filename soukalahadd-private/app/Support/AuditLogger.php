<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

/**
 * Audit log for admin activity.
 *
 * The log keeps a hashed IP address and a truncated user agent only, so it can
 * be used for security review without turning into a visitor profile.
 */
final class AuditLogger
{
    public function __construct(
        private Database $database,
        private Logger $logger
    ) {
    }

    /**
     * @param array<string, mixed> $request
     */
    public function record(string $action, string $entityType, ?int $entityId, string $summary, array $request = []): void
    {
        try {
            $this->database->insert('audit_log', [
                'user_id' => $request['user_id'] ?? null,
                'action' => $action,
                'entity_type' => $entityType,
                'entity_id' => $entityId,
                'summary' => mb_substr($summary, 0, 500),
                'ip_hash' => hash('sha256', (string) ($request['ip'] ?? '')),
                'user_agent' => mb_substr((string) ($request['user_agent'] ?? ''), 0, 255),
                'created_at' => gmdate('Y-m-d H:i:s'),
            ]);
        } catch (\Throwable $exception) {
            $this->logger->error('Could not write the audit log.', [
                'action' => $action,
                'error' => $exception->getMessage(),
            ]);
        }
    }

    public function prune(): int
    {
        $days = 365;
        $cutoff = gmdate('Y-m-d H:i:s', time() - ($days * 86400));

        try {
            return $this->database->delete('audit_log', 'created_at < :cutoff', ['cutoff' => $cutoff]);
        } catch (\Throwable $exception) {
            $this->logger->warning('Could not prune the audit log.', ['error' => $exception->getMessage()]);

            return 0;
        }
    }
}
