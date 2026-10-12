<?php

declare(strict_types=1);

/**
 * @var list<array<string, mixed>> $placements
 * @var string $publisherId
 */
$adminSection = 'ads';
?>
<div class="admin-card">
  <h1>Ad placements</h1>
  <p class="admin-note">
    Placements ship inactive and are only switched on when a publisher record exists.
    <?php if ($publisherId === ''): ?>
      <strong>No publisher record has been supplied yet</strong>, so <code>/ads.txt</code> is served
      without a publisher line and no advertising slot is rendered.
    <?php else: ?>
      A publisher record is configured, so <code>/ads.txt</code> includes it.
    <?php endif; ?>
  </p>
</div>

<div class="admin-card">
  <table class="admin-table">
    <thead><tr><th>Slot</th><th>Label</th><th>Network</th><th>Active</th><th>Notes</th><th></th></tr></thead>
    <tbody>
      <?php foreach ($placements as $placement): ?>
        <tr>
          <td><strong><?= \SoukAlAhad\Support\Html::escape((string) $placement['slot']) ?></strong></td>
          <td><?= \SoukAlAhad\Support\Html::escape((string) $placement['label']) ?></td>
          <td><?= \SoukAlAhad\Support\Html::escape((string) $placement['network']) ?></td>
          <td><?= (int) $placement['is_active'] === 1 ? 'yes' : 'no' ?></td>
          <td><?= \SoukAlAhad\Support\Html::escape((string) $placement['notes']) ?></td>
          <td>
            <form class="admin-inline" method="post" action="/admin/ads/<?= (int) $placement['id'] ?>">
              <?= $csrf->field() ?>
              <label class="admin-note">
                <input type="checkbox" name="is_active" value="1"<?= (int) $placement['is_active'] === 1 ? ' checked' : '' ?>> Active
              </label>
              <button class="quiet-button" type="submit">Save</button>
            </form>
          </td>
        </tr>
      <?php endforeach; ?>
      <?php if ($placements === []): ?>
        <tr><td colspan="6" class="admin-note">No placements yet. Run the seeder to create the inactive defaults.</td></tr>
      <?php endif; ?>
    </tbody>
  </table>
</div>
