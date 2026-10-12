<?php

declare(strict_types=1);

/**
 * @var list<array<string, mixed>> $articles
 * @var list<array<string, mixed>> $shops
 * @var list<array<string, mixed>> $images
 * @var list<array<string, mixed>> $ads
 * @var list<array<string, mixed>> $audit
 */
?>
<div class="admin-card">
  <h1>Dashboard</h1>
  <p class="admin-note">
    Articles, shops and images are stored in the private MySQL database. Nothing on this screen is public
    until an article is published, and a shop is only published when it has a current HTTPS source, an
    explicit permission record and a verification inside the last 365 days.
  </p>
</div>

<div class="admin-grid">
  <div class="admin-card">
    <h2>Articles</h2>
    <p><strong><?= count($articles) ?></strong> stored · <strong><?= count(array_filter($articles, static fn (array $a): bool => (string) $a['status'] === 'published')) ?></strong> published</p>
    <p><a class="button button--small button--ink" href="/admin/articles">Manage articles</a></p>
  </div>
  <div class="admin-card">
    <h2>Shops</h2>
    <p><strong><?= count($shops) ?></strong> stored · <strong><?= count(array_filter($shops, static fn (array $s): bool => (string) $s['status'] === 'published')) ?></strong> published</p>
    <p><a class="button button--small button--ink" href="/admin/shops">Manage shops</a></p>
  </div>
  <div class="admin-card">
    <h2>Images</h2>
    <p><strong><?= count($images) ?></strong> uploaded</p>
    <p><a class="button button--small button--ink" href="/admin/images">Manage images</a></p>
  </div>
  <div class="admin-card">
    <h2>Ad placements</h2>
    <p><strong><?= count(array_filter($ads, static fn (array $a): bool => (int) $a['is_active'] === 1)) ?></strong> active of <?= count($ads) ?></p>
    <p><a class="button button--small button--ink" href="/admin/ads">Manage placements</a></p>
  </div>
</div>

<div class="admin-card">
  <h2>Recent admin activity</h2>
  <?php if ($audit === []): ?>
    <p class="admin-note">Nothing recorded yet.</p>
  <?php else: ?>
    <table class="admin-table">
      <thead><tr><th>When</th><th>Who</th><th>Action</th><th>Detail</th></tr></thead>
      <tbody>
        <?php foreach ($audit as $entry): ?>
          <tr>
            <td><?= \SoukAlAhad\Support\Html::escape((string) $entry['created_at']) ?></td>
            <td><?= \SoukAlAhad\Support\Html::escape((string) ($entry['user_email'] ?? 'system')) ?></td>
            <td><?= \SoukAlAhad\Support\Html::escape((string) $entry['action']) ?></td>
            <td><?= \SoukAlAhad\Support\Html::escape((string) $entry['summary']) ?></td>
          </tr>
        <?php endforeach; ?>
      </tbody>
    </table>
    <p><a class="text-link" href="/admin/audit">Open the full audit log</a></p>
  <?php endif; ?>
</div>
