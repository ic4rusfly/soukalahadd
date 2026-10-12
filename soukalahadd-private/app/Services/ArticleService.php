<?php

declare(strict_types=1);

namespace SoukAlAhad\Services;

use SoukAlAhad\Policies\ShopPolicy;
use SoukAlAhad\Repositories\ArticleRepository;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\SiteContext;

/**
 * Reads a published article for the visitor language.
 */
final class ArticleService
{
    public function __construct(
        private ArticleRepository $repository,
        private SiteContext $site,
        private Config $config
    ) {
    }

    /**
     * @return array{article: array<string, mixed>, translation: array<string, mixed>, title: string, description: string}|null
     */
    public function find(string $slug): ?array
    {
        $fallback = $this->config->string('app.default_locale', 'en');

        $record = $this->repository->findPublishedWithTranslation($slug, $this->site->locale(), $fallback);
        if ($record === null) {
            return null;
        }

        $translation = $record['translation'];

        return [
            'article' => $record['article'],
            'translation' => $translation,
            'title' => (string) ($translation['meta_title'] ?? $translation['title'] ?? ''),
            'description' => (string) ($translation['meta_description'] ?? $translation['dek'] ?? ''),
        ];
    }
}
