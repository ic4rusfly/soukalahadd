<?php

declare(strict_types=1);

namespace SoukAlAhad\Support;

use SoukAlAhad\Http\HttpException;

/**
 * Validates and stores visitor-facing images in the public uploads folder.
 *
 * The folder is inside the document root so the web server can serve images
 * directly; an .htaccess file there blocks any attempt to execute PHP.
 */
final class Uploader
{
    public function __construct(
        private Config $config,
        private Paths $paths
    ) {
    }

    public function directory(): string
    {
        $configured = trim($this->config->string('uploads.directory'));
        if ($configured !== '') {
            return rtrim($configured, '/');
        }

        return $this->paths->uploadsDir();
    }

    public function urlPrefix(): string
    {
        return '/' . trim($this->config->string('uploads.url_prefix', '/uploads/'), '/') . '/';
    }

    /** @return list<string> */
    public function allowedMime(): array
    {
        return $this->config->list('uploads.allowed_mime', ['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
    }

    public function maxBytes(): int
    {
        return $this->config->int('uploads.max_bytes', 5242880);
    }

    public function isAvailable(): bool
    {
        $directory = $this->directory();

        return is_dir($directory) && is_writable($directory);
    }

    /**
     * @param array<string, mixed> $file One entry of $_FILES.
     * @return array{filename: string, original_name: string, mime_type: string, byte_size: int, width: int, height: int, url: string}
     */
    public function store(array $file): array
    {
        $error = (int) ($file['error'] ?? UPLOAD_ERR_NO_FILE);
        if ($error === UPLOAD_ERR_NO_FILE) {
            throw HttpException::badRequest('Choose an image to upload.');
        }
        if ($error !== UPLOAD_ERR_OK) {
            throw HttpException::badRequest('The upload did not complete. Please try again.');
        }

        $tmpPath = (string) ($file['tmp_name'] ?? '');
        if ($tmpPath === '' || !is_file($tmpPath)) {
            throw HttpException::badRequest('The uploaded file could not be read.');
        }

        $size = (int) filesize($tmpPath);
        if ($size <= 0) {
            throw HttpException::badRequest('That file is empty.');
        }
        if ($size > $this->maxBytes()) {
            throw HttpException::badRequest(sprintf(
                'That image is larger than the %s limit.',
                $this->formatBytes($this->maxBytes())
            ));
        }

        $mime = $this->detectMime($tmpPath);
        if (!in_array($mime, $this->allowedMime(), true)) {
            throw HttpException::badRequest('Only JPEG, PNG, WebP, GIF or SVG images can be uploaded.');
        }

        if (!$this->isAvailable()) {
            throw HttpException::serviceUnavailable('The uploads folder is not writable. Check the public uploads folder permissions.');
        }

        $dimensions = $this->dimensions($tmpPath, $mime);
        $filename = $this->uniqueFilename($mime);
        $destination = rtrim($this->directory(), '/') . '/' . $filename;

        if (!move_uploaded_file($tmpPath, $destination)) {
            throw HttpException::serviceUnavailable('The image could not be saved.');
        }
        @chmod($destination, 0644);

        return [
            'filename' => $filename,
            'original_name' => (string) ($file['name'] ?? 'image'),
            'mime_type' => $mime,
            'byte_size' => $size,
            'width' => $dimensions[0],
            'height' => $dimensions[1],
            'url' => $this->urlPrefix() . $filename,
        ];
    }

    public function delete(string $filename): bool
    {
        if ($filename === '' || str_contains($filename, '/') || str_contains($filename, '..')) {
            return false;
        }

        $path = rtrim($this->directory(), '/') . '/' . $filename;

        return is_file($path) ? unlink($path) : false;
    }

    /** @return array{0: int, 1: int} */
    private function dimensions(string $path, string $mime): array
    {
        if ($mime === 'image/svg+xml') {
            return [0, 0];
        }

        $size = @getimagesize($path);
        if (!is_array($size)) {
            return [0, 0];
        }

        return [(int) $size[0], (int) $size[1]];
    }

    private function detectMime(string $path): string
    {
        if (function_exists('finfo_open')) {
            $finfo = finfo_open(FILEINFO_MIME_TYPE);
            if ($finfo !== false) {
                $mime = finfo_file($finfo, $path);
                finfo_close($finfo);
                if (is_string($mime) && $mime !== '') {
                    return $mime;
                }
            }
        }

        $info = @getimagesize($path);

        return is_array($info) && isset($info['mime']) ? (string) $info['mime'] : 'application/octet-stream';
    }

    private function uniqueFilename(string $mime): string
    {
        $extension = match ($mime) {
            'image/png' => 'png',
            'image/webp' => 'webp',
            'image/gif' => 'gif',
            'image/svg+xml' => 'svg',
            default => 'jpg',
        };

        return sprintf('souk-%s-%s.%s', gmdate('Ymd'), bin2hex(random_bytes(6)), $extension);
    }

    private function formatBytes(int $bytes): string
    {
        if ($bytes >= 1048576) {
            return round($bytes / 1048576, 1) . ' MB';
        }

        return (int) ceil($bytes / 1024) . ' KB';
    }
}
