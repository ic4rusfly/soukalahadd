<?php

declare(strict_types=1);

/**
 * CMS article page.
 *
 * The article body is authored in the admin area and seeded with the original,
 * source-backed translations for every supported language. Arabic rows are
 * rendered right-to-left by the document shell.
 *
 * @var array<string, mixed> $page
 * @var \SoukAlAhad\Support\SiteContext $site
 * @var array{article: array<string, mixed>, translation: array<string, mixed>} $record
 */

$translation = $record['translation'];
$body = (string) ($translation['body'] ?? '');
$sources = (string) ($translation['sources'] ?? '');
$credits = (string) ($translation['credits'] ?? '');
$locale = $site->locale();
$dir = $site->dir();
?>
<main id="main" class="article-page" data-server-locale="<?= \SoukAlAhad\Support\Html::escape($locale) ?>"<?= $dir === 'rtl' ? ' dir="rtl"' : '' ?>>
<?= $body ?>
<?php if ($sources !== '' && strpos($body, 'class="sources"') === false): ?>
  <div class="sources page-width">
    <b>Further reading:</b><br>
    <?= $sources ?>
  </div>
<?php endif; ?>
<?php if ($credits !== '' && strpos($body, 'history-photo__credit') === false): ?>
  <div class="article-credits page-width">
    <?= $credits ?>
  </div>
<?php endif; ?>
</main>
