<?php

declare(strict_types=1);

/**
 * PSR-4 style autoloader for the Souk Al Ahad application.
 *
 * SoukAlAhad\ => <private root>/app/
 */
final class Autoloader
{
    private static ?self $instance = null;
    private string $baseDir;

    private function __construct(string $baseDir)
    {
        $this->baseDir = rtrim($baseDir, '/');
    }

    public static function register(string $baseDir): void
    {
        if (self::$instance === null) {
            self::$instance = new self($baseDir);
            spl_autoload_register([self::$instance, 'load']);
        }
    }

    public function load(string $class): void
    {
        $prefix = 'SoukAlAhad\\';
        if (strncmp($class, $prefix, strlen($prefix)) !== 0) {
            return;
        }

        $relative = substr($class, strlen($prefix));
        $path = $this->baseDir . '/' . str_replace('\\', '/', $relative) . '.php';

        if (is_file($path)) {
            require $path;
        }
    }
}
