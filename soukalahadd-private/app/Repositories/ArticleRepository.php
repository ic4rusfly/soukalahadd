<?php

declare(strict_types=1);

namespace SoukAlAhad\Repositories;

use SoukAlAhad\Support\Database;

/**
 * Articles and their localised rows.
 */
final class ArticleRepository
{
    public function __construct(private Database $database)
    {
    }

    /** @return array<string, mixed>|null */
    public function find(int $id): ?array
    {
        return $this->database->selectOne('SELECT * FROM articles WHERE id = :id', ['id' => $id]);
    }

    /** @return array<string, mixed>|null */
    public function findBySlug(string $slug): ?array
    {
        return $this->database->selectOne('SELECT * FROM articles WHERE slug = :slug', ['slug' => $slug]);
    }

    /**
     * A published article together with one translation row.
     *
     * @return array<string, mixed>|null
     */
    public function findPublishedWithTranslation(string $slug, string $locale, string $fallbackLocale): ?array
    {
        $article = $this->findBySlug($slug);
        if ($article === null || (string) $article['status'] !== 'published') {
            return null;
        }

        $translation = $this->translation((int) $article['id'], $locale)
            ?? $this->translation((int) $article['id'], $fallbackLocale);

        if ($translation === null) {
            return null;
        }

        return ['article' => $article, 'translation' => $translation];
    }

    /** @return array<string, mixed>|null */
    public function translation(int $articleId, string $locale): ?array
    {
        return $this->database->selectOne(
            'SELECT * FROM article_translations WHERE article_id = :article_id AND locale = :locale',
            ['article_id' => $articleId, 'locale' => $locale]
        );
    }

    /** @return list<array<string, mixed>> */
    public function all(): array
    {
        return $this->database->select('SELECT * FROM articles ORDER BY sort_order, id');
    }

    /**
     * @param list<string> $locales
     * @return array<int, array<string, array<string, mixed>>>
     */
    public function translationsFor(array $articleIds, array $locales): array
    {
        if ($articleIds === [] || $locales === []) {
            return [];
        }

        $placeholders = implode(', ', array_map(static fn (int $i): string => ':l' . $i, range(0, count($locales) - 1)));
        $params = [];
        foreach ($locales as $index => $locale) {
            $params['l' . $index] = $locale;
        }

        $rows = $this->database->select(
            'SELECT * FROM article_translations WHERE locale IN (' . $placeholders . ') ORDER BY article_id, locale',
            $params
        );

        $map = [];
        foreach ($rows as $row) {
            $map[(int) $row['article_id']][(string) $row['locale']] = $row;
        }

        return $map;
    }

    /** @return list<array<string, mixed>> */
    public function publishedSlugs(): array
    {
        return $this->database->select("SELECT slug, updated_at, published_at FROM articles WHERE status = 'published' ORDER BY sort_order");
    }

    /** @param array<string, mixed> $data */
    public function create(array $data): int
    {
        $now = gmdate('Y-m-d H:i:s');
        $data += ['status' => 'draft', 'sort_order' => 0, 'published_at' => null, 'created_at' => $now, 'updated_at' => $now];

        return $this->database->insert('articles', $data);
    }

    /** @param array<string, mixed> $data */
    public function update(int $id, array $data): int
    {
        $data['updated_at'] = gmdate('Y-m-d H:i:s');

        return $this->database->update('articles', $data, 'id = :id', ['id' => $id]);
    }

    public function delete(int $id): int
    {
        return $this->database->delete('articles', 'id = :id', ['id' => $id]);
    }

    /** @param array<string, mixed> $data */
    public function saveTranslation(int $articleId, string $locale, array $data): void
    {
        $existing = $this->translation($articleId, $locale);
        $payload = $data;
        $payload['article_id'] = $articleId;
        $payload['locale'] = $locale;

        if ($existing === null) {
            $this->database->insert('article_translations', $payload);

            return;
        }

        $this->database->update('article_translations', $payload, 'article_id = :article_id AND locale = :locale', [
            'article_id' => $articleId,
            'locale' => $locale,
        ]);
    }

    public function deleteTranslations(int $articleId): int
    {
        return $this->database->delete('article_translations', 'article_id = :article_id', ['article_id' => $articleId]);
    }
}
