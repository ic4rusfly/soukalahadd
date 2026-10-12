<?php

declare(strict_types=1);

/**
 * @var list<array<string, mixed>> $shops
 * @var \SoukAlAhad\Policies\ShopPolicy $policy
 */
$adminSection = 'shops';
?>
<div class="admin-card">
  <h1>Shops</h1>
  <p class="admin-note">
    A shop can only be published when it has a current HTTPS source, an explicit permission record and a
    verification inside the last <?= $policy->verificationWindowDays() ?> days. This guide never lists
    invented or unverified merchants, so a new shop always starts as a draft.
  </p>
  <p><a class="button button--small button--ink" href="/admin/shops/new">New shop</a></p>
</div>

<div class="admin-card">
  <table class="admin-table">
    <thead>
      <tr><th>Address</th><th>Status</th><th>Source</th><th>Verified</th><th>Publication check</th><th></th></tr>
    </thead>
    <tbody>
      <?php foreach ($shops as $shop): ?>
        <?php $problems = $policy->publicationProblems($shop); ?>
        <tr>
          <td><strong><?= \SoukAlAhad\Support\Html::escape((string) $shop['slug']) ?></strong></td>
          <td><span class="admin-pill admin-pill--<?= \SoukAlAhad\Support\Html::escape((string) $shop['status']) ?>"><?= \SoukAlAhad\Support\Html::escape((string) $shop['status']) ?></span></td>
          <td>
            <?php if ((string) $shop['source_url'] !== ''): ?>
              <a href="<?= \SoukAlAhad\Support\Html::escape((string) $shop['source_url']) ?>" target="_blank" rel="noopener noreferrer">source</a>
            <?php else: ?>
            <span class="admin-note">none</span>
            <?php endif; ?>
          </td>
          <td><?= \SoukAlAhad\Support\Html::escape((string) ($shop['verified_at'] ?? '—')) ?></td>
          <td>
            <?php if ($problems === []): ?>
              <span class="admin-pill admin-pill--published">Ready</span>
            <?php else: ?>
              <span class="admin-note"><?= \SoukAlAhad\Support\Html::escape(implode(' ', $problems)) ?></span>
            <?php endif; ?>
          </td>
          <td class="admin-actions">
            <a class="quiet-button" href="/admin/shops/<?= (int) $shop['id'] ?>/edit">Edit</a>
            <form class="admin-inline" method="post" action="/admin/shops/<?= (int) $shop['id'] ?>/delete"
                  onsubmit="return confirm('Delete this shop listing?');">
              <?= $csrf->field() ?>
              <button class="quiet-button" type="submit">Delete</button>
            </form>
          </td>
        </tr>
      <?php endforeach; ?>
      <?php if ($shops === []): ?>
        <tr><td colspan="6" class="admin-note">No shop listings yet. Add one only when you can supply its source, permission and verification.</td></tr>
      <?php endif; ?>
    </tbody>
  </table>
</div>
