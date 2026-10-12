<?php

declare(strict_types=1);

/**
 * @var array<string, mixed>|null $shop
 * @var array<string, mixed> $form
 * @var list<string> $locales
 * @var array<string, string> $errors
 * @var list<string> $problems
 * @var \SoukAlAhad\Policies\ShopPolicy $policy
 */
$adminSection = 'shops';
$isEdit = $shop !== null;
$shopForm = $form['shop'];
?>
<div class="admin-card">
  <h1><?= $isEdit ? 'Edit shop' : 'New shop' ?></h1>
  <p class="admin-note">
    Publishing requires a current HTTPS source, an explicit permission record and a verification inside
    the last <?= $policy->verificationWindowDays() ?> days.
  </p>
  <?php if ($problems !== []): ?>
    <div class="admin-flash admin-flash--error">This listing cannot be published yet: <?= \SoukAlAhad\Support\Html::escape(implode(' ', $problems)) ?></div>
  <?php endif; ?>
</div>

<form method="post" action="<?= $isEdit ? '/admin/shops/' . (int) $shop['id'] : '/admin/shops' ?>">
  <?= $csrf->field() ?>

  <div class="admin-card">
    <div class="admin-grid">
      <label class="admin-field">
        <span>Address</span>
        <input type="text" name="slug" value="<?= \SoukAlAhad\Support\Html::escape((string) $shopForm['slug']) ?>" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*">
        <?php if (isset($errors['slug'])): ?><span class="admin-note"><?= \SoukAlAhad\Support\Html::escape($errors['slug']) ?></span><?php endif; ?>
      </label>
      <label class="admin-field">
        <span>Status</span>
        <select name="status">
          <option value="draft"<?= (string) $shopForm['status'] === 'draft' ? ' selected' : '' ?>>Draft</option>
          <option value="published"<?= (string) $shopForm['status'] === 'published' ? ' selected' : '' ?>>Published</option>
          <option value="archived"<?= (string) $shopForm['status'] === 'archived' ? ' selected' : '' ?>>Archived</option>
        </select>
        <?php if (isset($errors['status'])): ?><span class="admin-note"><?= \SoukAlAhad\Support\Html::escape($errors['status']) ?></span><?php endif; ?>
      </label>
      <label class="admin-field">
        <span>Category</span>
        <input type="text" name="category" value="<?= \SoukAlAhad\Support\Html::escape((string) $shopForm['category']) ?>">
      </label>
      <label class="admin-field">
        <span>City</span>
        <input type="text" name="city" value="<?= \SoukAlAhad\Support\Html::escape((string) $shopForm['city']) ?>">
      </label>
    </div>
    <div class="admin-grid">
      <label class="admin-field">
        <span>Address line</span>
        <input type="text" name="address" value="<?= \SoukAlAhad\Support\Html::escape((string) $shopForm['address']) ?>">
      </label>
      <label class="admin-field">
        <span>Phone</span>
        <input type="text" name="phone" value="<?= \SoukAlAhad\Support\Html::escape((string) $shopForm['phone']) ?>">
      </label>
    </div>
  </div>

  <div class="admin-card">
    <h2>Verification</h2>
    <div class="admin-grid">
      <label class="admin-field">
        <span>Public HTTPS source</span>
        <input type="url" name="source_url" value="<?= \SoukAlAhad\Support\Html::escape((string) $shopForm['source_url']) ?>" placeholder="https://">
      </label>
      <label class="admin-field">
        <span>Source checked on</span>
        <input type="date" name="source_checked_at" value="<?= \SoukAlAhad\Support\Html::escape((string) ($shopForm['source_checked_at'] ?? '')) ?>">
      </label>
      <label class="admin-field">
        <span>Permission granted on</span>
        <input type="date" name="permission_granted_at" value="<?= \SoukAlAhad\Support\Html::escape((string) ($shopForm['permission_granted_at'] ?? '')) ?>">
      </label>
      <label class="admin-field">
        <span>Verification method</span>
        <input type="text" name="verification_method" value="<?= \SoukAlAhad\Support\Html::escape((string) $shopForm['verification_method']) ?>" placeholder="Owner email, in-person visit">
      </label>
      <label class="admin-field">
        <span>Verified on</span>
        <input type="date" name="verified_at" value="<?= \SoukAlAhad\Support\Html::escape((string) ($shopForm['verified_at'] ?? '')) ?>">
      </label>
      <label class="admin-field">
        <span>Published on</span>
        <input type="date" name="published_at" value="<?= \SoukAlAhad\Support\Html::escape((string) ($shopForm['published_at'] ?? '')) ?>">
      </label>
    </div>
    <label class="admin-field">
      <span>Permission evidence</span>
      <textarea name="permission_evidence" rows="3"><?= \SoukAlAhad\Support\Html::escape((string) $shopForm['permission_evidence']) ?></textarea>
    </label>
  </div>

  <?php foreach ($locales as $locale): ?>
    <?php $row = $form['translations'][$locale] ?? ['name' => '', 'description' => '']; ?>
    <div class="admin-card">
      <h2><?= \SoukAlAhad\Support\Html::escape(strtoupper($locale)) ?></h2>
      <label class="admin-field">
        <span>Name</span>
        <input type="text" name="translations_<?= \SoukAlAhad\Support\Html::escape($locale) ?>_name" value="<?= \SoukAlAhad\Support\Html::escape((string) $row['name']) ?>">
      </label>
      <label class="admin-field">
        <span>Description</span>
        <textarea name="translations_<?= \SoukAlAhad\Support\Html::escape($locale) ?>_description" rows="4"><?= \SoukAlAhad\Support\Html::escape((string) $row['description']) ?></textarea>
      </label>
    </div>
  <?php endforeach; ?>

  <div class="admin-card admin-actions">
    <button class="button button--ink" type="submit"><?= $isEdit ? 'Save shop' : 'Create shop' ?></button>
    <a class="quiet-button" href="/admin/shops">Cancel</a>
  </div>
</form>
