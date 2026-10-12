<?php

declare(strict_types=1);

namespace SoukAlAhad\Controllers;

use SoukAlAhad\Http\Request;
use SoukAlAhad\Http\Response;
use SoukAlAhad\Services\SiteMapService;

/**
 * robots.txt, sitemap.xml and ads.txt.
 *
 * The responses are generated from the live database so they always match the
 * published pages. No hostname is hard-coded in this repository.
 */
final class SeoController
{
    public function __construct(private SiteMapService $seo)
    {
    }

    public function robots(Request $request): Response
    {
        return Response::create($this->seo->robots(), 200, [
            'Content-Type' => 'text/plain; charset=utf-8',
            'Cache-Control' => 'public, max-age=3600',
        ]);
    }

    public function sitemap(Request $request): Response
    {
        return Response::create($this->seo->xml(), 200, [
            'Content-Type' => 'application/xml; charset=utf-8',
            'Cache-Control' => 'public, max-age=3600',
        ]);
    }

    public function ads(Request $request): Response
    {
        return Response::create($this->seo->adsTxt(), 200, [
            'Content-Type' => 'text/plain; charset=utf-8',
            'Cache-Control' => 'public, max-age=3600',
        ]);
    }
}
