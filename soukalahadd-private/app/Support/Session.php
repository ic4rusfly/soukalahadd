<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

/**
 * Lazily started PHP session for the admin area.
 *
 * Public visitor pages never start a session: the guide keeps visitor choices
 * in the browser and only stores a small consent cookie.
 */
final class Session
{
    private bool $started = false;
    private string $name;

    public function __construct(
        private Config $config,
        private Paths $paths,
        private Logger $logger
    ) {
        $this->name = $config->string('security.session_name', 'soukadmin');
    }

    public function name(): string
    {
        return $this->name;
    }

    public function start(): void
    {
        if ($this->started || session_status() === PHP_SESSION_ACTIVE) {
            $this->started = true;

            return;
        }

        $this->paths->ensureStorage();
        $savePath = $this->paths->sessionDir();
        if (is_dir($savePath) && is_writable($savePath)) {
            session_save_path($savePath);
        }

        session_name($this->name);
        session_set_cookie_params([
            'lifetime' => 0,
            'path' => '/',
            'domain' => '',
            'secure' => $this->config->bool('security.https_only', true),
            'httponly' => true,
            'samesite' => 'Strict',
        ]);

        ini_set('session.use_strict_mode', '1');
        ini_set('session.use_only_cookies', '1');
        ini_set('session.cookie_httponly', '1');

        if (!session_start()) {
            $this->logger->error('Could not start the admin session.');
            throw new \RuntimeException('Could not start a session. Check the private storage/sessions folder permissions.');
        }

        $this->started = true;
        $this->enforceIdleTimeout();
    }

    public function active(): bool
    {
        return $this->started && session_status() === PHP_SESSION_ACTIVE;
    }

    public function get(string $key, mixed $default = null): mixed
    {
        $this->start();

        return $_SESSION[$key] ?? $default;
    }

    public function put(string $key, mixed $value): void
    {
        $this->start();
        $_SESSION[$key] = $value;
    }

    public function has(string $key): bool
    {
        $this->start();

        return array_key_exists($key, $_SESSION);
    }

    public function forget(string $key): void
    {
        $this->start();
        unset($_SESSION[$key]);
    }

    public function regenerate(): void
    {
        $this->start();
        if (!$this->config->bool('security.regenerate_session_on_login', true)) {
            return;
        }
        session_regenerate_id(true);
    }

    public function destroy(): void
    {
        if (session_status() !== PHP_SESSION_ACTIVE) {
            return;
        }

        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', [
                'expires' => time() - 42000,
                'path' => $params['path'],
                'domain' => $params['domain'],
                'secure' => $params['secure'],
                'httponly' => $params['httponly'],
                'samesite' => $params['samesite'] ?? 'Strict',
            ]);
        }
        session_destroy();
        $this->started = false;
    }

    private function enforceIdleTimeout(): void
    {
        $timeout = $this->config->int('security.session_idle_timeout', 1800);
        $last = $_SESSION['last_activity'] ?? null;

        if (is_int($last) && $timeout > 0 && (time() - $last) > $timeout) {
            $this->destroy();
            $this->start();
            $_SESSION['expired'] = true;

            return;
        }

        $_SESSION['last_activity'] = time();
    }
}
