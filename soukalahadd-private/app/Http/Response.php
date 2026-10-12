<?php

declare(strict_types=1);

namespace SoukAlAhad\Http;

/**
 * Collects the response and sends it once the application has finished.
 */
final class Response
{
    private int $status = 200;

    /** @var array<string, string> */
    private array $headers = [];

    private string $body = '';

    /** @param array<string, string> $headers */
    public static function create(string $body = '', int $status = 200, array $headers = []): self
    {
        $response = new self();
        $response->body = $body;
        $response->status = $status;
        $response->headers = $headers;

        return $response;
    }

    public function status(int $status): self
    {
        $this->status = $status;

        return $this;
    }

    public function header(string $name, string $value): self
    {
        $this->headers[$name] = $value;

        return $this;
    }

    /** @param array<string, string> $headers */
    public function withHeaders(array $headers): self
    {
        foreach ($headers as $name => $value) {
            $this->header($name, $value);
        }

        return $this;
    }

    public function write(string $body): self
    {
        $this->body .= $body;

        return $this;
    }

    public function body(): string
    {
        return $this->body;
    }

    public function send(): void
    {
        if (!headers_sent()) {
            http_response_code($this->status);
            foreach ($this->headers as $name => $value) {
                header($name . ': ' . $value, true);
            }
        }

        echo $this->body;
    }
}
