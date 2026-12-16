<script setup>
/**
 * "How it works" — three animated illustrations that explain the site's
 * core features: the A→B itinerary inside the map, the 3D walk-through,
 * and Google Maps directions for visitors still outside the souk.
 * Everything is pure CSS animation on inline SVG; prefers-reduced-motion
 * freezes each scene into its finished state.
 */
import { useI18n } from '../composables/useI18n.js';

const { t } = useI18n();

const cards = [
  { key: 'route', art: 'route' },
  { key: 'threed', art: 'threed' },
  { key: 'google', art: 'google' },
];
</script>

<template>
  <section class="section" :aria-label="t('explainer.kicker')">
    <div class="container">
      <header class="section-head">
        <p class="kicker">{{ t('explainer.kicker') }}</p>
        <h2>{{ t('explainer.title') }}</h2>
        <p class="lede">{{ t('explainer.intro') }}</p>
      </header>

      <div class="grid grid-3">
        <!-- ① A→B itinerary -->
        <article class="card explain-card">
          <div class="explain-art" aria-hidden="true">
            <svg viewBox="0 0 220 150" class="art">
              <!-- guide dashes -->
              <path
                class="x-guide"
                d="M46 106 C 86 132, 132 44, 176 58"
                fill="none" stroke="rgba(36,41,33,.20)" stroke-width="2.5"
                stroke-dasharray="3 7" stroke-linecap="round"
              />
              <!-- route line draws itself -->
              <path
                class="x-line"
                d="M46 106 C 86 132, 132 44, 176 58"
                fill="none" stroke="#b95b3f" stroke-width="4"
                stroke-linecap="round" pathLength="100"
              />
              <!-- walker loops from A to B -->
              <circle class="x-dot" r="4.5" fill="#f0bb66" stroke="#242921" stroke-width="1" />
              <!-- pin A -->
              <g transform="translate(46 106)">
                <g class="x-pin x-pin-a">
                  <path d="M0 0 C-7 -12 -11 -17 -11 -23 a11 11 0 1 1 22 0 c0 6 -4 11 -11 23z" fill="#34483a" />
                  <circle cx="0" cy="-23" r="5.5" fill="#fcfaf6" />
                  <text class="x-letter" y="-19.5">A</text>
                </g>
              </g>
              <!-- pin B -->
              <g transform="translate(176 58)">
                <g class="x-pin x-pin-b">
                  <path d="M0 0 C-7 -12 -11 -17 -11 -23 a11 11 0 1 1 22 0 c0 6 -4 11 -11 23z" fill="#b95b3f" />
                  <circle cx="0" cy="-23" r="5.5" fill="#fcfaf6" />
                  <text class="x-letter" y="-19.5">B</text>
                </g>
              </g>
            </svg>
          </div>
          <h3>{{ t('explainer.routeTitle') }}</h3>
          <p>{{ t('explainer.routeText') }}</p>
        </article>

        <!-- ② 3D walk-through -->
        <article class="card explain-card">
          <div class="explain-art" aria-hidden="true">
            <svg viewBox="0 0 220 150" class="art">
              <!-- scanning halo -->
              <ellipse class="x-halo" cx="110" cy="78" rx="80" ry="36" fill="none"
                stroke="#b95b3f" stroke-width="1.6" stroke-dasharray="5 6" />
              <!-- isometric zone blocks -->
              <g stroke-linejoin="round">
                <g transform="translate(46 64)">
                  <polygon points="0,0 26,-13 52,0 26,13" fill="#6a7c56" />
                  <polygon points="0,0 0,10 26,23 26,13" fill="#575f49" />
                  <polygon points="52,0 52,10 26,23 26,13" fill="#4d583e" />
                </g>
                <g transform="translate(100 38)">
                  <polygon points="0,0 26,-13 52,0 26,13" fill="#f0bb66" />
                  <polygon points="0,0 0,10 26,23 26,13" fill="#d69c4d" />
                  <polygon points="52,0 52,10 26,23 26,13" fill="#c28c40" />
                </g>
                <g transform="translate(100 90)">
                  <polygon points="0,0 26,-13 52,0 26,13" fill="#b95b3f" />
                  <polygon points="0,0 0,10 26,23 26,13" fill="#98432f" />
                  <polygon points="52,0 52,10 26,23 26,13" fill="#873a28" />
                </g>
                <g transform="translate(154 64)">
                  <polygon points="0,0 26,-13 52,0 26,13" fill="#34483a" />
                  <polygon points="0,0 0,10 26,23 26,13" fill="#22352b" />
                  <polygon points="52,0 52,10 26,23 26,13" fill="#1b2a22" />
                </g>
              </g>
              <!-- bobbing pin -->
              <g transform="translate(126 30)">
                <g class="x-bob">
                  <path d="M0 0 C-6 -10 -9.5 -14 -9.5 -19 a9.5 9.5 0 1 1 19 0 c0 5 -3.5 9 -9.5 19z" fill="#34483a" />
                  <circle cx="0" cy="-19" r="4" fill="#fcfaf6" />
                </g>
              </g>
            </svg>
          </div>
          <h3>{{ t('explainer.threedTitle') }}</h3>
          <p>{{ t('explainer.threedText') }}</p>
        </article>

        <!-- ③ Google Maps from outside -->
        <article class="card explain-card">
          <div class="explain-art" aria-hidden="true">
            <svg viewBox="0 0 220 150" class="art">
              <!-- road -->
              <path d="M8 120 C 60 120, 84 98, 108 90 S 168 68, 206 64"
                fill="none" stroke="#e4ddcb" stroke-width="15" stroke-linecap="round" />
              <path class="x-road" d="M8 120 C 60 120, 84 98, 108 90 S 168 68, 206 64"
                fill="none" stroke="#fcfaf6" stroke-width="2.2" stroke-dasharray="7 9" />
              <!-- car drives to the souk -->
              <g class="x-car">
                <g transform="translate(0 -8)">
                  <rect x="-10" y="-6" width="19" height="10" rx="3.5" fill="#34483a" />
                  <rect x="-4" y="-4.5" width="7" height="5" rx="1.5" fill="#f0bb66" />
                </g>
              </g>
              <!-- gate arch -->
              <g transform="translate(176 128)">
                <path d="M-14 0 L-14 -34 A14 15 0 0 1 14 -34 L14 0"
                  fill="rgba(52,72,58,.10)" stroke="#34483a" stroke-width="3" stroke-linecap="round" />
                <path d="M-6 0 L-6 -28 A6 7 0 0 1 6 -28 L6 0"
                  fill="none" stroke="#34483a" stroke-width="2" />
              </g>
              <!-- arriving pin with halo -->
              <g transform="translate(176 62)">
                <circle class="x-ping" r="12" fill="none" stroke="#b95b3f" stroke-width="1.4" />
                <g class="x-pin x-pin-arrive">
                  <path d="M0 0 C-6 -10 -9.5 -14 -9.5 -19 a9.5 9.5 0 1 1 19 0 c0 5 -3.5 9 -9.5 19z" fill="#b95b3f" />
                  <circle cx="0" cy="-19" r="4" fill="#fcfaf6" />
                </g>
              </g>
            </svg>
          </div>
          <h3>{{ t('explainer.googleTitle') }}</h3>
          <p>{{ t('explainer.googleText') }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.explain-card {
  padding: 0;
  overflow: hidden;
}
.explain-art {
  display: grid;
  place-items: center;
  padding: 0.9rem 0.7rem 0.5rem;
  border-bottom: 1px solid var(--line);
  background: var(--paper-light);
}
.explain-art svg {
  width: 100%;
  height: auto;
  display: block;
}
.explain-card h3 {
  margin: 1.05rem 1.15rem 0.3rem;
}
.explain-card p {
  margin: 0 1.15rem 1.25rem;
  color: var(--ink-soft);
}
.x-letter {
  font-family: var(--sans);
  font-size: 9px;
  font-weight: 800;
  fill: #fcfaf6;
  text-anchor: middle;
}

/* --- scene 1: route --- */
.x-line {
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  animation: x-draw 7s ease-in-out infinite;
}
.x-dot {
  offset-path: path('M46 106 C 86 132, 132 44, 176 58');
  offset-distance: 0%;
  opacity: 0;
  animation: x-walk 7s ease-in-out infinite;
}
.x-pin-a { animation: x-drop 7s cubic-bezier(.2, .85, .3, 1.25) infinite; }
.x-pin-b { animation: x-drop 7s cubic-bezier(.2, .85, .3, 1.25) .6s infinite; }
.x-pin {
  opacity: 0;
}
@keyframes x-drop {
  0% { opacity: 0; transform: translateY(-26px); }
  6%, 96% { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(0); }
}
@keyframes x-draw {
  0%, 14% { stroke-dashoffset: 100; }
  48%, 96% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: 0; }
}
@keyframes x-walk {
  0%, 48% { offset-distance: 0%; opacity: 0; }
  54% { opacity: 1; }
  88% { offset-distance: 100%; opacity: 1; }
  92%, 100% { offset-distance: 100%; opacity: 0; }
}

/* --- scene 2: 3D --- */
.x-halo {
  transform-origin: 110px 78px;
  transform-box: fill-box;
  animation: x-pulse 4.5s ease-in-out infinite;
}
.x-bob { animation: x-bob 3s ease-in-out infinite; }
@keyframes x-pulse {
  0%, 100% { transform: scale(0.92); opacity: 0.18; }
  50% { transform: scale(1.05); opacity: 0.55; }
}
@keyframes x-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-7px); }
}

/* --- scene 3: google --- */
.x-road { animation: x-flow 1.4s linear infinite; }
.x-car {
  offset-path: path('M8 120 C 60 120, 84 98, 108 90 S 168 68, 206 64');
  offset-distance: 0%;
  opacity: 0;
  animation: x-drive 6s ease-in-out infinite;
}
.x-ping { animation: x-ping 2.4s ease-out infinite; }
@keyframes x-flow {
  to { stroke-dashoffset: -64; }
}
@keyframes x-drive {
  0% { offset-distance: 0%; opacity: 0; }
  8% { opacity: 1; }
  82% { offset-distance: 100%; opacity: 1; }
  90%, 100% { offset-distance: 100%; opacity: 0; }
}
@keyframes x-ping {
  0% { transform: scale(0.5); opacity: 0.8; }
  70%, 100% { transform: scale(1.6); opacity: 0; }
}

/* reduced motion: freeze each scene in its finished state */
@media (prefers-reduced-motion: reduce) {
  .art *,
  .art {
    animation: none !important;
  }
  .x-line { stroke-dashoffset: 0 !important; }
  .x-pin { opacity: 1 !important; transform: none !important; }
  .x-dot, .x-car { opacity: 1 !important; offset-distance: 100% !important; }
  .x-halo { opacity: 0.4 !important; transform: none !important; }
  .x-ping { opacity: 0 !important; }
}
</style>
