<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

/**
 * Renders PHP templates from the private application folder.
 */
final class View
{
    /** @var array<string, mixed> */
    private array $shared = [];

    public function __construct(private Paths $paths)
    {
    }

    /** @param array<string, mixed> $data */
    public function share(string $key, mixed $value): void
    {
        $this->shared[$key] = $value;
    }

    /**
     * @param array<string, mixed> $data
     */
    public function render(string $template, array $data = []): string
    {
        $file = $this->resolve($template);
        $level = ob_get_level();
        ob_start();

        try {
            (static function (string $__file, array $__data): void {
                extract($__data, EXTR_SKIP);
                require $__file;
            })($file, array_merge($this->shared, $data));
        } catch (\Throwable $exception) {
            while (ob_get_level() > $level) {
                ob_end_clean();
            }
            throw $exception;
        }

        return (string) ob_get_clean();
    }

    private function resolve(string $template): string
    {
        $candidates = [
            $this->paths->templateDir() . '/' . ltrim($template, '/'),
            $this->paths->templateDir() . '/' . ltrim($template, '/') . '.php',
        ];

        foreach ($candidates as $candidate) {
            if (is_file($candidate)) {
                return $candidate;
            }
        }

        throw new \RuntimeException('Missing template: ' . $template);
    }
}
