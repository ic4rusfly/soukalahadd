<?php

declare(strict_types=1);

/**
 * Admin shell.
 *
 * @var string $content
 * @var \SoukAlAhad\Support\Csrf $csrf
 * @var \SoukAlAhad\Support\Flash $flash
 * @var \SoukAlAhad\Support\Auth $auth
 * @var \SoukAlAhad\Support\SiteContext $site
 * @var string $adminTitle
 * @var string $adminSection
 */

$adminSection = $adminSection ?? '';
$messages = $flash->all();
$user = $auth->user();
$nav = [
    '/admin/' => 'Dashboard',
    '/admin/articles' => 'Articles',
    '/admin/shops' => 'Shops',
    '/admin/images' => 'Images',
    '/admin/ads' => 'Ad placements',
    '/admin/audit' => 'Audit log',
];
$current = '/' . trim((string) ($_SERVER['REQUEST_URI'] ?? '/admin/'), '/');
$currentPath = parse_url($current, PHP_URL_PATH) ?: '/admin/';
?>
<!doctype html>
<html lang="<?= \SoukAlAhad\Support\Html::escape($site->htmlLang('en')) ?>" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title><?= \SoukAlAhad\Support\Html::escape($adminTitle) ?></title>
  <link rel="icon" type="image/svg+xml" href="/assets/images/favicon.svg">
  <link rel="stylesheet" href="/assets/css/styles.css">
  <link rel="stylesheet" href="/assets/css/tailwind.css">
  <style>
    .admin { --admin-ink: #242921; --admin-line: #ded5c4; --admin-paper: #fbf8f2; }
    .admin-body { background: var(--admin-paper); color: var(--admin-ink); }
    .admin-bar { display: flex; flex-wrap: wrap; gap: .75rem 1.5rem; align-items: center; justify-content: space-between; padding: 1rem 1.5rem; background: #fff; border-bottom: 1px solid var(--admin-line); }
    .admin-brand { font-weight: 700; letter-spacing: .04em; text-transform: uppercase; font-size: .8rem; }
    .admin-nav { display: flex; flex-wrap: wrap; gap: .25rem 1rem; }
    .admin-nav a { color: #34483a; text-decoration: none; font-size: .85rem; padding: .3rem .1rem; border-bottom: 2px solid transparent; }
    .admin-nav a[aria-current="page"] { border-color: #b95b3f; color: #b95b3f; }
    .admin-main { max-width: 1100px; margin: 0 auto; padding: 1.5rem; }
    .admin-card { background: #fff; border: 1px solid var(--admin-line); border-radius: .75rem; padding: 1.25rem 1.5rem; margin-bottom: 1.25rem; }
    .admin-table { width: 100%; border-collapse: collapse; font-size: .9rem; }
    .admin-table th, .admin-table td { text-align: left; padding: .55rem .5rem; border-bottom: 1px solid var(--admin-line); vertical-align: top; }
    .admin-table th { font-size: .72rem; text-transform: uppercase; letter-spacing: .06em; color: #6b6a5f; }
    .admin-field { display: block; margin-bottom: .9rem; }
    .admin-field > span { display: block; font-size: .75rem; text-transform: uppercase; letter-spacing: .06em; color: #6b6a5f; margin-bottom: .25rem; }
    .admin-field input[type="text"], .admin-field input[type="email"], .admin-field input[type="password"],
    .admin-field input[type="date"], .admin-field input[type="url"], .admin-field input[type="number"],
    .admin-field select, .admin-field textarea { width: 100%; padding: .5rem .6rem; border: 1px solid var(--admin-line); border-radius: .4rem; font: inherit; background: #fff; }
    .admin-field textarea { min-height: 8rem; }
    .admin-grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
    .admin-flash { border-radius: .5rem; padding: .75rem 1rem; margin-bottom: 1rem; font-size: .9rem; }
    .admin-flash--success { background: #e9f2e6; border: 1px solid #b9d2b1; }
    .admin-flash--error { background: #fbe9e4; border: 1px solid #e2b7a8; }
    .admin-note { font-size: .82rem; color: #6b6a5f; }
    .admin-pill { display: inline-block; padding: .1rem .5rem; border-radius: 999px; font-size: .7rem; text-transform: uppercase; letter-spacing: .05em; border: 1px solid var(--admin-line); }
    .admin-pill--published { background: #e9f2e6; border-color: #b9d2b1; color: #34483a; }
    .admin-pill--draft { background: #f4efe4; }
    .admin-actions { display: flex; gap: .5rem; flex-wrap: wrap; }
    .admin-inline { display: inline; }
  </style>
</head>
<body class="admin admin-body">
  <header class="admin-bar">
    <span class="admin-brand">Souk El Had · admin</span>
    <?php if ($user !== null): ?>
      <nav class="admin-nav" aria-label="Admin sections">
        <?php foreach ($nav as $href => $label): ?>
          <a href="<?= \SoukAlAhad\Support\Html::escape($href) ?>"<?= str_starts_with($currentPath, rtrim($href, '/')) && rtrim($href, '/') !== '' ? ' aria-current="page"' : (rtrim($href, '/') === '' && $currentPath === '/admin/' ? ' aria-current="page"' : '') ?>><?= \SoukAlAhad\Support\Html::escape($label) ?></a>
        <?php endforeach; ?>
      </nav>
      <form class="admin-inline" method="post" action="/admin/logout">
        <?= $csrf->field() ?>
        <button class="quiet-button" type="submit">Sign out</button>
      </form>
    <?php endif; ?>
  </header>
  <main class="admin-main" id="main">
    <?php foreach ($messages as $type => $text): ?>
      <div class="admin-flash admin-flash--<?= \SoukAlAhad\Support\Html::escape($type) ?>" role="status"><?= \SoukAlAhad\Support\Html::escape($text) ?></div>
    <?php endforeach; ?>
    <?= $content ?>
  </main>
</body>
</html>
