<?php
// Shared site header. Each page sets: $TITLE, $HERO, $ACTIVE, $ROOT (e.g. '' or '../')
$ROOT  = isset($ROOT)  ? $ROOT  : '';
$TITLE = isset($TITLE) ? $TITLE : 'Souk El Had d\'Agadir';
$HERO  = isset($HERO)  ? $HERO  : '';
$ACTIVE = isset($ACTIVE) ? $ACTIVE : '';
$nav = [
  'index.php?page=home' => ['Home', ''],
  'souk/'    => ['The Souk', 'souk'],
  'map/'     => ['2D / 3D Map', 'map'],
  'history/' => ['History', 'history'],
  'agriculture/' => ['Agriculture', 'agriculture'],
  'nearby/'  => ['Nearby', 'nearby'],
  'culture/' => ['Culture &amp; Food', 'culture'],
];
$links = '';
foreach ($nav as $href => list($label, $key)) {
  $cls = ($key === $ACTIVE && $key !== '') ? ' class="active"' : '';
  $links .= '<a href="' . htmlspecialchars($ROOT . $href) . '"' . $cls . '>' . $label . '</a>';
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= htmlspecialchars($TITLE) ?> — Souk El Had Agadir Manual</title>
<link rel="stylesheet" href="<?= htmlspecialchars($ROOT) ?>assets/style.css">
</head>
<body>
<header class="site">
  <h1>Souk El Had d'Agadir — The Full Manual</h1>
  <nav class="main"><?= $links ?></nav>
</header>
<div class="hero"><h2><?= htmlspecialchars($TITLE) ?></h2><p><?= $HERO ?></p></div>
<main>
