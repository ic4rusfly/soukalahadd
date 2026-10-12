<?php

declare(strict_types=1);

namespace SoukAlAhad\Services;

use SoukAlAhad\Policies\ShopPolicy;
use SoukAlAhad\Repositories\ShopRepository;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\SiteContext;

/**
 * Reads verified shop listings for the visitor language.
 *
 * The guide never invents merchants: a shop appears only when it is published,
 * which the ShopPolicy restricts to listings with a current HTTPS source, an
 * explicit permission record and a fresh verification.
 */
final class ShopService
{
    public function __construct(
        private ShopRepository $repository,
        private ShopPolicy $policy,
        private SiteContext $site,
        private Config $config
    ) {
    }

    /** @return list<array<string, mixed>> */
    public function published(): array
    {
        $fallback = $this->config->string('app.default_locale', 'en');

        $shops = $this->repository->published($this->site->locale(), $fallback);

        return array_values(array_filter($shops, function (array $shop): bool {
            if ((string) $shop['status'] !== 'published') {
                return false;
            }

            // Belt and braces: even if a row was marked published elsewhere, a
            // stale source, missing permission or an old verification keeps it off the site.
            $shop['name'] = (string) (($shop['translation']['name'] ?? ''));

            return $this->policy->canPublish($shop);
        }));
    }
}
