<?php

declare(strict_types=1);

/**
 * @var list<array<string, mixed>> $articles
 * @var array<int, array<string, array<string, mixed>>> $translations
 * @var list<string> $locales
 */
$adminSection = 'articles';
?>
<div class="admin-card">
  <h1>Articles</h1>
  <p class="admin-note">
    The five long-form guides are seeded with their original, source-backed translations for every
    language. Editing here changes the stored rows, not the shipped templates.
  </p>
  <p><a class="button button--small button--ink" href="/admin/articles/new">New article</a></p>
</div>

<div class="admin-card">
  <table class="admin-table">
    <thead>
      <tr><th>Address</th><th>Status</th><th>Languages</th><th>Updated</th><th></th></tr>
    </thead>
    <tbody>
      <?php foreach ($articles as $article): ?>
        <?php $rows = $translations[(int) $article['id']] ?? []; ?>
        <tr>
          <td>
            <strong>/<?= \SoukAlAhad\Support\Html::escape((string) $article['slug']) ?>/</strong>
            <div class="admin-note"><?= \SoukAlAhad\Support\Html::escape((string) ($rows[$locales[0]]['title'] ?? '')) ?></div>
          </td>
          <td><span class="admin-pill admin-pill--<?= \SoukAlAhad\Support\Html::escape((string) $article['status']) ?>"><?= \SoukAlAhad\Support\Html::escape((string) $article['status']) ?></span></td>
          <td><?= \SoukAlAhad\Support\Html::escape(implode(', ', array_keys($rows))) ?></td>
          <td><?= \SoukAlAhad\Support\Html::escape((string) ($article['updated_at'] ?? '')) ?></td>
          <td class="admin-actions">
            <a class="quiet-button" href="/admin/articles/<?= (int) $article['id'] ?>/edit">Edit</a>
            <form class="admin-inline" method="post" action="/admin/articles/<?= (int) $article['id'] ?>/delete"
                  onsubmit="return confirm('Delete this article and all of its translations?');">
              <?= $csrf->field() ?>
              <button class="quiet-button" type="submit">Delete</button>
            </form>
          </td>
        </tr>
      <?php endforeach; ?>
      <?php if ($articles === []): ?>
        <tr><td colspan="5" class="admin-note">No articles yet. Run the seeder or create one.</td></tr>
      <?php endif; ?>
    </tbody>
  </table>
</div>
