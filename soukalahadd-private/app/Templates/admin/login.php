<?php

declare(strict_types=1);

/**
 * Admin sign-in document. No shell, no navigation, nothing links here.
 *
 * @var string $email
 * @var string|null $error
 * @var \SoukAlAhad\Support\Csrf $csrf
 * @var \SoukAlAhad\Support\SiteContext $site
 */
?>
<!doctype html>
<html lang="<?= \SoukAlAhad\Support\Html::escape($site->htmlLang()) ?>" dir="<?= \SoukAlAhad\Support\Html::escape($site->dir()) ?>">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#f7f4ed">
  <title>Sign in | Souk El Had admin</title>
  <link rel="icon" type="image/svg+xml" href="/assets/images/favicon.svg">
  <link rel="stylesheet" href="/assets/css/styles.css">
  <link rel="stylesheet" href="/assets/css/tailwind.css">
</head>
<body>
<main class="page-width" id="main">
  <div class="admin-card" style="max-width: 26rem; margin: 3rem auto;">
    <p class="section-kicker">Admin</p>
    <h1>Sign in</h1>
    <p class="admin-note">This area is not linked from the public site. Failed attempts are throttled and recorded in the audit log.</p>

    <?php if ($error !== null): ?>
      <div class="admin-flash admin-flash--error" role="alert"><?= \SoukAlAhad\Support\Html::escape($error) ?></div>
    <?php endif; ?>

    <form method="post" action="/admin/login" autocomplete="on">
      <?= $csrf->field() ?>
      <label class="admin-field">
        <span>Email</span>
        <input type="email" name="email" value="<?= \SoukAlAhad\Support\Html::escape($email) ?>" required autocomplete="username">
      </label>
      <label class="admin-field">
        <span>Password</span>
        <input type="password" name="password" required autocomplete="current-password">
      </label>
      <button class="button" type="submit">Sign in</button>
    </form>

    <p class="admin-note"><a href="/">Back to the guide</a></p>
  </div>
</main>
</body>
</html>
