<script setup>
/**
 * SoukHero3D — the home-page hero: the 3D model of the map.
 *
 * A faithful port of the Souk Al Ahed Map client's 3D scene (the recovered
 * build in /soukmap): the same fifteen zone rings and the app's own zone
 * colors (soukmap/data/zone-style.json), the real gates, an fov-37 camera
 * like the original — slowly rotating as a hero illustration.
 */
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import zoneStyle from '../../../soukmap/data/zone-style.json';
import gates from '../data/gates.json';

const { t } = useI18n();
const emit = defineEmits(['unsupported']);
const host = ref(null);
let cleanup = null;

onMounted(async () => {
  const el = host.value;
  if (!el) return;

  let THREE;
  try {
    THREE = await import('three');
  } catch {
    emit('unsupported');
    return;
  }
  const probe = document.createElement('canvas');
  if (!(window.WebGLRenderingContext && (probe.getContext('webgl2') || probe.getContext('webgl')))) {
    emit('unsupported');
    return;
  }

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(el.clientWidth || 600, el.clientHeight || 450);
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xf3ede0, 620, 1500);

  const camera = new THREE.PerspectiveCamera(37, (el.clientWidth || 4) / (el.clientHeight || 3), 1, 2400);
  camera.position.set(0, 520, 560);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xfff6e5, 0xb3a78e, 1.3));
  const sun = new THREE.DirectionalLight(0xffffff, 1.05);
  sun.position.set(220, 380, 140);
  scene.add(sun);

  const world = new THREE.Group();
  scene.add(world);

  /* lat/lng → plan metres (same projection family as the map client) */
  const LAT0 = 30.4126;
  const LON0 = -9.5797;
  const KX = 96180; // metres per degree of longitude at this latitude
  const KY = 110540;
  const px = (lon) => (lon - LON0) * KX;
  const pz = (lat) => (LAT0 - lat) * KY;

  /* ground disc */
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(720, 48),
    new THREE.MeshLambertMaterial({ color: 0xe9e2d2 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.5;
  world.add(ground);

  /* the app's zones — its own rings and palette, extruded */
  const places = zoneStyle.projectPlaces || [];
  places.forEach((z, i) => {
    const ring = z.rings?.[0];
    if (!ring || ring.length < 3) return;
    const shape = new THREE.Shape(ring.map(([lat, lon]) => new THREE.Vector2(px(lon), pz(lat))));
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 7 + (i % 4) * 3.5,
      bevelEnabled: false,
    });
    const mesh = new THREE.Mesh(
      geo,
      new THREE.MeshLambertMaterial({ color: new THREE.Color(z.color || '#cbbfa8') }),
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.2 + (i % 3) * 0.06;
    world.add(mesh);
  });

  /* gates — numbered terracotta discs floating over their real spots */
  const disc = (n) => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d');
    ctx.beginPath();
    ctx.arc(32, 32, 26, 0, Math.PI * 2);
    ctx.fillStyle = '#b95b3f';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#f7f4ed';
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 26px "Hanken Grotesk", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(n), 32, 33);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    spr.scale.set(30, 30, 1);
    return spr;
  };
  for (const g of gates.gates || []) {
    const spr = disc(g.n);
    spr.position.set(px(g.lng), 26, pz(g.lat));
    world.add(spr);
  }

  /* slow rotation — one full turn in about a minute */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el2 = renderer.domElement;
  let raf = 0;
  const t0 = performance.now();
  const render = () => renderer.render(scene, camera);
  const tick = (now) => {
    world.rotation.y = ((now - t0) / 1000) * 0.1;
    render();
    raf = requestAnimationFrame(tick);
  };
  if (reduce) render();
  else raf = requestAnimationFrame(tick);

  const onResize = () => {
    const w = el.clientWidth;
    const h = el.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    render();
  };
  const ro = new ResizeObserver(onResize);
  ro.observe(el);

  cleanup = () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (o.material.map) o.material.map.dispose();
        o.material.dispose();
      }
    });
    renderer.dispose();
    el2.remove();
  };
});

onBeforeUnmount(() => cleanup?.());
</script>

<template>
  <div ref="host" class="souk-hero3d" role="img" :aria-label="t('hero.model3dAria')" />
</template>

<style scoped>
.souk-hero3d {
  position: absolute;
  inset: 0;
}
.souk-hero3d :deep(canvas) {
  width: 100% !important;
  height: 100% !important;
  display: block;
}
</style>
