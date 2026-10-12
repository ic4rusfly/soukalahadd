import * as THREE from './map/vendor/three.module.min.js';

const stage = document.getElementById('hero-model-stage');
const canvas = document.getElementById('hero-model');
if (!stage || !canvas) throw new Error('Hero model stage is missing.');

const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
let reducedMotion = motionQuery?.matches ?? false;
let renderer;
let visible = true;
let animationFrame = 0;
let dragging = false;
let pointerX = 0;
let pointerY = 0;

function showFallback(error) {
  console.warn('The decorative 3D hero could not be initialized; showing its vector illustration instead.', error);
  stage.classList.add('is-fallback');
  if (renderer) renderer.dispose();
}

async function buildHeroModel() {
  const response = await fetch('/assets/map/data/souk_local.json');
  if (!response.ok) throw new Error(`Market outline data returned ${response.status}`);
  const polygons = await response.json();

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 2400);
  const viewDirection = new THREE.Vector3(470, 360, 490).normalize();

  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  scene.add(new THREE.HemisphereLight(0xfff7e8, 0x52604a, 2.2));
  const keyLight = new THREE.DirectionalLight(0xffe2b6, 2.7);
  keyLight.position.set(-260, 430, 250);
  scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0xf2bb78, 1.1);
  fillLight.position.set(350, 180, -300);
  scene.add(fillLight);

  const model = new THREE.Group();
  model.rotation.y = -0.35;
  model.rotation.x = 0.09;
  scene.add(model);

  const types = {
    market: { color: 0xb76a50, height: 5.2 },
    building: { color: 0xd1a263, height: 8.6 },
    teal: { color: 0x77846a, height: 3.6 },
    plaza: { color: 0xe7c878, height: 0.55 }
  };

  const materialByType = Object.fromEntries(Object.entries(types).map(([type, style]) => [
    type,
    new THREE.MeshStandardMaterial({ color: style.color, roughness: 0.82, metalness: 0.02 })
  ]));

  function makeShape(ring) {
    const points = ring.map(([x, y]) => new THREE.Vector2(x - 255, 330 - y));
    const shape = new THREE.Shape(points);
    shape.closePath();
    return shape;
  }

  for (const polygon of polygons) {
    const style = types[polygon.c];
    const material = materialByType[polygon.c];
    if (!style || !material || !Array.isArray(polygon.o) || polygon.o.length < 3) continue;

    const shape = makeShape(polygon.o);
    for (const ring of polygon.h || []) shape.holes.push(makeShape(ring));
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: style.height, bevelEnabled: false, curveSegments: 1 });
    geometry.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = 0;
    model.add(mesh);
  }

  model.updateMatrixWorld(true);
  const modelBounds = new THREE.Box3().setFromObject(model);
  const modelSphere = modelBounds.getBoundingSphere(new THREE.Sphere());

  function resize() {
    const width = Math.max(1, canvas.clientWidth);
    const height = Math.max(1, canvas.clientHeight);
    camera.aspect = width / height;
    camera.fov = camera.aspect < 1.1 ? 42 : 38;

    const verticalFov = THREE.MathUtils.degToRad(camera.fov);
    const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * camera.aspect);
    const limitingHalfFov = Math.min(verticalFov, horizontalFov) / 2;
    const distance = (modelSphere.radius / Math.sin(limitingHalfFov)) * 1.12;
    camera.position.copy(modelSphere.center).addScaledVector(viewDirection, distance);
    camera.lookAt(modelSphere.center);
    camera.near = Math.max(0.1, distance - modelSphere.radius * 1.5);
    camera.far = distance + modelSphere.radius * 3;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  stage.addEventListener('pointerdown', (event) => {
    if (event.target !== canvas) return;
    dragging = true;
    pointerX = event.clientX;
    pointerY = event.clientY;
    canvas.setPointerCapture?.(event.pointerId);
    canvas.classList.add('is-dragging');
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const dx = event.clientX - pointerX;
    const dy = event.clientY - pointerY;
    pointerX = event.clientX;
    pointerY = event.clientY;
    model.rotation.y += dx * 0.006;
    model.rotation.x = Math.max(-0.02, Math.min(0.35, model.rotation.x + dy * 0.003));
    if (reducedMotion) renderer.render(scene, camera);
  });
  canvas.addEventListener('pointerup', () => { dragging = false; canvas.classList.remove('is-dragging'); });
  canvas.addEventListener('pointercancel', () => { dragging = false; canvas.classList.remove('is-dragging'); });

  function shouldAnimate() {
    return !reducedMotion && visible && !document.hidden;
  }

  function animate() {
    animationFrame = 0;
    if (!shouldAnimate()) return;
    if (!dragging) model.rotation.y += 0.0018;
    renderer.render(scene, camera);
    animationFrame = window.requestAnimationFrame(animate);
  }

  function syncAnimation() {
    if (shouldAnimate() && !animationFrame) {
      animationFrame = window.requestAnimationFrame(animate);
    } else if (!shouldAnimate() && animationFrame) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncAnimation();
    });
    observer.observe(stage);
  }
  document.addEventListener('visibilitychange', syncAnimation);
  const onMotionPreferenceChange = (event) => {
    reducedMotion = event.matches;
    syncAnimation();
    renderer.render(scene, camera);
  };
  if (motionQuery?.addEventListener) motionQuery.addEventListener('change', onMotionPreferenceChange);
  else motionQuery?.addListener?.(onMotionPreferenceChange);

  renderer.render(scene, camera);
  stage.classList.add('is-ready');
  syncAnimation();
}

buildHeroModel().catch(showFallback);
