<?php

declare(strict_types=1);

/**
 * @var list<array<string, mixed>> $entries
 * @var int $total
 */
$adminSection = 'audit';
?>
<div class="admin-card">
  <h1>Audit log</h1>
  <p class="admin-note">
    Sign-ins, failures and every content change are recorded here with a hashed IP address and a
    truncated user agent. Entries are removed automatically after 365 days.
  </p>
  <form method="post" action="/admin/audit/cleanup" onsubmit="return confirm('Run the retention cleanup now?');">
    <?= $csrf->field() ?>
    <button class="button button--small button--ink" type="submit">Run retention cleanup</button>
  </form>
</div>

<div class="admin-card">
  <p class="admin-note"><?= $total ?> entries recorded (most recent 200 shown).</p>
  <table class="admin-table">
    <thead><tr><th>When</th><th>Who</th><th>Action</th><th>Entity</th><th>Detail</th></tr></thead>
    <tbody>
      <?php foreach ($entries as $entry): ?>
        <tr>
          <td><?= \SoukAlAhad\Support\Html::escape((string) $entry['created_at']) ?></td>
          <td><?= \SoukAlAhad\Support\Html::escape((string) ($entry['user_email'] ?? 'system')) ?></td>
          <td><?= \SoukAlAhad\Support\Html::escape((string) $entry['action']) ?></td>
          <td><?= \SoukAlAhad\Support\Html::escape((string) $entry['entity_type']) ?><?= $entry['entity_id'] !== null ? ' #' . (int) $entry['entity_id'] : '' ?></td>
          <td><?= \SoukAlAhad\Support\Html::escape((string) $entry['summary']) ?></td>
        </tr>
      <?php endforeach; ?>
      <?php if ($entries === []): ?>
        <tr><td colspan="5" class="admin-note">Nothing recorded yet.</td></tr>
      <?php endif; ?>
    </tbody>
  </table>
</div>
