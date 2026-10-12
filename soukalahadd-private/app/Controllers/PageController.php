<?php

declare(strict_types=1);

namespace SoukAlAhad\Controllers;

use SoukAlAhad\Http\HttpException;
use SoukAlAhad\Http\Request;
use SoukAlAhad\Http\Response;
use SoukAlAhad\Services\ArticleService;
use SoukAlAhad\Services\PageRegistry;
use SoukAlAhad\Services\ShopService;
use SoukAlAhad\Support\Paths;
use SoukAlAhad\Support\SiteContext;
use SoukAlAhad\Support\View;

/**
 * Renders the fixed guide pages and the CMS-backed articles.
 */
final class PageController
{
    /** @var array<string, array<string, mixed>>|null */
    private ?array $meta = null;

    public function __construct(
        private View $view,
        private SiteContext $site,
        private PageRegistry $pages,
        private Paths $paths,
        private ShopService $shops,
        private ArticleService $articles
    ) {
    }

    public function home(Request $request): Response
    {
        return $this->page('home');
    }

    public function show(Request $request, string $slug): Response
    {
        $slug = strtolower($slug);

        // Fixed pages win: they are built from the source templates and always
        // exist, including the seeded article addresses such as /history/.
        if ($this->pages->isFixedPage($slug)) {
            return $this->page($slug);
        }

        // Anything else can only come from the CMS, so a new article written in
        // the admin is published under its own address without a rebuild.
        return $this->article($slug);
    }

    private function page(string $slug): Response
    {
        $template = 'pages/' . $slug;
        if (!is_file($this->paths->templateDir() . '/' . $template . '.php')) {
            // No built template for this address, so it can only be a CMS article.
            return $this->article($slug);
        }

        $meta = $this->metaFor($slug);

        $content = $this->view->render($template, [
            'page' => $meta,
            'site' => $this->site,
            'shops' => $slug === 'market' ? $this->shops->published() : [],
        ]);

        return Response::create($this->view->render('layout', [
            'page' => $meta,
            'site' => $this->site,
            'content' => $content,
        ]))
            ->header('Cache-Control', 'public, max-age=300')
            ->header('Vary', 'Accept-Language, Cookie');
    }

    private function article(string $slug): Response
    {
        $record = $this->articles->find($slug);

        if ($record === null) {
            throw HttpException::notFound();
        }

        $meta = $this->metaFor($slug);
        $meta['title'] = $record['title'] !== '' ? $record['title'] : $meta['title'];
        $meta['description'] = $record['description'] !== '' ? $record['description'] : $meta['description'];

        $content = $this->view->render('pages/article', [
            'page' => $meta,
            'site' => $this->site,
            'record' => $record,
        ]);

        return Response::create($this->view->render('layout', [
            'page' => $meta,
            'site' => $this->site,
            'content' => $content,
        ]))
            ->header('Cache-Control', 'public, max-age=300')
            ->header('Vary', 'Accept-Language, Cookie');
    }

    /** @return array<string, mixed> */
    private function metaFor(string $slug): array
    {
        if ($this->meta === null) {
            $file = $this->paths->templateDir() . '/pages/_meta.php';
            $this->meta = is_file($file) ? (array) require $file : [];
        }

        $defaults = [
            'slug' => $slug,
            'path' => $slug === 'home' ? '/' : '/' . $slug . '/',
            'title' => 'Souk El Had, Agadir — Visitor Guide',
            'description' => '',
            'titleKey' => null,
            'descriptionKey' => null,
            'bodyClass' => '',
            'bodyAttributes' => [],
            'scripts' => ['site-shell', 'locales-extra', 'app', 'site-consent'],
            'modules' => [],
            'importmap' => null,
        ];

        $meta = $this->meta[$slug] ?? [];

        return array_replace($defaults, is_array($meta) ? $meta : []);
    }
}
