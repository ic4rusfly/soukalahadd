<?php

declare(strict_types=1);

/**
 * Public document shell.
 *
 * @var array<string, mixed> $page
 * @var \SoukAlAhad\Support\SiteContext $site
 * @var string $content
 */

$locale = $site->locale();
$dir = $site->dir();
$htmlLang = $site->htmlLang();

$title = (string) ($page['title'] ?? 'Souk El Had, Agadir — Visitor Guide');
$description = (string) ($page['description'] ?? '');
$titleKey = $page['titleKey'] ?? null;
$descriptionKey = $page['descriptionKey'] ?? null;
$bodyClass = (string) ($page['bodyClass'] ?? '');
$scripts = array_values((array) ($page['scripts'] ?? []));
$modules = array_values((array) ($page['modules'] ?? []));
$importmap = $page['importmap'] ?? null;
$robots = (string) ($page['robots'] ?? 'index, follow, max-image-preview:large');
$canonical = $site->absolute((string) ($page['path'] ?? '/'));

$bodyData = [
    'data-root' => '/',
    'data-title-key' => $titleKey !== null ? (string) $titleKey : null,
    'data-description-key' => $descriptionKey !== null ? (string) $descriptionKey : null,
];
?>
<!doctype html>
<html lang="<?= \SoukAlAhad\Support\Html::escape($htmlLang) ?>" dir="<?= \SoukAlAhad\Support\Html::escape($dir) ?>">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f7f4ed">
  <meta name="description" content="<?= \SoukAlAhad\Support\Html::escape($description) ?>">
  <meta name="robots" content="<?= \SoukAlAhad\Support\Html::escape($robots) ?>">
  <link rel="canonical" href="<?= \SoukAlAhad\Support\Html::escape($canonical) ?>">
<?php foreach ($site->locales() as $alternate): ?>
<?php $alternateUrl = $site->absolute((string) ($page['path'] ?? '/') . ($alternate === $locale ? '' : '?lang=' . $alternate)); ?>
  <link rel="alternate" hreflang="<?= \SoukAlAhad\Support\Html::escape($site->htmlLangFor($alternate)) ?>" href="<?= \SoukAlAhad\Support\Html::escape($alternateUrl) ?>">
<?php endforeach; ?>
  <link rel="alternate" hreflang="x-default" href="<?= \SoukAlAhad\Support\Html::escape($canonical) ?>">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Souk El Had Visitor Guide">
  <meta property="og:locale" content="<?= \SoukAlAhad\Support\Html::escape($site->ogLocale()) ?>">
  <meta property="og:title" content="<?= \SoukAlAhad\Support\Html::escape($title) ?>">
  <meta property="og:description" content="<?= \SoukAlAhad\Support\Html::escape($description) ?>">
  <meta property="og:url" content="<?= \SoukAlAhad\Support\Html::escape($canonical) ?>">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="<?= \SoukAlAhad\Support\Html::escape($title) ?>">
  <meta name="twitter:description" content="<?= \SoukAlAhad\Support\Html::escape($description) ?>">
  <title><?= \SoukAlAhad\Support\Html::escape($title) ?></title>
  <link rel="icon" type="image/svg+xml" href="/assets/images/favicon.svg">
  <link rel="stylesheet" href="/assets/css/styles.css">
  <link rel="stylesheet" href="/assets/css/tailwind.css">
<?php foreach ($scripts as $script): ?>
  <script src="<?= \SoukAlAhad\Support\Html::escape((string) $script) ?>" defer></script>
<?php endforeach; ?>
<?php if ($importmap !== null): ?>
  <script type="importmap"><?= json_encode($importmap, JSON_UNESCAPED_SLASHES) ?></script>
<?php endif; ?>
<?php foreach ($modules as $module): ?>
  <script type="module" src="<?= \SoukAlAhad\Support\Html::escape((string) $module) ?>"></script>
<?php endforeach; ?>
</head>
<body<?= $bodyClass !== '' ? ' class="' . \SoukAlAhad\Support\Html::escape($bodyClass) . '"' : '' ?><?= \SoukAlAhad\Support\Html::attributes($bodyData) ?>>
  <div data-site-header></div>
<?= $content ?>
  <div data-site-footer></div>
</body>
</html>
