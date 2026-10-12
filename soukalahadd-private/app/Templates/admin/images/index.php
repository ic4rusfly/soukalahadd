<?php

declare(strict_types=1);

/**
 * @var list<array<string, mixed>> $images
 * @var \SoukAlAhad\Support\Uploader $uploader
 */
$adminSection = 'images';
?>
<div class="admin-card">
  <h1>Images</h1>
  <p class="admin-note">
    Uploads are written to the public uploads folder and served as images only; PHP is never executed
    there. Record the licence and credit for every file you add.
  </p>
  <?php if (!$uploader->isAvailable()): ?>
    <div class="admin-flash admin-flash--error">The uploads folder is not writable. Check the permissions of public_html/uploads.</div>
  <?php endif; ?>
</div>

<div class="admin-card">
  <h2>Upload an image</h2>
  <form method="post" action="/admin/images" enctype="multipart/form-data">
    <?= $csrf->field() ?>
    <div class="admin-grid">
      <label class="admin-field">
        <span>File</span>
        <input type="file" name="image" accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml" required>
      </label>
      <label class="admin-field">
        <span>Alternative text</span>
        <input type="text" name="alt_text" value="">
      </label>
      <label class="admin-field">
        <span>Credit</span>
        <input type="text" name="credit" value="">
      </label>
      <label class="admin-field">
        <span>Licence</span>
        <input type="text" name="license" value="">
      </label>
      <label class="admin-field">
        <span>Licence URL</span>
        <input type="url" name="license_url" value="">
      </label>
    </div>
    <button class="button button--ink" type="submit">Upload</button>
  </form>
</div>

<div class="admin-card">
  <table class="admin-table">
    <thead><tr><th>Preview</th><th>File</th><th>Size</th><th>Credit / licence</th><th></th></tr></thead>
    <tbody>
      <?php foreach ($images as $image): ?>
        <tr>
          <td><img src="<?= \SoukAlAhad\Support\Html::escape($uploader->urlPrefix() . (string) $image['filename']) ?>" alt="" width="72" height="48" style="object-fit: cover; border-radius: .35rem;"></td>
          <td>
            <strong><?= \SoukAlAhad\Support\Html::escape((string) $image['filename']) ?></strong>
            <div class="admin-note"><?= \SoukAlAhad\Support\Html::escape((string) $image['mime_type']) ?> · <?= (int) $image['byte_size'] ?> bytes</div>
          </td>
          <td><?= (int) $image['width'] ?> × <?= (int) $image['height'] ?></td>
          <td>
            <form class="admin-inline" method="post" action="/admin/images/<?= (int) $image['id'] ?>">
              <?= $csrf->field() ?>
              <input type="text" name="alt_text" value="<?= \SoukAlAhad\Support\Html::escape((string) $image['alt_text']) ?>" placeholder="Alternative text">
              <input type="text" name="credit" value="<?= \SoukAlAhad\Support\Html::escape((string) $image['credit']) ?>" placeholder="Credit">
              <input type="text" name="license" value="<?= \SoukAlAhad\Support\Html::escape((string) $image['license']) ?>" placeholder="Licence">
              <input type="url" name="license_url" value="<?= \SoukAlAhad\Support\Html::escape((string) $image['license_url']) ?>" placeholder="Licence URL">
              <button class="quiet-button" type="submit">Save</button>
            </form>
          </td>
          <td>
            <form class="admin-inline" method="post" action="/admin/images/<?= (int) $image['id'] ?>/delete"
                  onsubmit="return confirm('Delete this image?');">
              <?= $csrf->field() ?>
              <button class="quiet-button" type="submit">Delete</button>
            </form>
          </td>
        </tr>
      <?php endforeach; ?>
      <?php if ($images === []): ?>
        <tr><td colspan="5" class="admin-note">No uploads yet.</td></tr>
      <?php endif; ?>
    </tbody>
  </table>
</div>
