<?php

declare(strict_types=1);

namespace SoukAlAhad\Repositories;

use SoukAlAhad\Support\Database;

/**
 * Shop listings. A shop is only listed publicly when the ShopPolicy
 * requirements are met.
 */
final class ShopRepository
{
    public function __construct(private Database $database)
    {
    }

    /** @return array<string, mixed>|null */
    public function find(int $id): ?array
    {
        return $this->database->selectOne('SELECT * FROM shops WHERE id = :id', ['id' => $id]);
    }

    /** @return array<string, mixed>|null */
    public function findBySlug(string $slug): ?array
    {
        return $this->database->selectOne('SELECT * FROM shops WHERE slug = :slug', ['slug' => $slug]);
    }

    /** @return list<array<string, mixed>> */
    public function all(): array
    {
        return $this->database->select('SELECT * FROM shops ORDER BY created_at DESC, id DESC');
    }

    /** @return list<array<string, mixed>> */
    public function published(string $locale, string $fallbackLocale): array
    {
        $shops = $this->database->select(
            "SELECT * FROM shops WHERE status = 'published' ORDER BY category, created_at DESC"
        );

        if ($shops === []) {
            return [];
        }

        $translations = $this->translationsFor(array_map(static fn (array $row): int => (int) $row['id'], $shops), [$locale, $fallbackLocale]);

        return array_map(static function (array $shop) use ($translations, $locale, $fallbackLocale): array {
            $shop['translation'] = $translations[(int) $shop['id']][$locale]
                ?? $translations[(int) $shop['id']][$fallbackLocale]
                ?? null;

            return $shop;
        }, $shops);
    }

    /**
     * @param list<int> $shopIds
     * @param list<string> $locales
     * @return array<int, array<string, array<string, mixed>>>
     */
    public function translationsFor(array $shopIds, array $locales): array
    {
        if ($shopIds === [] || $locales === []) {
            return [];
        }

        $placeholders = implode(', ', array_map(static fn (int $i): string => ':l' . $i, range(0, count($locales) - 1)));
        $params = [];
        foreach ($locales as $index => $locale) {
            $params['l' . $index] = $locale;
        }

        $rows = $this->database->select(
            'SELECT * FROM shop_translations WHERE locale IN (' . $placeholders . ') ORDER BY shop_id, locale',
            $params
        );

        $map = [];
        foreach ($rows as $row) {
            $map[(int) $row['shop_id']][(string) $row['locale']] = $row;
        }

        return $map;
    }

    /** @param array<string, mixed> $data */
    public function create(array $data): int
    {
        $now = gmdate('Y-m-d H:i:s');
        $data += ['status' => 'draft', 'created_at' => $now, 'updated_at' => $now];

        return $this->database->insert('shops', $data);
    }

    /** @param array<string, mixed> $data */
    public function update(int $id, array $data): int
    {
        $data['updated_at'] = gmdate('Y-m-d H:i:s');

        return $this->database->update('shops', $data, 'id = :id', ['id' => $id]);
    }

    public function delete(int $id): int
    {
        return $this->database->delete('shops', 'id = :id', ['id' => $id]);
    }

    /** @param array<string, mixed> $data */
    public function saveTranslation(int $shopId, string $locale, array $data): void
    {
        $existing = $this->database->selectOne(
            'SELECT id FROM shop_translations WHERE shop_id = :shop_id AND locale = :locale',
            ['shop_id' => $shopId, 'locale' => $locale]
        );

        $payload = $data;
        $payload['shop_id'] = $shopId;
        $payload['locale'] = $locale;

        if ($existing === null) {
            $this->database->insert('shop_translations', $payload);

            return;
        }

        $this->database->update('shop_translations', $payload, 'shop_id = :shop_id AND locale = :locale', [
            'shop_id' => $shopId,
            'locale' => $locale,
        ]);
    }
}
