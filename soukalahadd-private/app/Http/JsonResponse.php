<?php

declare(strict_types=1);

namespace SoukAlAhad\Http;

/**
 * JSON response helper.
 */
final class JsonResponse
{
    /** @param array<string, mixed> $data */
    public static function from(array $data, int $status = 200): Response
    {
        $json = json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);

        return Response::create($json === false ? '{}' : $json, $status, [
            'Content-Type' => 'application/json; charset=utf-8',
            'Cache-Control' => 'no-store, max-age=0',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    /** @param array<string, mixed> $data */
    public static function error(string $message, int $status = 400, array $extra = []): Response
    {
        return self::from(array_merge(['error' => $message], $extra), $status);
    }
}
