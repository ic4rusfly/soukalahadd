<?php

declare(strict_types=1);

namespace SoukAlAhad\Controllers\Admin;

use SoukAlAhad\Http\Request;
use SoukAlAhad\Http\Response;
use SoukAlAhad\Repositories\ArticleRepository;
use SoukAlAhad\Services\PageRegistry;
use SoukAlAhad\Support\AuditLogger;
use SoukAlAhad\Support\Auth;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\Csrf;
use SoukAlAhad\Support\Flash;
use SoukAlAhad\Support\HtmlSanitizer;
use SoukAlAhad\Support\SiteContext;
use SoukAlAhad\Support\View;

/**
 * Article management.
 *
 * The five long-form guides (souk, history, culture, agriculture, nearby) are
 * seeded with their original, source-backed translations; the admin edits the
 * stored rows rather than the shipped templates.
 */
final class ArticleController extends BaseAdminController
{
    public function __construct(
        View $view,
        Auth $auth,
        Csrf $csrf,
        Flash $flash,
        AuditLogger $audit,
        Config $config,
        SiteContext $site,
        private ArticleRepository $articles,
        private PageRegistry $pages
    ) {
        parent::__construct($view, $auth, $csrf, $flash, $audit, $config, $site);
    }

    public function index(Request $request): Response
    {
        $this->user($request);

        $translations = $this->articles->translationsFor(
            array_map(static fn (array $row): int => (int) $row['id'], $this->articles->all()),
            $this->localeList()
        );

        return $this->render('articles/index', [
            'articles' => $this->articles->all(),
            'translations' => $translations,
            'locales' => $this->localeList(),
        ]);
    }

    public function create(Request $request): Response
    {
        $this->user($request);

        return $this->render('articles/form', [
            'article' => null,
            'form' => $this->blankForm(),
            'locales' => $this->localeList(),
            'errors' => [],
            'knownSlugs' => $this->pages->articlePages(),
        ]);
    }

    public function store(Request $request): Response
    {
        $this->user($request);
        $this->verifyToken($request);

        $form = $this->formFrom($request);
        $errors = $this->validate($form, null);

        if ($errors !== []) {
            return $this->render('articles/form', [
                'article' => null,
                'form' => $form,
                'locales' => $this->localeList(),
                'errors' => $errors,
                'knownSlugs' => $this->pages->articlePages(),
            ]);
        }

        $id = $this->articles->create([
            'slug' => $form['slug'],
            'status' => $form['status'],
            'sort_order' => $form['sort_order'],
            'published_at' => $form['published_at'],
        ]);

        foreach ($form['translations'] as $locale => $row) {
            $this->articles->saveTranslation($id, $locale, $row);
        }

        $this->audit->record('article.created', 'article', $id, 'Created article ' . $form['slug'], $this->context($request));
        $this->flash->success('Article created.');

        return $this->redirect('/admin/articles');
    }

    public function edit(Request $request, string $id): Response
    {
        $this->user($request);
        $article = $this->articles->find((int) $id);

        if ($article === null) {
            return $this->redirect('/admin/articles');
        }

        return $this->render('articles/form', [
            'article' => $article,
            'form' => $this->formFromArticle($article),
            'locales' => $this->localeList(),
            'errors' => [],
            'knownSlugs' => $this->pages->articlePages(),
        ]);
    }

    public function update(Request $request, string $id): Response
    {
        $this->user($request);
        $this->verifyToken($request);

        $article = $this->articles->find((int) $id);
        if ($article === null) {
            return $this->redirect('/admin/articles');
        }

        $form = $this->formFrom($request);
        $errors = $this->validate($form, (int) $id);

        if ($errors !== []) {
            return $this->render('articles/form', [
                'article' => $article,
                'form' => $form,
                'locales' => $this->localeList(),
                'errors' => $errors,
                'knownSlugs' => $this->pages->articlePages(),
            ]);
        }

        $this->articles->update((int) $id, [
            'slug' => $form['slug'],
            'status' => $form['status'],
            'sort_order' => $form['sort_order'],
            'published_at' => $form['published_at'],
        ]);

        foreach ($form['translations'] as $locale => $row) {
            $this->articles->saveTranslation((int) $id, $locale, $row);
        }

        $this->audit->record('article.updated', 'article', (int) $id, 'Updated article ' . $form['slug'], $this->context($request));
        $this->flash->success('Article saved.');

        return $this->redirect('/admin/articles');
    }

    public function destroy(Request $request, string $id): Response
    {
        $this->user($request);
        $this->verifyToken($request);

        $article = $this->articles->find((int) $id);
        if ($article === null) {
            return $this->redirect('/admin/articles');
        }

        $this->articles->delete((int) $id);
        $this->audit->record('article.deleted', 'article', (int) $id, 'Deleted article ' . (string) $article['slug'], $this->context($request));
        $this->flash->success('Article deleted.');

        return $this->redirect('/admin/articles');
    }

    /** @return array<string, mixed> */
    private function blankForm(): array
    {
        $translations = [];
        foreach ($this->localeList() as $locale) {
            $translations[$locale] = [
                'title' => '',
                'dek' => '',
                'meta_title' => '',
                'meta_description' => '',
                'body' => '',
                'sources' => '',
                'credits' => '',
            ];
        }

        return [
            'slug' => '',
            'status' => 'draft',
            'sort_order' => 0,
            'published_at' => null,
            'translations' => $translations,
        ];
    }

    /** @return array<string, mixed> */
    private function formFromArticle(array $article): array
    {
        $translations = [];
        foreach ($this->localeList() as $locale) {
            $row = $this->articles->translation((int) $article['id'], $locale);
            $translations[$locale] = [
                'title' => (string) ($row['title'] ?? ''),
                'dek' => (string) ($row['dek'] ?? ''),
                'meta_title' => (string) ($row['meta_title'] ?? ''),
                'meta_description' => (string) ($row['meta_description'] ?? ''),
                'body' => (string) ($row['body'] ?? ''),
                'sources' => (string) ($row['sources'] ?? ''),
                'credits' => (string) ($row['credits'] ?? ''),
            ];
        }

        return [
            'slug' => (string) $article['slug'],
            'status' => (string) $article['status'],
            'sort_order' => (int) $article['sort_order'],
            'published_at' => $article['published_at'] !== null ? substr((string) $article['published_at'], 0, 10) : null,
            'translations' => $translations,
        ];
    }

    /** @return array<string, mixed> */
    private function formFrom(Request $request): array
    {
        $translations = [];
        foreach ($this->localeList() as $locale) {
            $prefix = 'translations_' . $locale . '_';
            $translations[$locale] = [
                'title' => $request->string($prefix . 'title'),
                'dek' => $request->string($prefix . 'dek'),
                'meta_title' => $request->string($prefix . 'meta_title'),
                'meta_description' => $request->string($prefix . 'meta_description'),
                'body' => HtmlSanitizer::clean($request->string($prefix . 'body')),
                'sources' => HtmlSanitizer::clean($request->string($prefix . 'sources')),
                'credits' => HtmlSanitizer::clean($request->string($prefix . 'credits')),
            ];
        }

        $publishedAt = $request->string('published_at');

        return [
            'slug' => strtolower($request->string('slug')),
            'status' => $request->string('status') === 'published' ? 'published' : 'draft',
            'sort_order' => (int) $request->string('sort_order'),
            'published_at' => $publishedAt === '' ? null : $publishedAt . ' 00:00:00',
            'translations' => $translations,
        ];
    }

    /**
     * @param array<string, mixed> $form
     * @return array<string, string>
     */
    private function validate(array $form, ?int $id): array
    {
        $errors = [];

        if (preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', (string) $form['slug']) !== 1) {
            $errors['slug'] = 'Use lowercase letters, numbers and single hyphens.';
        }

        if (strlen((string) $form['slug']) > 180) {
            $errors['slug'] = 'That address is too long.';
        }

        $existing = $this->articles->findBySlug((string) $form['slug']);
        if ($existing !== null && (int) $existing['id'] !== ($id ?? 0)) {
            $errors['slug'] = 'Another article already uses that address.';
        }

        $defaultLocale = $this->config->string('app.default_locale', 'en');
        if (trim((string) $form['translations'][$defaultLocale]['title']) === '') {
            $errors['translations_' . $defaultLocale . '_title'] = 'The ' . strtoupper($defaultLocale) . ' title is required.';
        }

        if (trim((string) $form['translations'][$defaultLocale]['body']) === '') {
            $errors['translations_' . $defaultLocale . '_body'] = 'The ' . strtoupper($defaultLocale) . ' body is required.';
        }

        if ((string) $form['status'] === 'published' && $form['published_at'] === null) {
            $errors['published_at'] = 'Set a publication date before publishing.';
        }

        return $errors;
    }
}
