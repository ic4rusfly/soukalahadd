<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

use PDO;
use PDOException;
use RuntimeException;

/**
 * Thin PDO wrapper that keeps a single connection for the request.
 */
final class Database
{
    private ?PDO $pdo = null;
    private string $driver;

    public function __construct(
        private Config $config,
        private ?Logger $logger = null
    ) {
        $this->driver = $config->string('database.driver', 'mysql');
    }

    public function driver(): string
    {
        return $this->driver;
    }

    public function isMySQL(): bool
    {
        return $this->driver === 'mysql';
    }

    public function pdo(): PDO
    {
        if ($this->pdo instanceof PDO) {
            return $this->pdo;
        }

        $options = [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
            PDO::ATTR_STRINGIFY_FETCHES => false,
        ];

        if ($this->isMySQL()) {
            $host = $this->config->string('database.host', 'localhost');
            $port = $this->config->int('database.port', 3306);
            $name = $this->config->string('database.name');
            $charset = $this->config->string('database.charset', 'utf8mb4');
            $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=%s', $host, $port, $name, $charset);
            $user = $this->config->string('database.user');
            $password = $this->config->string('database.password');
        } else {
            $path = $this->config->string('database.sqlite_path');
            if ($path === '') {
                $path = Paths::detect()->storageDir() . '/souk.sqlite';
            }
            $directory = dirname($path);
            if (!is_dir($directory)) {
                @mkdir($directory, 0775, true);
            }
            $dsn = 'sqlite:' . $path;
            $user = null;
            $password = null;
        }

        try {
            $this->pdo = new PDO($dsn, $user, $password, $options);
        } catch (PDOException $exception) {
            $this->logger?->error('Database connection failed', ['error' => $exception->getMessage()]);
            throw new RuntimeException(
                'Could not connect to the database. Check the database settings in config/config.php '
                . 'and make sure the MySQL database and user exist in cPanel.',
                0,
                $exception
            );
        }

        if ($this->isMySQL()) {
            $this->pdo->exec("SET time_zone = '+00:00'");
        }

        return $this->pdo;
    }

    /**
     * @param array<string|int, mixed> $params
     * @return list<array<string, mixed>>
     */
    public function select(string $sql, array $params = []): array
    {
        $statement = $this->pdo()->prepare($sql);
        $statement->execute($params);

        return $statement->fetchAll();
    }

    /**
     * @param array<string|int, mixed> $params
     * @return array<string, mixed>|null
     */
    public function selectOne(string $sql, array $params = []): ?array
    {
        $rows = $this->select($sql, $params);

        return $rows[0] ?? null;
    }

    /**
     * @param array<string|int, mixed> $params
     */
    public function execute(string $sql, array $params = []): int
    {
        $statement = $this->pdo()->prepare($sql);
        $statement->execute($params);

        return $statement->rowCount();
    }

    public function insert(string $table, array $data): int
    {
        $columns = array_keys($data);
        $placeholders = array_map(static fn (string $column): string => ':' . $column, $columns);

        $sql = sprintf(
            'INSERT INTO %s (%s) VALUES (%s)',
            $this->quoteIdentifier($table),
            implode(', ', array_map([$this, 'quoteIdentifier'], $columns)),
            implode(', ', $placeholders)
        );

        $this->execute($sql, $data);

        return (int) $this->pdo()->lastInsertId();
    }

    /**
     * @param array<string, mixed> $data
     */
    public function update(string $table, array $data, string $where, array $params = []): int
    {
        $assignments = [];
        foreach (array_keys($data) as $column) {
            $assignments[] = $this->quoteIdentifier($column) . ' = :' . $column;
        }

        $sql = sprintf(
            'UPDATE %s SET %s WHERE %s',
            $this->quoteIdentifier($table),
            implode(', ', $assignments),
            $where
        );

        return $this->execute($sql, array_merge($data, $params));
    }

    public function delete(string $table, string $where, array $params = []): int
    {
        return $this->execute(
            sprintf('DELETE FROM %s WHERE %s', $this->quoteIdentifier($table), $where),
            $params
        );
    }

    public function quoteIdentifier(string $name): string
    {
        return $this->isMySQL() ? '`' . str_replace('`', '``', $name) . '`' : '"' . str_replace('"', '""', $name) . '"';
    }

    public function tableExists(string $table): bool
    {
        if ($this->isMySQL()) {
            $row = $this->selectOne(
                'SELECT COUNT(*) AS total FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = :table',
                ['table' => $table]
            );

            return (int) ($row['total'] ?? 0) > 0;
        }

        $row = $this->selectOne("SELECT name FROM sqlite_master WHERE type = 'table' AND name = :table", ['table' => $table]);

        return $row !== null;
    }

    public function beginTransaction(): void
    {
        $pdo = $this->pdo();
        if (!$pdo->inTransaction()) {
            $pdo->beginTransaction();
        }
    }

    public function commit(): void
    {
        $pdo = $this->pdo();
        if ($pdo->inTransaction()) {
            $pdo->commit();
        }
    }

    public function rollBack(): void
    {
        $pdo = $this->pdo();
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
    }
}
