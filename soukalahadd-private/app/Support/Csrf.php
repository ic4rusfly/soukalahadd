<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

use SoukAlAhad\Http\HttpException;

/**
 * CSRF token handling for every state-changing admin request.
 */
final class Csrf
{
    public const string SESSION_KEY = 'csrf_token';

    public function __construct(private Session $session)
    {
    }

    public function token(): string
    {
        $token = $this->session->get(self::SESSION_KEY);
        if (!is_string($token) || $token === '') {
            $token = bin2hex(random_bytes(32));
            $this->session->put(self::SESSION_KEY, $token);
        }

        return $token;
    }

    public function rotate(): string
    {
        $this->session->forget(self::SESSION_KEY);

        return $this->token();
    }

    public function verify(?string $candidate): bool
    {
        $expected = $this->session->get(self::SESSION_KEY);
        if (!is_string($expected) || $expected === '' || !is_string($candidate) || $candidate === '') {
            return false;
        }

        return hash_equals($expected, $candidate);
    }

    /**
     * @param array<string, mixed> $body
     */
    public function check(array $body): void
    {
        $candidate = $body['_token'] ?? null;
        if (!is_string($candidate)) {
            $candidate = null;
        }

        if (!$this->verify($candidate)) {
            $this->rotate();
            throw HttpException::forbidden('That form submission could not be verified. Please try again.');
        }
    }

    /** Hidden input for templates. */
    public function field(): string
    {
        return '<input type="hidden" name="_token" value="' . Html::escape($this->token()) . '">';
    }
}
