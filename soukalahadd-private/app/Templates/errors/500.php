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
  <title>Something went wrong | Souk El Had Visitor Guide</title>
  <link rel="icon" type="image/svg+xml" href="/assets/images/favicon.svg">
  <link rel="stylesheet" href="/assets/css/styles.css">
  <link rel="stylesheet" href="/assets/css/tailwind.css">
</head>
<body class="legal-page">
  <main id="main" class="page-width">
    <p class="section-kicker"><?= \SoukAlAhad\Support\Html::escape((string) $status) ?></p>
    <h1>Something went wrong</h1>
    <p class="legal-lede"><?= \SoukAlAhad\Support\Html::escape($message) ?></p>
    <p>Please try again in a moment. If the problem continues, the market details on this page should be confirmed locally.</p>
    <p><a class="button button--ink" href="/">Back to the visitor guide</a></p>
  </main>
</body>
</html>
