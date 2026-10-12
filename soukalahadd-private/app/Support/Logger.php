<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

/**
 * Very small file logger for the private application folder.
 */
final class Logger
{
    public function __construct(private Paths $paths)
    {
    }

    public function error(string $message, array $context = []): void
    {
        $this->write('ERROR', $message, $context);
    }

    public function warning(string $message, array $context = []): void
    {
        $this->write('WARNING', $message, $context);
    }

    public function info(string $message, array $context = []): void
    {
        $this->write('INFO', $message, $context);
    }

    private function write(string $level, string $message, array $context): void
    {
        $line = sprintf(
            "[%s] %s: %s%s\n",
            gmdate('Y-m-d H:i:s'),
            $level,
            $message,
            $context === [] ? '' : ' ' . $this->encode($context)
        );

        $file = $this->paths->logDir() . '/app-' . gmdate('Y-m') . '.log';
        if (!is_dir(dirname($file))) {
            return;
        }

        @file_put_contents($file, $line, FILE_APPEND | LOCK_EX);
    }

    private function encode(array $context): string
    {
        $json = json_encode($context, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PARTIAL_OUTPUT_ON_ERROR);

        return is_string($json) ? $json : 'unencodable context';
    }
}
