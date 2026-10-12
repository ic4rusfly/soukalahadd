<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

/**
 * Fluent column definitions used by the migrations.
 *
 * Indexes are emitted as separate CREATE INDEX statements so the same
 * definition works on MySQL (production) and SQLite (local testing).
 */
final class Table
{
    /** @var list<array{name: string, definition: string, inline: string}> */
    private array $columns = [];

    /** @var list<string> */
    private array $constraints = [];

    /** @var list<string> */
    private array $indexes = [];

    public function __construct(private string $table, private string $driver = 'mysql')
    {
    }

    public function increments(string $name): void
    {
        if ($this->driver === 'mysql') {
            $this->columns[] = ['name' => $name, 'definition' => '`' . $name . '` INT NOT NULL AUTO_INCREMENT', 'inline' => ''];
            $this->constraints[] = 'PRIMARY KEY (`' . $name . '`)';

            return;
        }

        $this->columns[] = ['name' => $name, 'definition' => '"' . $name . '" INTEGER', 'inline' => ' PRIMARY KEY AUTOINCREMENT'];
    }

    public function string(string $name, int $length = 255): void
    {
        $this->add($name, $this->driver === 'mysql' ? 'VARCHAR(' . $length . ')' : 'TEXT');
    }

    public function text(string $name): void
    {
        $this->add($name, 'TEXT');
    }

    public function longText(string $name): void
    {
        $this->add($name, $this->driver === 'mysql' ? 'LONGTEXT' : 'TEXT');
    }

    public function integer(string $name): void
    {
        $this->add($name, $this->driver === 'mysql' ? 'INT' : 'INTEGER');
    }

    public function boolean(string $name): void
    {
        $this->add($name, $this->driver === 'mysql' ? 'TINYINT(1)' : 'INTEGER');
    }

    public function dateTime(string $name): void
    {
        $this->add($name, $this->driver === 'mysql' ? 'DATETIME' : 'TEXT');
    }

    public function date(string $name): void
    {
        $this->add($name, $this->driver === 'mysql' ? 'DATE' : 'TEXT');
    }

    /** @param list<string> $values */
    public function enum(string $name, array $values): void
    {
        if ($this->driver === 'mysql') {
            $list = implode(', ', array_map(static fn (string $value): string => "'" . str_replace("'", "''", $value) . "'", $values));
            $this->add($name, 'ENUM(' . $list . ')');

            return;
        }

        $this->add($name, 'TEXT');
        $list = implode(', ', array_map(static fn (string $value): string => "'" . str_replace("'", "''", $value) . "'", $values));
        $this->constraints[] = 'CHECK ("' . $name . '" IN (' . $list . '))';
    }

    public function timestamps(): void
    {
        $this->dateTime('created_at');
        $this->dateTime('updated_at');
    }

    public function unique(string ...$columns): void
    {
        $list = implode(', ', array_map(fn (string $name): string => $this->quote($name), $columns));

        if ($this->driver === 'mysql') {
            $this->constraints[] = 'UNIQUE KEY `' . $this->table . '_' . implode('_', $columns) . '_unique` (' . $list . ')';

            return;
        }

        $this->constraints[] = 'UNIQUE (' . $list . ')';
    }

    public function index(string ...$columns): void
    {
        $list = implode(', ', array_map(fn (string $name): string => $this->quote($name), $columns));
        $name = $this->table . '_' . implode('_', $columns) . '_index';

        // SQLite understands IF NOT EXISTS; MySQL does not, so the runner there
        // treats "duplicate key name" (1061) as an already-created index.
        $guard = $this->driver === 'mysql' ? '' : 'IF NOT EXISTS ';

        $this->indexes[] = 'CREATE INDEX ' . $guard . '`' . $name . '` ON ' . $this->quote($this->table) . ' (' . $list . ');';
    }

    public function foreign(string $column, string $references, string $onTable, string $onDelete = 'CASCADE'): void
    {
        if ($this->driver === 'mysql') {
            $this->constraints[] = sprintf(
                'CONSTRAINT `%s_%s_foreign` FOREIGN KEY (`%s`) REFERENCES `%s` (`%s`) ON DELETE %s',
                $this->table,
                $column,
                $column,
                $onTable,
                $references,
                $onDelete
            );

            return;
        }

        foreach ($this->columns as $index => $definition) {
            if ($definition['name'] === $column) {
                $this->columns[$index]['inline'] .= sprintf(' REFERENCES "%s" ("%s") ON DELETE %s', $onTable, $references, $onDelete);

                return;
            }
        }
    }

    /** @return list<string> */
    public function columns(): array
    {
        $lines = [];
        foreach ($this->columns as $column) {
            $lines[] = $column['definition'] . ($column['inline'] === '' ? '' : ' ' . $column['inline']);
        }

        return $lines;
    }

    /** @return list<string> */
    public function tableConstraints(): array
    {
        return $this->constraints;
    }

    /** @return list<string> */
    public function indexStatements(): array
    {
        return $this->indexes;
    }

    private function add(string $name, string $type): void
    {
        $quoted = $this->driver === 'mysql' ? '`' . $name . '`' : '"' . $name . '"';
        $this->columns[] = [
            'name' => $name,
            'definition' => $quoted . ' ' . $type,
            'inline' => '',
        ];
    }

    private function quote(string $name): string
    {
        return $this->driver === 'mysql' ? '`' . $name . '`' : '"' . $name . '"';
    }
}
