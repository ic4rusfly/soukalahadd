<?php

declare(strict_types=1);

/**
 * @var array<string, mixed>|null $article
 * @var array<string, mixed> $form
 * @var list<string> $locales
 * @var array<string, string> $errors
 * @var list<string> $knownSlugs
 */
$adminSection = 'articles';
$isEdit = $article !== null;
?>
<div class="admin-card">
  <h1><?= $isEdit ? 'Edit article' : 'New article' ?></h1>
  <p class="admin-note">
    Body content is filtered to the elements the guide uses. Relative links are rewritten to site
    addresses when the page is rendered.
  </p>
</div>

<form method="post" action="<?= $isEdit ? '/admin/articles/' . (int) $article['id'] : '/admin/articles' ?>">
  <?= $csrf->field() ?>

  <div class="admin-card">
    <div class="admin-grid">
      <label class="admin-field">
        <span>Address</span>
        <input type="text" name="slug" value="<?= \SoukAlAhad\Support\Html::escape((string) $form['slug']) ?>" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*">
        <?php if (isset($errors['slug'])): ?><span class="admin-note"><?= \SoukAlAhad\Support\Html::escape($errors['slug']) ?></span><?php endif; ?>
      </label>
      <label class="admin-field">
        <span>Status</span>
        <select name="status">
          <option value="draft"<?= (string) $form['status'] === 'draft' ? ' selected' : '' ?>>Draft</option>
          <option value="published"<?= (string) $form['status'] === 'published' ? ' selected' : '' ?>>Published</option>
        </select>
      </label>
      <label class="admin-field">
        <span>Publication date</span>
        <input type="date" name="published_at" value="<?= \SoukAlAhad\Support\Html::escape((string) ($form['published_at'] ?? '')) ?>">
        <?php if (isset($errors['published_at'])): ?><span class="admin-note"><?= \SoukAlAhad\Support\Html::escape($errors['published_at']) ?></span><?php endif; ?>
      </label>
      <label class="admin-field">
        <span>Sort order</span>
        <input type="number" name="sort_order" value="<?= (int) $form['sort_order'] ?>">
      </label>
    </div>
    <?php if ($knownSlugs !== []): ?>
      <p class="admin-note">Existing guide addresses: <?= \SoukAlAhad\Support\Html::escape(implode(', ', $knownSlugs)) ?></p>
    <?php endif; ?>
  </div>

  <?php foreach ($locales as $locale): ?>
    <?php $row = $form['translations'][$locale] ?? ['title' => '', 'dek' => '', 'meta_title' => '', 'meta_description' => '', 'body' => '', 'sources' => '', 'credits' => '']; ?>
    <div class="admin-card">
      <h2><?= \SoukAlAhad\Support\Html::escape(strtoupper($locale)) ?><?= $locale === 'ar' ? ' · right-to-left' : '' ?></h2>
      <div class="admin-grid">
        <label class="admin-field">
          <span>Title</span>
          <input type="text" name="translations_<?= \SoukAlAhad\Support\Html::escape($locale) ?>_title" value="<?= \SoukAlAhad\Support\Html::escape((string) $row['title']) ?>">
          <?php if (isset($errors['translations_' . $locale . '_title'])): ?><span class="admin-note"><?= \SoukAlAhad\Support\Html::escape($errors['translations_' . $locale . '_title']) ?></span><?php endif; ?>
        </label>
        <label class="admin-field">
          <span>Standfirst</span>
          <input type="text" name="translations_<?= \SoukAlAhad\Support\Html::escape($locale) ?>_dek" value="<?= \SoukAlAhad\Support\Html::escape((string) $row['dek']) ?>">
        </label>
      </div>
      <div class="admin-grid">
        <label class="admin-field">
          <span>Browser title</span>
          <input type="text" name="translations_<?= \SoukAlAhad\Support\Html::escape($locale) ?>_meta_title" value="<?= \SoukAlAhad\Support\Html::escape((string) $row['meta_title']) ?>">
        </label>
        <label class="admin-field">
          <span>Meta description</span>
          <input type="text" name="translations_<?= \SoukAlAhad\Support\Html::escape($locale) ?>_meta_description" value="<?= \SoukAlAhad\Support\Html::escape((string) $row['meta_description']) ?>">
        </label>
      </div>
      <label class="admin-field">
        <span>Body</span>
        <textarea name="translations_<?= \SoukAlAhad\Support\Html::escape($locale) ?>_body" rows="14"><?= \SoukAlAhad\Support\Html::escape((string) $row['body']) ?></textarea>
        <?php if (isset($errors['translations_' . $locale . '_body'])): ?><span class="admin-note"><?= \SoukAlAhad\Support\Html::escape($errors['translations_' . $locale . '_body']) ?></span><?php endif; ?>
      </label>
      <label class="admin-field">
        <span>Sources</span>
        <textarea name="translations_<?= \SoukAlAhad\Support\Html::escape($locale) ?>_sources" rows="4"><?= \SoukAlAhad\Support\Html::escape((string) $row['sources']) ?></textarea>
      </label>
      <label class="admin-field">
        <span>Credits</span>
        <textarea name="translations_<?= \SoukAlAhad\Support\Html::escape($locale) ?>_credits" rows="3"><?= \SoukAlAhad\Support\Html::escape((string) $row['credits']) ?></textarea>
      </label>
    </div>
  <?php endforeach; ?>

  <div class="admin-card admin-actions">
    <button class="button button--ink" type="submit"><?= $isEdit ? 'Save article' : 'Create article' ?></button>
    <a class="quiet-button" href="/admin/articles">Cancel</a>
  </div>
</form>
