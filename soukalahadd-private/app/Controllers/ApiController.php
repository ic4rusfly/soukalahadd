<?php

declare(strict_types=1);

namespace SoukAlAhad\Controllers;

use SoukAlAhad\Http\JsonResponse;
use SoukAlAhad\Http\Request;
use SoukAlAhad\Http\Response;
use SoukAlAhad\Services\ConsentService;
use SoukAlAhad\Services\ShopService;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\SiteContext;

/**
 * First-party JSON endpoints.
 *
 * These never return personal data: the shops endpoint only lists verified
 * public listings and the consent endpoint only records the privacy choice.
 */
final class ApiController
{
    public function __construct(
        private ConsentService $consent,
        private ShopService $shops,
        private SiteContext $site,
        private Config $config
    ) {
    }

    public function consent(Request $request): Response
    {
        if ($request->isGet()) {
            return JsonResponse::from([
                'choice' => $this->consent->currentChoice(),
                'cookie' => $this->consent->cookieName(),
            ]);
        }

        if (!$request->isPost()) {
            return JsonResponse::error('Method not allowed', 405, ['allow' => 'GET, POST']);
        }

        $choice = $request->string('choice');
        if ($choice !== 'essential') {
            return JsonResponse::error('Choose essential storage', 400);
        }

        $this->consent->rememberEssential();

        return JsonResponse::from([
            'ok' => true,
            'choice' => 'essential',
        ]);
    }

    public function shops(Request $request): Response
    {
        $shops = array_map(static function (array $shop): array {
            return [
                'slug' => (string) $shop['slug'],
                'name' => (string) ($shop['translation']['name'] ?? $shop['name'] ?? ''),
                'category' => (string) ($shop['category'] ?? ''),
                'city' => (string) ($shop['city'] ?? ''),
                'description' => (string) ($shop['translation']['description'] ?? ''),
                'source' => (string) ($shop['source_url'] ?? ''),
                'verified_at' => (string) ($shop['verified_at'] ?? ''),
            ];
        }, $this->shops->published());

        return JsonResponse::from([
            'locale' => $this->site->locale(),
            'count' => count($shops),
            'shops' => $shops,
        ]);
    }

    public function health(Request $request): Response
    {
        return JsonResponse::from([
            'status' => 'ok',
            'service' => $this->config->string('app.name', 'Souk El Had Visitor Guide'),
        ]);
    }
}
