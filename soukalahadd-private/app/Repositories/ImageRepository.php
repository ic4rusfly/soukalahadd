<?php

declare(strict_types=1);

namespace SoukAlAhad\Repositories;

use SoukAlAhad\Support\Database;

/**
 * Uploaded images and their licence credits.
 */
final class ImageRepository
{
    public function __construct(private Database $database)
    {
    }

    /** @return array<string, mixed>|null */
    public function find(int $id): ?array
    {
        return $this->database->selectOne('SELECT * FROM images WHERE id = :id', ['id' => $id]);
    }

    /** @return array<string, mixed>|null */
    public function findByFilename(string $filename): ?array
    {
        return $this->database->selectOne('SELECT * FROM images WHERE filename = :filename', ['filename' => $filename]);
    }

    /** @return list<array<string, mixed>> */
    public function all(): array
    {
        return $this->database->select('SELECT * FROM images ORDER BY created_at DESC, id DESC');
    }

    /** @param array<string, mixed> $data */
    public function create(array $data): int
    {
        $now = gmdate('Y-m-d H:i:s');
        $data += ['created_at' => $now];

        return $this->database->insert('images', $data);
    }

    /** @param array<string, mixed> $data */
    public function update(int $id, array $data): int
    {
        return $this->database->update('images', $data, 'id = :id', ['id' => $id]);
    }

    public function delete(int $id): int
    {
        return $this->database->delete('images', 'id = :id', ['id' => $id]);
    }
}
