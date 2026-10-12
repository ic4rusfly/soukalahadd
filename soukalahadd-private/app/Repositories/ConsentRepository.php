<?php

declare(strict_types=1);

namespace SoukAlAhad\Repositories;

use SoukAlAhad\Support\Database;

/**
 * Consent records kept for the retention cleanup job.
 *
 * Only hashed technical values are stored: the table records that a choice was
 * made and when it expires, never a visitor profile.
 */
final class ConsentRepository
{
    public function __construct(private Database $database)
    {
    }

    /** @param array<string, mixed> $data */
    public function create(array $data): int
    {
        $now = gmdate('Y-m-d H:i:s');
        $data += ['created_at' => $now];

        return $this->database->insert('consents', $data);
    }

    public function prune(string $cutoff): int
    {
        return $this->database->delete('consents', 'created_at < :cutoff', ['cutoff' => $cutoff]);
    }

    public function count(): int
    {
        $row = $this->database->selectOne('SELECT COUNT(*) AS total FROM consents');

        return (int) ($row['total'] ?? 0);
    }
}
