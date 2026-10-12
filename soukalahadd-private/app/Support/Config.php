<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

use RuntimeException;

/**
 * Loads and reads the private configuration file.
 */
final class Config
{
    /** @var array<string, mixed> */
    private array $values;

    /** @param array<string, mixed> $values */
    public function __construct(array $values)
    {
        $this->values = $values;
    }

    public static function load(string $file): self
    {
        if (!is_file($file)) {
            throw new RuntimeException(
                'Missing configuration file. Copy config/config.example.php to config/config.php '
                . 'inside the private application folder and fill in your database details.'
            );
        }

        $loaded = require $file;
        if (!is_array($loaded)) {
            throw new RuntimeException('The configuration file must return an array.');
        }

        return new self($loaded);
    }

    /**
     * @param array<string, mixed> $defaults
     * @return array<string, mixed>
     */
    public function section(string $key, array $defaults = []): array
    {
        $value = $this->values[$key] ?? [];
        if (!is_array($value)) {
            return $defaults;
        }

        return array_replace($defaults, $value);
    }

    public function get(string $key, mixed $default = null): mixed
    {
        $segments = explode('.', $key);
        $cursor = $this->values;

        foreach ($segments as $segment) {
            if (!is_array($cursor) || !array_key_exists($segment, $cursor)) {
                return $default;
            }
            $cursor = $cursor[$segment];
        }

        return $cursor;
    }

    public function string(string $key, string $default = ''): string
    {
        $value = $this->get($key, $default);

        return is_scalar($value) ? (string) $value : $default;
    }

    public function int(string $key, int $default = 0): int
    {
        $value = $this->get($key, $default);

        return is_numeric($value) ? (int) $value : $default;
    }

    public function bool(string $key, bool $default = false): bool
    {
        $value = $this->get($key, $default);

        return is_bool($value) ? $value : (is_numeric($value) ? ((int) $value === 1) : $default);
    }

    /** @return list<string> */
    public function list(string $key, array $default = []): array
    {
        $value = $this->get($key, $default);

        return is_array($value) ? array_values(array_map('strval', $value)) : $default;
    }
}
