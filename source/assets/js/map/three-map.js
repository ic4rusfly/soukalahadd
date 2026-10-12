import * as THREE from './vendor/three.module.min.js';
import { OrbitControls } from './vendor/controls/OrbitControls.js';

async function initializeMap() {
/* ── Data ── */
const local = await (await fetch('/assets/map/data/souk_local.json')).then(r=>r.json());
const W = 510, H = 530; // schematic model bounds in local coordinate units
const COLORS = {
  market:   { color:0xb76a50, h:4.5, label:'Market shed' },
  building: { color:0xd1a263, h:7,   label:'Building' },
  teal:     { color:0x77846a, h:3.5, label:'Annex' },
  plaza:    { color:0xe7c878, h:0.2, label:'Plaza' }
};

/* ── Scene setup ── */
const container = document.getElementById('canvas-wrap');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe7e0d4);
scene.fog = new THREE.FogExp2(0xe7e0d4, 0.0008);

const camera = new THREE.PerspectiveCamera(50, container.clientWidth/container.clientHeight, 1, 5000);
camera.position.set(W*0.6, W*0.9, W*0.8);

const renderer = new THREE.WebGLRenderer({ antialias:true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.maxPolarAngle = Math.PI/2 - 0.02;
controls.minDistance = 30; controls.maxDistance = 1800;
controls.target.set(W/2, 0, H/2);

/* ── Lights ── */
scene.add(new THREE.HemisphereLight(0xffffff, 0x73775b, 0.7));
const sun = new THREE.DirectionalLight(0xffffff, 1.8);
sun.position.set(W*0.8, W*1.2, W*0.5);
sun.castShadow = true;
sun.shadow.mapSize.set(2048,2048);
const sc = sun.shadow.camera;
sc.left=-W; sc.right=W; sc.top=W; sc.bottom=-W; sc.far=W*3;
scene.add(sun);

/* ── Ground ── */
const groundMat = new THREE.MeshStandardMaterial({ color:0xe7ddcb, roughness:0.95 });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(W*1.2, H*1.2), groundMat);
ground.rotation.x = -Math.PI/2;
ground.position.set(W/2, -0.05, H/2);
ground.receiveShadow = true;
scene.add(ground);

/* ── Grid lines (subtle alley guides) ── */
const gridH = new THREE.GridHelper(Math.max(W,H)*1.1, 60, 0xbeb8a9, 0xd6cec0);
gridH.position.set(W/2, 0.01, H/2);
gridH.material.opacity = 0.25; gridH.material.transparent = true;
scene.add(gridH);

/* ── Build polygons ── */
function addPoly(pts, height, color){
  const shape = new THREE.Shape(pts.map(([x,y])=>new THREE.Vector2(x, H-y)));
  const geo = new THREE.ExtrudeGeometry(shape, { depth:height, bevelEnabled:false });
  geo.rotateX(-Math.PI/2);
  geo.scale(1,-1,1);
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness:0.75, metalness:0.05 }));
  mesh.castShadow = true; mesh.receiveShadow = true;
  scene.add(mesh);
}
for(const p of local){
  const cfg = COLORS[p.c];
  if(!cfg) continue;
  addPoly(p.o, cfg.h, cfg.color);
}

/* ══════════════════════════════════════════
   A* PATHFINDING
   ══════════════════════════════════════════ */
const CELL = 3; // model units per grid cell
const COLS = Math.ceil(W/CELL), ROWS = Math.ceil(H/CELL);
const grid = new Uint8Array(COLS*ROWS); // 0=free, 1=blocked

// Rasterize polygons into grid
function rasterizePoly(ring){
  const pts = ring.map(([x,y])=>[x/CELL, (H-y)/CELL]);
  let minR=ROWS, maxR=0, minC=COLS, maxC=0;
  for(const [c,r] of pts){ minR=Math.min(minR,Math.floor(r)); maxR=Math.max(maxR,Math.ceil(r)); minC=Math.min(minC,Math.floor(c)); maxC=Math.max(maxC,Math.ceil(c)); }
  for(let r=minR;r<=maxR;r++) for(let c=minC;c<=maxC;c++){
    if(pointInPoly(c+0.5, r+0.5, pts)) grid[r*COLS+c]=1;
  }
}
function pointInPoly(x,y,poly){
  let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];
    if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi)) inside=!inside;
  }
  return inside;
}
for(const p of local){
  if(p.c==='plaza') continue; // plazas are walkable
  rasterizePoly(p.o);
}

function worldToGrid(wx,wz){ return [Math.floor(wx/CELL), Math.floor((H-wz)/CELL)]; }
function gridToWorld(c,r){ return [c*CELL+CELL/2, H-(r*CELL+CELL/2)]; }
function inGrid(c,r){ return c>=0&&c<COLS&&r>=0&&r<ROWS; }
function walkable(c,r){ return inGrid(c,r)&&grid[r*COLS+c]===0; }

// A* search
function astar(sc,sr,ec,er){
  if(!walkable(sc,sr)||!walkable(ec,er)) return null;
  if(sc===ec&&sr===er) return [[sc,sr]];
  const key=(c,r)=>r*COLS+c;
  const open = new Map(); // key -> {c,r,g,f,parent}
  const closed = new Set();
  const h=(c,r)=>Math.abs(c-ec)+Math.abs(r-er);
  const start = {c:sc,r:sr,g:0,f:h(sc,sr),parent:null};
  open.set(key(sc,sr), start);
  while(open.size>0){
    // find lowest f
    let best=null, bestKey=0;
    for(const [k,n] of open) if(!best||n.f<best.f){ best=n; bestKey=k; }
    open.delete(bestKey);
    if(best.c===ec&&best.r===er){
      const path=[]; let cur=best;
      while(cur){ path.push([cur.c,cur.r]); cur=cur.parent; }
      return path.reverse();
    }
    closed.add(key(best.c,best.r));
    // 8-directional neighbours
    const dirs = [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];
    for(const [dc,dr] of dirs){
      const nc=best.c+dc, nr=best.r+dr;
      if(!inGrid(nc,nr)||closed.has(key(nc,nr))) continue;
      // diagonal: check both adjacent cells are free
      if(dc!==0&&dr!==0){ if(!walkable(best.c+dc,best.r)||!walkable(best.c,best.r+dr)) continue; }
      if(!walkable(nc,nr)) continue;
      const cost = (dc!==0&&dr!==0)?1.414:1;
      const g = best.g+cost;
      const existing = open.get(key(nc,nr));
      if(existing&&g>=existing.g) continue;
      open.set(key(nc,nr), {c:nc,r:nr,g,f:g+h(nc,nr),parent:best});
    }
  }
  return null; // no path
}

/* ══════════════════════════════════════════
   NAVIGATION UI
   ══════════════════════════════════════════ */
let mode = null; // 'start' | 'end' | null
let startMarker = null, endMarker = null;
let pathLine = null;
const statusEl = document.getElementById('itin-status');
const modeEl = document.getElementById('mode-indicator');
let statusKey = 'map.statusInitial';
let statusValues = {};
function showStatus(key, values = {}) {
  statusKey = key;
  statusValues = values;
  statusEl.textContent = window.mapT(key).replace(/\{([^}]+)\}/g, (_, name) => values[name] ?? `{${name}}`);
}
window.addEventListener('souk-map-language-change', () => {
  showStatus(statusKey, statusValues);
  if (mode) modeEl.textContent = window.mapT(mode === 'start' ? 'map.modeStart' : 'map.modeEnd');
});

function setMode(m){
  mode = m;
  modeEl.className = m ? (m==='start'?'start-mode':'end-mode') : '';
  modeEl.style.display = m ? 'block' : 'none';
  modeEl.textContent = window.mapT(m==='start' ? 'map.modeStart' : 'map.modeEnd');
}

document.getElementById('btnSetStart').onclick = ()=> setMode('start');
document.getElementById('btnSetEnd').onclick = ()=> setMode('end');
document.getElementById('btnClear').onclick = ()=>{
  if(startMarker){ scene.remove(startMarker); startMarker=null; }
  if(endMarker){ scene.remove(endMarker); endMarker=null; }
  if(pathLine){ scene.remove(pathLine); pathLine=null; }
  setMode(null);
  showStatus('map.statusInitial');
  statusEl.className = '';
};

document.getElementById('btnFindPath').onclick = ()=>{
  if(!startMarker||!endMarker){
    showStatus('map.statusMissingEndpoints');
    statusEl.className = 'active'; return;
  }
  const [sc,sr] = worldToGrid(startMarker.position.x, startMarker.position.z);
  const [ec,er] = worldToGrid(endMarker.position.x, endMarker.position.z);
  // snap to nearest walkable
  function snap(c,r){
    if(walkable(c,r)) return [c,r];
    for(let rad=1;rad<30;rad++) for(let dc=-rad;dc<=rad;dc++) for(let dr=-rad;dr<=rad;dr++){
      if(walkable(c+dc,r+dr)) return [c+dc,r+dr];
    }
    return null;
  }
  const s = snap(sc,sr), e = snap(ec,er);
  if(!s||!e){ showStatus('map.statusNoWalkable'); statusEl.className='active'; return; }
  const path = astar(s[0],s[1],e[0],e[1]);
  if(!path||path.length<2){
    showStatus('map.statusNoPath'); statusEl.className='active'; return;
  }
  // Simplify path (Douglas-Peucker lite)
  const simp = simplify(path, 2.0);
  // Build 3D line
  if(pathLine) scene.remove(pathLine);
  const pts = simp.map(([c,r])=>{ const [wx,wz]=gridToWorld(c,r); return new THREE.Vector3(wx,1.2,wz); });
  const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
  pathLine = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color:0xf0bb66, linewidth:2 }));
  scene.add(pathLine);
  // Also add a tube for visibility
  const tubeGeo = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.5),
    Math.max(pts.length*4, 64), 0.6, 6, false
  );
  const tube = new THREE.Mesh(tubeGeo, new THREE.MeshStandardMaterial({ color:0xf0bb66, emissive:0x98723c, roughness:0.4 }));
  pathLine.add(tube);

  const dist = pathLength(simp) * CELL;
  showStatus('map.statusPathFound', { distance: Math.round(dist), points: simp.length });
  statusEl.className = 'active';
  setMode(null);
};

function simplify(path, tol){
  if(path.length<=2) return path;
  let maxD=0, idx=0;
  const first=path[0], last=path[path.length-1];
  for(let i=1;i<path.length-1;i++){
    const d = perpDist(path[i], first, last);
    if(d>maxD){ maxD=d; idx=i; }
  }
  if(maxD>tol) return [...simplify(path.slice(0,idx+1),tol), ...simplify(path.slice(idx),tol)];
  return [first, last];
}
function perpDist(p,a,b){
  const dx=b[0]-a[0], dy=b[1]-a[1], len2=dx*dx+dy*dy;
  if(len2===0) return Math.hypot(p[0]-a[0],p[1]-a[1]);
  return Math.abs(dy*p[0]-dx*p[1]+b[0]*a[1]-b[1]*a[0])/Math.sqrt(len2);
}
function pathLength(pts){ let d=0; for(let i=1;i<pts.length;i++) d+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); return d; }

/* ── Raycaster for ground clicks ── */
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
renderer.domElement.addEventListener('click', (e)=>{
  if(!mode) return;
  const rect = renderer.domElement.getBoundingClientRect();
  mouse.x = ((e.clientX-rect.left)/rect.width)*2-1;
  mouse.y = -((e.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(mouse, camera);
  // intersect ground plane y=0
  const planeNormal = new THREE.Vector3(0,1,0);
  const planePoint = new THREE.Vector3(0,0,0);
  const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(planeNormal, planePoint);
  const hit = new THREE.Vector3();
  raycaster.ray.intersectPlane(plane, hit);
  if(!hit) return;
  if(hit.x<0||hit.x>W||hit.z<0||hit.z>H) return;

  const isStart = mode==='start';
  const marker = new THREE.Mesh(
    new THREE.ConeGeometry(2.5, 7, 8),
    new THREE.MeshStandardMaterial({ color: isStart?0x617858:0xb95b3f, emissive: isStart?0x34483a:0x793722 })
  );
  marker.position.set(hit.x, 3.5, hit.z);
  marker.castShadow = true;
  scene.add(marker);
  // base ring
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(4, 0.5, 8, 24),
    new THREE.MeshStandardMaterial({ color: isStart?0x617858:0xb95b3f })
  );
  ring.rotation.x = -Math.PI/2; ring.position.set(hit.x, 0.3, hit.z);
  marker.add(ring);
  if(isStart){
    if(startMarker) scene.remove(startMarker);
    startMarker = marker;
    showStatus('map.statusStartPlaced');
  } else {
    if(endMarker) scene.remove(endMarker);
    endMarker = marker;
    showStatus('map.statusEndPlaced');
  }
  statusEl.className = 'active';
  setMode(null);
});

/* ── Animate only while the 3D view is active ── */
let animationRunning = window.__soukMapView === '3d';
function onResize(){
  const width = container.clientWidth;
  const height = container.clientHeight;
  if (!width || !height) return;
  camera.aspect = width/height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}
function animate(){
  if (!animationRunning) return;
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
addEventListener('resize', onResize);
window.addEventListener('souk-map-view-change', (event) => {
  animationRunning = event.detail?.view === '3d';
  if (animationRunning) {
    onResize();
    requestAnimationFrame(animate);
  }
});
animate();
}

let initialization;
function startMap() {
  if (initialization) return initialization;
  initialization = initializeMap().catch((error) => {
    console.warn('3D map initialization failed; keeping the SVG vector plan available.', error);
    document.getElementById('canvas-wrap').hidden = true;
    document.getElementById('plan-view').hidden = false;
    document.getElementById('map-fallback').hidden = false;
    document.getElementById('itin-panel').hidden = true;
    document.getElementById('show-3d').disabled = true;
    document.getElementById('show-3d').setAttribute('aria-pressed', 'false');
    document.getElementById('show-2d').setAttribute('aria-pressed', 'true');
  });
  return initialization;
}

window.addEventListener('souk-map-view-change', (event) => {
  if (event.detail?.view === '3d') startMap();
});
if (window.__soukMapView === '3d') startMap();
