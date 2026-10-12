<?php

declare(strict_types=1);

namespace SoukAlAhad\Services;

use SoukAlAhad\Repositories\ArticleRepository;
use SoukAlAhad\Repositories\ShopRepository;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\SiteContext;

/**
 * Builds the sitemap and robots responses from the live database.
 */
final class SiteMapService
{
    public function __construct(
        private ArticleRepository $articles,
        private ShopRepository $shops,
        private SiteContext $site,
        private Config $config
    ) {
    }

    /** @return list<array{loc: string, lastmod: string}> */
    public function urls(): array
    {
        $base = rtrim($this->site->baseUrl(), '/');

        $paths = ['', 'visit/', 'planner/', 'market/', 'map/', 'wayfinding/', 'field-notes/', 'faq/', 'explore/', 'privacy/', 'terms/'];

        // Articles are listed from the live database so anything published in
        // the admin — including new addresses — is discoverable immediately.
        foreach ($this->articles->publishedSlugs() as $article) {
            $slug = (string) $article['slug'];
            if ($slug === '') {
                continue;
            }

            $paths[] = $slug . '/';
        }

        $paths = array_values(array_unique($paths));

        $urls = [];
        foreach ($paths as $path) {
            $urls[] = [
                'loc' => $base . '/' . $path,
                'lastmod' => $this->lastModified($path),
            ];
        }

        return $urls;
    }

    public function xml(): string
    {
        $lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];

        foreach ($this->urls() as $url) {
            $lines[] = '  <url>';
            $lines[] = '    <loc>' . htmlspecialchars($url['loc'], ENT_XML1 | ENT_QUOTES, 'UTF-8') . '</loc>';
            if ($url['lastmod'] !== '') {
                $lines[] = '    <lastmod>' . $url['lastmod'] . '</lastmod>';
            }
            $lines[] = '  </url>';
        }

        $lines[] = '</urlset>';

        return implode("\n", $lines) . "\n";
    }

    public function robots(): string
    {
        $base = rtrim($this->site->baseUrl(), '/');
        $lines = [
            'User-agent: *',
            'Allow: /',
            'Disallow: /admin/',
            'Disallow: /api/',
            '',
            'Sitemap: ' . $base . '/sitemap.xml',
            '',
        ];

        return implode("\n", $lines);
    }

    /**
     * ads.txt is served without a publisher record until one is supplied.
     */
    public function adsTxt(): string
    {
        $publisher = trim($this->config->string('ads.publisher_id'));

        if ($publisher === '') {
            return "# ads.txt\n"
                . "# No advertising publisher record has been supplied for this site yet.\n"
                . "# This file is intentionally left without a publisher line.\n";
        }

        return $publisher . "\n";
    }

    private function lastModified(string $path): string
    {
        $slug = $path === '' ? '' : rtrim($path, '/');

        foreach ($this->articles->publishedSlugs() as $article) {
            if ((string) $article['slug'] !== $slug) {
                continue;
            }

            $moment = (string) ($article['updated_at'] ?? $article['published_at'] ?? '');

            return $moment === '' ? '' : gmdate('Y-m-d', (int) strtotime($moment . ' UTC'));
        }

        if ($slug === 'market') {
            $shops = $this->shops->all();
            if ($shops !== []) {
                return gmdate('Y-m-d', (int) strtotime((string) $shops[0]['updated_at'] . ' UTC'));
            }
        }

        return '';
    }
}
