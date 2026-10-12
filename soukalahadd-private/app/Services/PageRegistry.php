<?php

declare(strict_types=1);

namespace SoukAlAhad\Services;

use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\SiteContext;

/**
 * The fixed guide pages and the CMS-backed article routes.
 *
 * Every public page address resolves here. The templates themselves declare
 * their own metadata (title, description, scripts) so this registry only needs
 * the routing facts.
 */
final class PageRegistry
{
    /** Slugs served by a static template in Templates/pages. */
    private const FIXED_PAGES = [
        'visit',
        'planner',
        'market',
        'map',
        'wayfinding',
        'field-notes',
        'faq',
        'explore',
        'privacy',
        'terms',
    ];

    /** Slugs served from the articles table. */
    private const ARTICLE_PAGES = [
        'souk',
        'history',
        'culture',
        'agriculture',
        'nearby',
    ];

    public function __construct(
        private Config $config,
        private SiteContext $site
    ) {
    }

    /** @return list<string> */
    public function fixedPages(): array
    {
        return array_values(self::FIXED_PAGES);
    }

    /** @return list<string> */
    public function articlePages(): array
    {
        return array_values(self::ARTICLE_PAGES);
    }

    public function isFixedPage(string $slug): bool
    {
        return in_array($slug, self::FIXED_PAGES, true);
    }

    public function isArticlePage(string $slug): bool
    {
        return in_array($slug, self::ARTICLE_PAGES, true);
    }

    /** @return list<string> */
    public function allPageSlugs(): array
    {
        return array_merge([''], self::FIXED_PAGES, self::ARTICLE_PAGES);
    }

    /** Localised path for a slug, used in navigation and the sitemap. */
    public function path(string $slug): string
    {
        return $slug === '' ? '/' : '/' . $slug . '/';
    }
}
