<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

/**
 * Small schema builder that emits portable DDL for MySQL (production) and
 * SQLite (local testing only).
 */
final class Schema
{
    /**
     * @return list<string> CREATE TABLE followed by any CREATE INDEX statements
     */
    public static function create(string $table, callable $define, string $driver = 'mysql'): array
    {
        $blueprint = new Table($table, $driver);
        $define($blueprint);

        $columns = $blueprint->columns();
        if ($columns === []) {
            throw new \LogicException('Table ' . $table . ' has no columns.');
        }

        $lines = array_merge($columns, $blueprint->tableConstraints());

        $sql = 'CREATE TABLE IF NOT EXISTS ' . self::quote($table, $driver) . " (\n  " . implode(",\n  ", $lines) . "\n)";

        if ($driver === 'mysql') {
            $sql .= ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
        }

        return array_merge([$sql . ';'], $blueprint->indexStatements());
    }

    /** @return list<string> */
    public static function dropIfExists(string $table, string $driver = 'mysql'): array
    {
        return ['DROP TABLE IF EXISTS ' . self::quote($table, $driver) . ';'];
    }

    private static function quote(string $name, string $driver): string
    {
        return $driver === 'mysql' ? '`' . $name . '`' : '"' . $name . '"';
    }
}
