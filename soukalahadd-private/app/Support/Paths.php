<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

use RuntimeException;

/**
 * Resolves the on-disk locations used by the application.
 *
 * The private application lives outside the document root. The public folder
 * (public_html on cPanel) is its sibling, so uploads are written there while
 * templates, migrations, seeds and logs stay private.
 */
final class Paths
{
    private string $privateRoot;

    public function __construct(string $privateRoot)
    {
        $this->privateRoot = rtrim($privateRoot, '/');
    }

    public static function detect(): self
    {
        // app/bootstrap.php defines SOUK_PRIVATE_ROOT before this class loads.
        $root = defined('SOUK_PRIVATE_ROOT') ? SOUK_PRIVATE_ROOT : dirname(__DIR__, 2);
        return new self((string) $root);
    }

    public function privateRoot(): string
    {
        return $this->privateRoot;
    }

    public function appDir(): string
    {
        return $this->privateRoot . '/app';
    }

    public function templateDir(): string
    {
        return $this->privateRoot . '/app/Templates';
    }

    public function configFile(): string
    {
        return $this->privateRoot . '/config/config.php';
    }

    public function exampleConfigFile(): string
    {
        return $this->privateRoot . '/config/config.example.php';
    }

    public function migrationsDir(): string
    {
        return $this->privateRoot . '/migrations';
    }

    public function seedsDir(): string
    {
        return $this->privateRoot . '/seeds';
    }

    public function storageDir(): string
    {
        return $this->privateRoot . '/storage';
    }

    public function logDir(): string
    {
        return $this->storageDir() . '/logs';
    }

    public function sessionDir(): string
    {
        return $this->storageDir() . '/sessions';
    }

    public function cacheDir(): string
    {
        return $this->storageDir() . '/cache';
    }

    /**
     * Candidate public roots, most likely first.
     *
     * @return list<string>
     */
    public function publicRootCandidates(): array
    {
        $parent = dirname($this->privateRoot);

        return [
            $parent . '/public_html',
            $parent . '/public',
            $this->privateRoot . '/public',
        ];
    }

    public function publicRoot(): ?string
    {
        foreach ($this->publicRootCandidates() as $candidate) {
            if (is_dir($candidate) && is_file($candidate . '/index.php')) {
                return $candidate;
            }
        }

        return null;
    }

    /**
     * Folder that holds visitor uploads. It must sit inside the public root so
     * that images can be served directly by the web server.
     */
    public function uploadsDir(): string
    {
        foreach ($this->publicRootCandidates() as $candidate) {
            $uploads = $candidate . '/uploads';
            if (is_dir($uploads) && is_writable($uploads)) {
                return $uploads;
            }
        }

        $fallback = $this->storageDir() . '/uploads';
        if (!is_dir($fallback)) {
            @mkdir($fallback, 0775, true);
        }

        return $fallback;
    }

    public function ensureStorage(): void
    {
        foreach ([$this->storageDir(), $this->logDir(), $this->sessionDir(), $this->cacheDir()] as $dir) {
            if (!is_dir($dir) && !@mkdir($dir, 0775, true) && !is_dir($dir)) {
                throw new RuntimeException('Could not create the private storage folder: ' . $dir);
            }
        }
    }
}
