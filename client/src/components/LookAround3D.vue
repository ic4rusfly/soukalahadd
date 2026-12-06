<script setup>
/**
 * "Look around" — a Three.js isometric view of the market plan.
 *
 * - Extrudes the 217 plan polygons into blocks (old site's palette/heights),
 *   draws alleys as ribbons, numbered gate discs and emoji POI sprites.
 * - Loads lazily in onMounted (SSR renders only the placeholder/poster),
 *   so prerendered pages stay deterministic.
 * - Honours showLayers (alleys/pois/gates) like the 2D map; click a marker
 *   → emit('select') for the parent to render its info card.
 */
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import { loadMapData } from '../lib/mapData.js';
import { emojiOf } from '~shared/categories.js';

const { t } = useI18n();

const props = defineProps({
  showLayers: { type: Object, default: null },
  autoRotate: { type: Boolean, default: true },
  route: { type: Object, default: null }, // { coords: [[lat,lon],…] } — A→B itinerary
});
const emit = defineEmits(['select', 'unsupported', 'ready']);

const host = ref(null);
const failed = ref(false);

let renderer = null;
let scene = null;
let camera = null;
let controls = null;
let raf = 0;
let resizeObs = null;
let disposables = [];
let alleyGroup = null;
let gateGroup = null;
let poiGroup = null;
let labelGroup = null;
let routeGroup = null;
let project = null;
let raycaster = null;
let pointerDown = null;
let destroyed = false;

/* Old site's palette (three-map.js) */
const CLASS_CFG = {
  market: { color: 0xb76a50, h: 4.5 },
  building: { color: 0xd1a263, h: 7 },
  teal: { color: 0x77846a, h: 3.5 },
  plaza: { color: 0xe7c878, h: 0.2 },
};

function track(obj) {
  disposables.push(obj);
  return obj;
}

function canvasTexture(draw, size = 64) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const tex = track(new THREE.CanvasTexture(c));
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

let THREE = null;

function makeGateSprite(n) {
  const tex = canvasTexture((ctx, s) => {
    ctx.clearRect(0, 0, s, s);
    ctx.beginPath();
    ctx.arc(s / 2, s / 2, s * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = '#22352b';
    ctx.fill();
    ctx.lineWidth = s * 0.07;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(s * 0.42)}px "Hanken Grotesk", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(n), s / 2, s / 2 + s * 0.02);
  });
  const mat = track(new THREE.SpriteMaterial({ map: tex, depthTest: true, transparent: true }));
  return new THREE.Sprite(mat);
}

function makePoiSprite(cat) {
  const tex = canvasTexture((ctx, s) => {
    ctx.clearRect(0, 0, s, s);
    ctx.font = `${Math.round(s * 0.62)}px "Noto Color Emoji", "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(emojiOf(cat), s / 2, s / 2 + s * 0.04);
  });
  const mat = track(new THREE.SpriteMaterial({ map: tex, depthTest: true, transparent: true }));
  return new THREE.Sprite(mat);
}

/** Interior name labels (soukmap capture): alleys italic, squares serif-ish. */
function makeNameSprite(text, kind) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.font = kind === 'square' ? '700 46px "Hanken Grotesk", sans-serif' : 'italic 600 34px "Hanken Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 10;
  ctx.strokeStyle = 'rgba(252,250,246,0.94)';
  ctx.strokeText(text, 256, 64);
  ctx.fillStyle = kind === 'square' ? '#5b5344' : '#8a8172';
  ctx.fillText(text, 256, 64);
  const tex = track(new THREE.CanvasTexture(c));
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = track(new THREE.SpriteMaterial({ map: tex, depthTest: true, transparent: true }));
  const spr = new THREE.Sprite(mat);
  const w = Math.min(34, 10 + text.length * (kind === 'square' ? 1.5 : 1.25));
  spr.scale.set(w, w / 4, 1); // canvas is 4:1 — keep the text undistorted
  return spr;
}

/** lat/lon → local metres; north = −z (so default camera looks north). */
function makeProjector(center) {
  const kx = 111320 * Math.cos((center[0] * Math.PI) / 180);
  const ky = 111320;
  return ([lat, lon]) => [(lon - center[1]) * kx, -(lat - center[0]) * ky];
}

function shapeFromRing(ring, project) {
  const shape = new THREE.Shape();
  ring.forEach(([lon, lat], i) => {
    const [x, z] = project([lat, lon]);
    // shape space (x, y) → world (x, height, −y) after rotateX(−π/2);
    // using y = −z gives y = +north → consistent.
    if (i === 0) shape.moveTo(x, -z);
    else shape.lineTo(x, -z);
  });
  shape.closePath();
  return shape;
}

/** Flat ribbons for alleys/streets (one merged geometry per kind). */
function ribbonGeometry(ways, project, predicate, width) {
  const pos = [];
  const idx = [];
  let v = 0;
  for (const w of ways) {
    if (!predicate(w)) continue;
    const pts = w.g;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, z1] = project(pts[i]);
      const [x2, z2] = project(pts[i + 1]);
      let dx = x2 - x1;
      let dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      if (len < 0.01) continue;
      dx /= len;
      dz /= len;
      const px = -dz * width * 0.5;
      const pz = dx * width * 0.5;
      const y = 0.08;
      pos.push(x1 + px, y, z1 + pz, x1 - px, y, z1 - pz, x2 + px, y, z2 + pz, x2 - px, y, z2 - pz);
      idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
      v += 4;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

async function init() {
  if (!host.value || destroyed) return;
  THREE = await import('three');
  const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');
  const { mergeGeometries } = await import('three/examples/jsm/utils/BufferGeometryUtils.js');
  if (destroyed || !host.value) return;

  const { json } = await loadMapData();
  if (destroyed || !host.value) return;

  const container = host.value;
  const w = container.clientWidth || 640;
  const h = container.clientHeight || 420;

  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (e) {
    failed.value = true;
    emit('unsupported');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);
  renderer.domElement.style.touchAction = 'none';
  renderer.domElement.style.display = 'block';

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe7e0d4);
  scene.fog = new THREE.FogExp2(0xe7e0d4, 0.0009);

  camera = new THREE.PerspectiveCamera(50, w / h, 1, 6000);
  camera.position.set(260, 340, 330);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = Math.PI / 2 - 0.03;
  controls.minDistance = 60;
  controls.maxDistance = 1600;
  controls.target.set(0, 0, 0);
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  controls.autoRotate = props.autoRotate && !reduceMotion;
  controls.autoRotateSpeed = 0.5;
  controls.addEventListener('start', () => {
    controls.autoRotate = false;
  });

  /* Lights */
  scene.add(new THREE.HemisphereLight(0xffffff, 0x73775b, 0.75));
  const sun = new THREE.DirectionalLight(0xffffff, 1.7);
  sun.position.set(260, 420, 180);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  const sc = sun.shadow.camera;
  sc.left = -420;
  sc.right = 420;
  sc.top = 420;
  sc.bottom = -420;
  sc.far = 1400;
  scene.add(sun);

  project = makeProjector(json.center);

  /* Ground */
  const groundMat = track(new THREE.MeshStandardMaterial({ color: 0xe7ddcb, roughness: 0.95 }));
  const ground = new THREE.Mesh(track(new THREE.PlaneGeometry(1400, 1400)), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.06;
  ground.receiveShadow = true;
  scene.add(ground);

  /* Alleys + streets as ribbons */
  alleyGroup = new THREE.Group();
  const isStreet = (wk) => wk.t === 'street' || wk.src === 'street';
  const streetGeo = ribbonGeometry(json.ways, project, isStreet, 6.5);
  const pathGeo = ribbonGeometry(json.ways, project, (wk) => !isStreet(wk), 3.4);
  const streetMesh = new THREE.Mesh(
    track(streetGeo),
    track(new THREE.MeshStandardMaterial({ color: 0xcfc4ad, roughness: 1 })),
  );
  const pathMesh = new THREE.Mesh(
    track(pathGeo),
    track(new THREE.MeshStandardMaterial({ color: 0xf6f1e4, roughness: 1 })),
  );
  streetMesh.receiveShadow = true;
  pathMesh.receiveShadow = true;
  alleyGroup.add(streetMesh, pathMesh);
  scene.add(alleyGroup);

  /* Blocks — merged per class */
  const byClass = new Map();
  for (const f of json.polygons.features) {
    const cls = f.properties?.class || 'market';
    if (!CLASS_CFG[cls]) continue;
    const rings =
      f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map((c) => c[0]);
    for (const ring of rings) {
      if (!Array.isArray(ring) || ring.length < 3) continue;
      const shape = shapeFromRing(ring, project);
      let geo;
      try {
        geo = new THREE.ExtrudeGeometry(shape, { depth: CLASS_CFG[cls].h, bevelEnabled: false });
      } catch {
        continue;
      }
      geo.rotateX(-Math.PI / 2);
      if (!byClass.has(cls)) byClass.set(cls, []);
      byClass.get(cls).push(track(geo));
    }
  }
  const edgeGeos = [];
  for (const [cls, geos] of byClass) {
    const merged = geos.length === 1 ? geos[0] : track(mergeGeometries(geos, false));
    if (geos.length > 1) geos.forEach((g) => g.dispose());
    const mesh = new THREE.Mesh(
      merged,
      track(
        new THREE.MeshStandardMaterial({
          color: CLASS_CFG[cls].color,
          roughness: 0.78,
          metalness: 0.04,
        }),
      ),
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.blockClass = cls;
    scene.add(mesh);
    const edges = new THREE.EdgesGeometry(merged, 25);
    edgeGeos.push(edges);
  }
  if (edgeGeos.length) {
    const mergedEdges = edgeGeos.length === 1 ? edgeGeos[0] : track(mergeGeometries(edgeGeos, false));
    if (edgeGeos.length > 1) edgeGeos.forEach((g) => g.dispose());
    const line = new THREE.LineSegments(
      mergedEdges,
      track(new THREE.LineBasicMaterial({ color: 0x5c5344, transparent: true, opacity: 0.55 })),
    );
    scene.add(line);
  }

  /* Markers */
  gateGroup = new THREE.Group();
  poiGroup = new THREE.Group();
  const pickables = [];
  const gateScale = 9;
  const poiScale = 8;

  for (const g of json.gates) {
    const [x, z] = project([g.lat, g.lng]);
    const spr = makeGateSprite(g.n);
    spr.scale.set(gateScale, gateScale, 1);
    spr.position.set(x, gateScale * 0.75, z);
    spr.userData = { kind: 'gate', data: g };
    gateGroup.add(spr);
    pickables.push(spr);
  }
  for (const p of json.pois) {
    if (p.cat === 'gate') continue;
    const [x, z] = project([p.lat, p.lon]);
    const spr = makePoiSprite(p.cat);
    spr.scale.set(poiScale, poiScale, 1);
    spr.position.set(x, poiScale * 0.7, z);
    spr.userData = { kind: 'poi', data: p };
    poiGroup.add(spr);
    pickables.push(spr);
  }
  scene.add(gateGroup, poiGroup);

  /* Interior names (soukmap capture) floating above the alleys */
  labelGroup = new THREE.Group();
  for (const l of json.labels || []) {
    if (l.kind !== 'alley' && l.kind !== 'square') continue;
    const [x, z] = project([l.lat, l.lon]);
    const spr = makeNameSprite(l.name, l.kind);
    spr.position.set(x, l.kind === 'square' ? 6 : 4.6, z);
    labelGroup.add(spr);
  }
  scene.add(labelGroup);

  /* Click → select (ignore drags) */
  raycaster = new THREE.Raycaster();
  const onDown = (e) => {
    pointerDown = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e) => {
    if (!pointerDown) return;
    const moved = Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y);
    pointerDown = null;
    if (moved > 6) return;
    const rect = renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1,
    );
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(pickables, false);
    if (hits.length) emit('select', { kind: hits[0].object.userData.kind, data: hits[0].object.userData.data });
  };
  renderer.domElement.addEventListener('pointerdown', onDown);
  renderer.domElement.addEventListener('pointerup', onUp);
  disposables.push({ dispose: () => {
    renderer?.domElement?.removeEventListener('pointerdown', onDown);
    renderer?.domElement?.removeEventListener('pointerup', onUp);
  } });

  /* Resize */
  resizeObs = new ResizeObserver(() => {
    if (!renderer || !camera) return;
    const cw = container.clientWidth;
    const ch = container.clientHeight;
    if (cw < 2 || ch < 2) return;
    camera.aspect = cw / ch;
    camera.updateProjectionMatrix();
    renderer.setSize(cw, ch);
  });
  resizeObs.observe(container);

  /* Animate */
  const tick = () => {
    if (destroyed) return;
    raf = requestAnimationFrame(tick);
    controls.update();
    renderer.render(scene, camera);
  };
  tick();
  applyLayers();
  drawRoute3d(props.route?.coords);
  emit('ready');
}

function applyLayers() {
  const s = props.showLayers || { alleys: true, pois: true, gates: true, labels: true };
  if (alleyGroup) alleyGroup.visible = s.alleys !== false;
  if (gateGroup) gateGroup.visible = s.gates !== false;
  if (poiGroup) poiGroup.visible = s.pois !== false;
  if (labelGroup) labelGroup.visible = s.labels !== false;
}

/** A→B itinerary floating above the alleys: terracotta ribbon + endpoints. */
function drawRoute3d(coords) {
  if (routeGroup) {
    routeGroup.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose();
    });
    scene.remove(routeGroup);
    routeGroup = null;
  }
  if (!coords || coords.length < 2 || !THREE || !scene || !project) return;
  routeGroup = new THREE.Group();

  const pos = [];
  const idx = [];
  let v = 0;
  const w = 2.2;
  const y = 2.4;
  for (let i = 0; i < coords.length - 1; i++) {
    const [x1, z1] = project(coords[i]);
    const [x2, z2] = project(coords[i + 1]);
    let dx = x2 - x1;
    let dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < 0.01) continue;
    dx /= len;
    dz /= len;
    const px = -dz * w * 0.5;
    const pz = dx * w * 0.5;
    pos.push(x1 + px, y, z1 + pz, x1 - px, y, z1 - pz, x2 + px, y, z2 + pz, x2 - px, y, z2 - pz);
    idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
    v += 4;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xb95b3f,
    transparent: true,
    opacity: 0.96,
    side: THREE.DoubleSide,
  });
  routeGroup.add(new THREE.Mesh(geo, mat));

  const pinMat = (color) => new THREE.MeshBasicMaterial({ color });
  const mkPin = (c, color) => {
    const [x, z] = project(c);
    const pin = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 16, 10), pinMat(color));
    stem.position.set(x, 8, z);
    const head = new THREE.Mesh(new THREE.SphereGeometry(3.2, 14, 12), pinMat(color));
    head.position.set(x, 17.5, z);
    pin.add(stem, head);
    return pin;
  };
  routeGroup.add(mkPin(coords[0], 0x34483a));
  routeGroup.add(mkPin(coords[coords.length - 1], 0xb95b3f));

  scene.add(routeGroup);
}

watch(() => props.route, (r) => drawRoute3d(r?.coords), { deep: true });

watch(() => props.showLayers, applyLayers, { deep: true, immediate: true });

onMounted(() => {
  init().catch((err) => {
    console.error('[3d]', err);
    failed.value = true;
    emit('unsupported');
  });
});

onBeforeUnmount(() => {
  destroyed = true;
  cancelAnimationFrame(raf);
  resizeObs?.disconnect();
  try {
    controls?.dispose();
  } catch { /* ignore */ }
  for (const d of disposables) {
    try {
      d?.dispose?.();
    } catch { /* ignore */ }
  }
  disposables = [];
  try {
    renderer?.dispose();
    renderer?.domElement?.remove();
  } catch { /* ignore */ }
  renderer = null;
  scene = null;
});

defineExpose({ failed });
</script>

<template>
  <div ref="host" class="look-3d" role="application" aria-label="3D view of the market layout">
    <p v-if="failed" class="look-3d-fallback">{{ t('map.webglFallback') }}</p>
  </div>
</template>

<style scoped>
.look-3d {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: #e7e0d4;
}
.look-3d :deep(canvas) {
  width: 100%;
  height: 100%;
}
.look-3d-fallback {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  text-align: center;
  padding: 2rem;
  color: var(--ink-soft);
  margin: 0;
}
</style>
