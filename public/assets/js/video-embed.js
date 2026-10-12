/* Load privacy-enhanced YouTube players only after a visitor asks to play one. */
(() => {
  'use strict';

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-youtube-embed]');
    if (!button) return;

    const videoId = button.dataset.youtubeEmbed || '';
    if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) return;

    const stage = button.closest('.video-embed__stage');
    if (!stage) return;

    const player = document.createElement('iframe');
    player.title = button.getAttribute('aria-label') || button.textContent.trim();
    player.src = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
    player.loading = 'lazy';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.allow = 'encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.setAttribute('allowfullscreen', '');
    stage.replaceChildren(player);
  });
})();
