<?php

declare(strict_types=1);

namespace SoukAlAhad\Http;

/**
 * Read-only view of the incoming request.
 */
final class Request
{
    /** @var array<string, mixed> */
    private array $query;

    /** @var array<string, mixed> */
    private array $body;

    private string $method;
    private string $path;
    private string $rawPath;

    /** @param array<string, mixed> $server */
    public function __construct(array $server)
    {
        $this->method = strtoupper((string) ($server['REQUEST_METHOD'] ?? 'GET'));
        $uri = (string) ($server['REQUEST_URI'] ?? '/');
        $this->rawPath = (string) (parse_url($uri, PHP_URL_PATH) ?: '/');
        $this->path = self::normalizePath($this->rawPath);
        $this->query = $_GET;
        $this->body = $this->readBody($server);
    }

    /**
     * Reads form data or a JSON payload into a single input bag.
     *
     * @param array<string, mixed> $server
     * @return array<string, mixed>
     */
    private function readBody(array $server): array
    {
        $type = strtolower((string) ($server['CONTENT_TYPE'] ?? $server['HTTP_CONTENT_TYPE'] ?? ''));

        if (str_contains($type, 'application/json')) {
            $raw = (string) file_get_contents('php://input');
            $decoded = $raw === '' ? null : json_decode($raw, true);

            return is_array($decoded) ? $decoded : [];
        }

        return $_POST;
    }

    public static function fromGlobals(): self
    {
        return new self($_SERVER);
    }

    public static function normalizePath(string $path): string
    {
        $path = rawurldecode($path);
        if ($path === '' || $path[0] !== '/') {
            $path = '/' . $path;
        }

        // Collapse duplicate slashes so //visit and /visit behave the same.
        $path = preg_replace('#/{2,}#', '/', $path) ?? $path;
        $path = rtrim($path, '/');

        return $path === '' ? '/' : $path;
    }

    public function method(): string
    {
        return $this->method;
    }

    public function path(): string
    {
        return $this->path;
    }

    public function rawPath(): string
    {
        return $this->rawPath;
    }

    public function isPost(): bool
    {
        return $this->method === 'POST';
    }

    public function isGet(): bool
    {
        return $this->method === 'GET';
    }

    /** @return array<string, mixed> */
    public function query(): array
    {
        return $this->query;
    }

    /** @return array<string, mixed> */
    public function body(): array
    {
        return $this->body;
    }

    public function input(string $key, mixed $default = null): mixed
    {
        return $this->body[$key] ?? $this->query[$key] ?? $default;
    }

    public function string(string $key, string $default = ''): string
    {
        $value = $this->input($key, $default);

        return is_scalar($value) ? trim((string) $value) : $default;
    }

    public function header(string $name): string
    {
        $key = 'HTTP_' . strtoupper(str_replace('-', '_', $name));
        $value = $_SERVER[$key] ?? '';

        return is_scalar($value) ? trim((string) $value) : '';
    }

    public function cookie(string $name): ?string
    {
        $value = $_COOKIE[$name] ?? null;

        return is_scalar($value) ? (string) $value : null;
    }

    public function ip(): string
    {
        $candidate = $_SERVER['REMOTE_ADDR'] ?? '';
        if (is_string($candidate) && filter_var($candidate, FILTER_VALIDATE_IP)) {
            return $candidate;
        }

        return '0.0.0.0';
    }

    public function userAgent(): string
    {
        $agent = $_SERVER['HTTP_USER_AGENT'] ?? '';

        return is_string($agent) ? substr($agent, 0, 400) : '';
    }

    public function isSecure(): bool
    {
        $https = $_SERVER['HTTPS'] ?? '';

        return is_string($https) && $https !== '' && strtolower($https) !== 'off';
    }

    public function server(string $key, string $default = ''): string
    {
        $value = $_SERVER[$key] ?? $default;

        return is_scalar($value) ? (string) $value : $default;
    }
}
