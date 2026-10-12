<?php

declare(strict_types=1);

namespace SoukAlAhad\Repositories;

use SoukAlAhad\Support\Database;

/**
 * Read access to the admin audit log.
 */
final class AuditRepository
{
    public function __construct(private Database $database)
    {
    }

    /** @return list<array<string, mixed>> */
    public function recent(int $limit = 100, int $offset = 0): array
    {
        $limit = max(1, min(500, $limit));

        return $this->database->select(
            'SELECT audit_log.*, users.email AS user_email FROM audit_log '
            . 'LEFT JOIN users ON users.id = audit_log.user_id '
            . 'ORDER BY audit_log.id DESC LIMIT ' . $limit . ' OFFSET ' . max(0, $offset)
        );
    }

    public function count(): int
    {
        $row = $this->database->selectOne('SELECT COUNT(*) AS total FROM audit_log');

        return (int) ($row['total'] ?? 0);
    }

    public function prune(string $cutoff): int
    {
        return $this->database->delete('audit_log', 'created_at < :cutoff', ['cutoff' => $cutoff]);
    }
}
