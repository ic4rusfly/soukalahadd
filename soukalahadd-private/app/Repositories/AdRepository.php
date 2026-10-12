<?php

declare(strict_types=1);

namespace SoukAlAhad\Repositories;

use SoukAlAhad\Support\Database;

/**
 * Ad placements.
 *
 * Placements ship inactive. They are switched on only when a publisher record
 * and a real ad network exist, so the guide never shows empty ad slots.
 */
final class AdRepository
{
    public function __construct(private Database $database)
    {
    }

    /** @return list<array<string, mixed>> */
    public function all(): array
    {
        return $this->database->select('SELECT * FROM ad_placements ORDER BY slot');
    }

    /** @return list<array<string, mixed>> */
    public function active(): array
    {
        return $this->database->select("SELECT * FROM ad_placements WHERE is_active = 1 ORDER BY slot");
    }

    /** @return array<string, mixed>|null */
    public function find(int $id): ?array
    {
        return $this->database->selectOne('SELECT * FROM ad_placements WHERE id = :id', ['id' => $id]);
    }

    /** @param array<string, mixed> $data */
    public function create(array $data): int
    {
        $now = gmdate('Y-m-d H:i:s');
        $data += ['is_active' => 0, 'created_at' => $now, 'updated_at' => $now];

        return $this->database->insert('ad_placements', $data);
    }

    /** @param array<string, mixed> $data */
    public function update(int $id, array $data): int
    {
        $data['updated_at'] = gmdate('Y-m-d H:i:s');

        return $this->database->update('ad_placements', $data, 'id = :id', ['id' => $id]);
    }

    public function delete(int $id): int
    {
        return $this->database->delete('ad_placements', 'id = :id', ['id' => $id]);
    }

    public function countActive(): int
    {
        $row = $this->database->selectOne('SELECT COUNT(*) AS total FROM ad_placements WHERE is_active = 1');

        return (int) ($row['total'] ?? 0);
    }
}
