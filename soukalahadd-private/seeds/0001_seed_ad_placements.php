<?php

declare(strict_types=1);

/**
 * Seed 0001 — inactive ad placements.
 *
 * The guide does not run advertising. These rows exist so the admin screen has
 * somewhere to switch a placement on once a publisher record and a real ad
 * network exist; until then nothing is rendered and ads.txt has no publisher
 * line.
 */
return [
    'name' => '0001_seed_ad_placements',
    'run' => static function (SoukAlAhad\Support\Database $database, SoukAlAhad\Support\Config $config, SoukAlAhad\Support\Paths $paths): string {
        $placements = [
            ['slot' => 'guide-inline', 'label' => 'Guide page inline', 'network' => ''],
            ['slot' => 'article-footer', 'label' => 'Article footer', 'network' => ''],
            ['slot' => 'market-sidebar', 'label' => 'Market page sidebar', 'network' => ''],
        ];

        $created = 0;
        foreach ($placements as $placement) {
            $existing = $database->selectOne(
                'SELECT id FROM ad_placements WHERE slot = :slot',
                ['slot' => $placement['slot']]
            );

            if ($existing !== null) {
                continue;
            }

            $database->insert('ad_placements', [
                'slot' => $placement['slot'],
                'label' => $placement['label'],
                'is_active' => 0,
                'network' => $placement['network'],
                'notes' => 'Inactive until a publisher record and ad network are supplied.',
                'created_at' => gmdate('Y-m-d H:i:s'),
                'updated_at' => gmdate('Y-m-d H:i:s'),
            ]);
            $created++;
        }

        return $created . ' placement(s) created, all inactive';
    },
];
