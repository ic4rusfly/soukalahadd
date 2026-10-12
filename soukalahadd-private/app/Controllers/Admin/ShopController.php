<?php

declare(strict_types=1);

namespace SoukAlAhad\Controllers\Admin;

use SoukAlAhad\Http\Request;
use SoukAlAhad\Http\Response;
use SoukAlAhad\Policies\ShopPolicy;
use SoukAlAhad\Repositories\ShopRepository;
use SoukAlAhad\Support\AuditLogger;
use SoukAlAhad\Support\Auth;
use SoukAlAhad\Support\Config;
use SoukAlAhad\Support\Csrf;
use SoukAlAhad\Support\Flash;
use SoukAlAhad\Support\HtmlSanitizer;
use SoukAlAhad\Support\SiteContext;
use SoukAlAhad\Support\View;

/**
 * Shop listing management.
 *
 * Publishing is deliberately hard: the ShopPolicy requires a current HTTPS
 * source, an explicit permission record and a verification inside the allowed
 * window, so the guide never lists invented or unverified merchants.
 */
final class ShopController extends BaseAdminController
{
    public function __construct(
        View $view,
        Auth $auth,
        Csrf $csrf,
        Flash $flash,
        AuditLogger $audit,
        Config $config,
        SiteContext $site,
        private ShopRepository $shops,
        private ShopPolicy $policy
    ) {
        parent::__construct($view, $auth, $csrf, $flash, $audit, $config, $site);
    }

    public function index(Request $request): Response
    {
        $this->user($request);

        return $this->render('shops/index', [
            'shops' => $this->shops->all(),
            'policy' => $this->policy,
        ]);
    }

    public function create(Request $request): Response
    {
        $this->user($request);

        return $this->render('shops/form', [
            'shop' => null,
            'form' => $this->blankForm(),
            'locales' => $this->localeList(),
            'errors' => [],
            'problems' => [],
            'policy' => $this->policy,
        ]);
    }

    public function store(Request $request): Response
    {
        $this->user($request);
        $this->verifyToken($request);

        $form = $this->formFrom($request);
        $errors = $this->validate($form, null);

        if ($errors !== []) {
            return $this->render('shops/form', [
                'shop' => null,
                'form' => $form,
                'locales' => $this->localeList(),
                'errors' => $errors,
                'problems' => [],
                'policy' => $this->policy,
            ]);
        }

        $id = $this->shops->create($form['shop']);
        foreach ($form['translations'] as $locale => $row) {
            $this->shops->saveTranslation($id, $locale, $row);
        }

        $this->audit->record('shop.created', 'shop', $id, 'Created shop ' . $form['shop']['slug'], $this->context($request));
        $this->flash->success('Shop saved as a draft.');

        return $this->redirect('/admin/shops');
    }

    public function edit(Request $request, string $id): Response
    {
        $this->user($request);
        $shop = $this->shops->find((int) $id);

        if ($shop === null) {
            return $this->redirect('/admin/shops');
        }

        $form = $this->formFromShop($shop);
        $form['shop']['name'] = implode(' ', array_filter(array_map(
            static fn (array $row): string => (string) ($row['name'] ?? ''),
            (array) $form['translations']
        )));

        return $this->render('shops/form', [
            'shop' => $shop,
            'form' => $form,
            'locales' => $this->localeList(),
            'errors' => [],
            'problems' => $this->policy->publicationProblems($form['shop']),
            'policy' => $this->policy,
        ]);
    }

    public function update(Request $request, string $id): Response
    {
        $this->user($request);
        $this->verifyToken($request);

        $shop = $this->shops->find((int) $id);
        if ($shop === null) {
            return $this->redirect('/admin/shops');
        }

        $form = $this->formFrom($request);
        $errors = $this->validate($form, (int) $id);

        if ($errors !== []) {
            return $this->render('shops/form', [
                'shop' => $shop,
                'form' => $form,
                'locales' => $this->localeList(),
                'errors' => $errors,
                'problems' => $this->policy->publicationProblems($this->withNames($form)),
                'policy' => $this->policy,
            ]);
        }

        $this->shops->update((int) $id, $form['shop']);
        foreach ($form['translations'] as $locale => $row) {
            $this->shops->saveTranslation((int) $id, $locale, $row);
        }

        $this->audit->record('shop.updated', 'shop', (int) $id, 'Updated shop ' . $form['shop']['slug'], $this->context($request));
        $this->flash->success('Shop saved.');

        return $this->redirect('/admin/shops');
    }

    public function destroy(Request $request, string $id): Response
    {
        $this->user($request);
        $this->verifyToken($request);

        $shop = $this->shops->find((int) $id);
        if ($shop === null) {
            return $this->redirect('/admin/shops');
        }

        $this->shops->delete((int) $id);
        $this->audit->record('shop.deleted', 'shop', (int) $id, 'Deleted shop ' . (string) $shop['slug'], $this->context($request));
        $this->flash->success('Shop deleted.');

        return $this->redirect('/admin/shops');
    }

    /** @return array<string, mixed> */
    private function blankForm(): array
    {
        $translations = [];
        foreach ($this->localeList() as $locale) {
            $translations[$locale] = ['name' => '', 'description' => ''];
        }

        return [
            'shop' => [
                'slug' => '',
                'status' => 'draft',
                'category' => '',
                'city' => '',
                'address' => '',
                'phone' => '',
                'source_url' => '',
                'source_checked_at' => null,
                'permission_granted_at' => null,
                'permission_evidence' => '',
                'verification_method' => '',
                'verified_at' => null,
                'published_at' => null,
            ],
            'translations' => $translations,
        ];
    }

    /** @return array<string, mixed> */
    private function formFromShop(array $shop): array
    {
        $translations = [];
        foreach ($this->localeList() as $locale) {
            $row = $this->shops->translationsFor([(int) $shop['id']], [$locale])[(int) $shop['id']][$locale] ?? null;
            $translations[$locale] = [
                'name' => (string) ($row['name'] ?? ''),
                'description' => (string) ($row['description'] ?? ''),
            ];
        }

        return [
            'shop' => [
                'slug' => (string) $shop['slug'],
                'status' => (string) $shop['status'],
                'category' => (string) $shop['category'],
                'city' => (string) $shop['city'],
                'address' => (string) $shop['address'],
                'phone' => (string) $shop['phone'],
                'source_url' => (string) $shop['source_url'],
                'source_checked_at' => $this->dateOnly($shop['source_checked_at']),
                'permission_granted_at' => $this->dateOnly($shop['permission_granted_at']),
                'permission_evidence' => (string) $shop['permission_evidence'],
                'verification_method' => (string) $shop['verification_method'],
                'verified_at' => $this->dateOnly($shop['verified_at']),
                'published_at' => $this->dateOnly($shop['published_at']),
            ],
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
                'name' => $request->string($prefix . 'name'),
                'description' => HtmlSanitizer::clean($request->string($prefix . 'description')),
            ];
        }

        $status = $request->string('status');
        if (!in_array($status, ['draft', 'published', 'archived'], true)) {
            $status = 'draft';
        }

        return [
            'shop' => [
                'slug' => strtolower($request->string('slug')),
                'status' => $status,
                'category' => $request->string('category'),
                'city' => $request->string('city'),
                'address' => $request->string('address'),
                'phone' => $request->string('phone'),
                'source_url' => trim($request->string('source_url')),
                'source_checked_at' => $this->policy->normalizeDate($request->string('source_checked_at')),
                'permission_granted_at' => $this->policy->normalizeDate($request->string('permission_granted_at')),
                'permission_evidence' => HtmlSanitizer::clean($request->string('permission_evidence')),
                'verification_method' => $request->string('verification_method'),
                'verified_at' => $this->policy->normalizeDate($request->string('verified_at')),
                'published_at' => $this->policy->normalizeDate($request->string('published_at')),
            ],
            'translations' => $translations,
        ];
    }

    /**
     * Adds the localized names to the shop array so the publication policy can
     * check them alongside the source, permission and verification fields.
     *
     * @param array<string, mixed> $form
     * @return array<string, mixed>
     */
    private function withNames(array $form): array
    {
        $shop = $form['shop'];
        $names = [];
        foreach ((array) $form['translations'] as $locale => $row) {
            $names[] = (string) ($row['name'] ?? '');
        }

        $shop['name'] = implode(' ', $names);
        $shop['translations'] = $form['translations'];

        return $shop;
    }

    /**
     * @param array<string, mixed> $form
     * @return array<string, string>
     */
    private function validate(array $form, ?int $id): array
    {
        $errors = [];

        if (preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', (string) $form['shop']['slug']) !== 1) {
            $errors['slug'] = 'Use lowercase letters, numbers and single hyphens.';
        }

        $existing = $this->shops->findBySlug((string) $form['shop']['slug']);
        if ($existing !== null && (int) $existing['id'] !== ($id ?? 0)) {
            $errors['slug'] = 'Another shop already uses that address.';
        }

        if ((string) $form['shop']['status'] === 'published') {
            $problems = $this->policy->publicationProblems($this->withNames($form));
            if ($problems !== []) {
                $errors['status'] = 'This listing cannot be published yet: ' . implode(' ', $problems);
            }
        }

        return $errors;
    }

    private function dateOnly(mixed $value): ?string
    {
        if ($value === null || $value === '') {
            return null;
        }

        $text = (string) $value;

        return substr($text, 0, 10);
    }
}
