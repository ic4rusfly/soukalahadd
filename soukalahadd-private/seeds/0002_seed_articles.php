<?php

declare(strict_types=1);

/**
 * Seed 0002 — the five long-form guides with their original, source-backed
 * translations.
 *
 * The content comes from seeds/data/articles.php, which is generated from the
 * authoring pages in source/pages/ by `npm run build`. Existing rows are
 * updated in place, so an admin edit is only overwritten when the source page
 * actually changes.
 */
return [
    'name' => '0002_seed_articles',
    'run' => static function (SoukAlAhad\Support\Database $database, SoukAlAhad\Support\Config $config, SoukAlAhad\Support\Paths $paths): string {
        $file = $paths->seedsDir() . '/data/articles.php';
        if (!is_file($file)) {
            return 'skipped (seeds/data/articles.php not found — run npm run build)';
        }

        $articles = require $file;
        $locales = $config->list('app.locales', ['en', 'fr', 'ar', 'es', 'de', 'it']);
        $repository = new SoukAlAhad\Repositories\ArticleRepository($database);

        $updated = 0;
        $created = 0;

        foreach ($articles as $slug => $translations) {
            $article = $repository->findBySlug((string) $slug);

            if ($article === null) {
                $id = $repository->create([
                    'slug' => (string) $slug,
                    'status' => 'published',
                    'sort_order' => 0,
                    'published_at' => gmdate('Y-m-d H:i:s'),
                ]);
                $created++;
            } else {
                $id = (int) $article['id'];
                $repository->update($id, ['status' => 'published']);
                $updated++;
            }

            foreach ($locales as $locale) {
                if (!isset($translations[$locale])) {
                    continue;
                }

                $repository->saveTranslation($id, $locale, $translations[$locale]);
            }
        }

        return $created . ' created, ' . $updated . ' refreshed';
    },
];
