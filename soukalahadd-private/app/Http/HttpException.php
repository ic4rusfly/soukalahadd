<?php

declare(strict_types=1);

namespace SoukAlAhad\Http;

use RuntimeException;

/**
 * Any exception that maps onto an HTTP response.
 */
class HttpException extends RuntimeException
{
    /** @param array<string, string> $headers */
    public function __construct(
        private int $statusCode,
        string $message = '',
        private array $headers = [],
        ?\Throwable $previous = null
    ) {
        parent::__construct($message, $statusCode, $previous);
    }

    public function statusCode(): int
    {
        return $this->statusCode;
    }

    /** @return array<string, string> */
    public function headers(): array
    {
        return $this->headers;
    }

    public static function notFound(string $message = 'The page you were looking for could not be found.'): self
    {
        return new self(404, $message);
    }

    public static function forbidden(string $message = 'You do not have permission to do that.'): self
    {
        return new self(403, $message);
    }

    public static function unauthorized(string $message = 'Please sign in to continue.'): self
    {
        return new self(401, $message);
    }

    public static function tooManyRequests(string $message = 'Too many attempts. Please wait and try again.'): self
    {
        return new self(429, $message);
    }

    public static function badRequest(string $message = 'That request could not be understood.'): self
    {
        return new self(400, $message);
    }

    public static function methodNotAllowed(array $allow, string $message = 'That method is not allowed for this address.'): self
    {
        return new self(405, $message, ['Allow' => implode(', ', $allow)]);
    }

    public static function serviceUnavailable(string $message = 'The site is temporarily unavailable.'): self
    {
        return new self(503, $message);
    }
}
