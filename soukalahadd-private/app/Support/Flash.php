<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

/**
 * One-request flash messages for the admin area.
 */
final class Flash
{
    public function __construct(private Session $session)
    {
    }

    public function success(string $message): void
    {
        $this->put('success', $message);
    }

    public function error(string $message): void
    {
        $this->put('error', $message);
    }

    public function put(string $key, string $message): void
    {
        $this->session->put('flash_' . $key, $message);
    }

    public function get(string $key): ?string
    {
        $value = $this->session->get('flash_' . $key);
        if (!is_string($value)) {
            return null;
        }
        $this->session->forget('flash_' . $key);

        return $value;
    }

    /** @return array<string, string> */
    public function all(): array
    {
        $messages = [];
        foreach (['success', 'error', 'warning', 'info'] as $key) {
            $value = $this->get($key);
            if ($value !== null) {
                $messages[$key] = $value;
            }
        }

        return $messages;
    }
}
