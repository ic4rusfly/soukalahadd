<?php

declare(strict_types=1);

namespace SoukAlAhad\Repositories;

use SoukAlAhad\Support\Database;

/**
 * Admin accounts.
 */
final class UserRepository
{
    public function __construct(private Database $database)
    {
    }

    /** @return array<string, mixed>|null */
    public function find(int $id): ?array
    {
        return $this->database->selectOne('SELECT * FROM users WHERE id = :id', ['id' => $id]);
    }

    /** @return array<string, mixed>|null */
    public function findActive(int $id): ?array
    {
        $user = $this->find($id);

        return $user !== null && (int) $user['is_active'] === 1 ? $user : null;
    }

    /** @return array<string, mixed>|null */
    public function findByEmail(string $email): ?array
    {
        return $this->database->selectOne('SELECT * FROM users WHERE email = :email', ['email' => strtolower(trim($email))]);
    }

    public function verifyPassword(array $user, string $password): bool
    {
        return password_verify($password, (string) $user['password_hash']);
    }

    public function touchLogin(int $id): void
    {
        $this->database->update('users', ['last_login_at' => gmdate('Y-m-d H:i:s')], 'id = :id', ['id' => $id]);
    }

    /** @return list<array<string, mixed>> */
    public function all(): array
    {
        return $this->database->select('SELECT * FROM users ORDER BY display_name');
    }

    public function create(string $email, string $passwordHash, string $displayName, string $role = 'admin'): int
    {
        return $this->database->insert('users', [
            'email' => strtolower(trim($email)),
            'password_hash' => $passwordHash,
            'display_name' => $displayName,
            'role' => $role,
            'is_active' => 1,
            'last_login_at' => null,
            'created_at' => gmdate('Y-m-d H:i:s'),
            'updated_at' => gmdate('Y-m-d H:i:s'),
        ]);
    }

    public function count(): int
    {
        $row = $this->database->selectOne('SELECT COUNT(*) AS total FROM users');

        return (int) ($row['total'] ?? 0);
    }
}
