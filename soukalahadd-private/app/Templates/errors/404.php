<?php

declare(strict_types=1);

/**
 * @var int $status
 * @var string $message
 * @var \SoukAlAhad\Support\SiteContext $site
 */
?>
<!doctype html>
<html lang="<?= \SoukAlAhad\Support\Html::escape($site->htmlLang()) ?>" dir="<?= \SoukAlAhad\Support\Html::escape($site->dir()) ?>">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, follow">
  <title>Page not found | Souk El Had Visitor Guide</title>
  <link rel="icon" type="image/svg+xml" href="/assets/images/favicon.svg">
  <link rel="stylesheet" href="/assets/css/styles.css">
  <link rel="stylesheet" href="/assets/css/tailwind.css">
</head>
<body class="legal-page">
  <main id="main" class="page-width">
    <p class="section-kicker">404</p>
    <h1>That page could not be found</h1>
    <p class="legal-lede"><?= \SoukAlAhad\Support\Html::escape($message) ?></p>
    <p><a class="button button--ink" href="/">Back to the visitor guide</a></p>
  </main>
</body>
</html>
