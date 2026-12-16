/**
 * Shared walking-routing engine for Souk El Had.
 * Isomorphic: used by the Express API, the prerenderer and the Vue client.
 *
 * Graph is built from OSM foot paths + perimeter streets (see data/raw/).
 * Junctions snap by exact coordinate equality (OSM ways share node coords).
 * Heuristic: A* with haversine distance. Instructions: bearing deltas.
 */

const R = 6371000; // earth radius, metres
const toRad = (d) => (d * Math.PI) / 180;
const toDeg = (r) => (r * 180) / Math.PI;

/** Haversine distance in metres. */
export function haversine(a, b) {
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const la1 = toRad(a[0]);
  const la2 = toRad(b[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Initial bearing from a to b, degrees 0..360 (0 = north). */
export function bearing(a, b) {
  const la1 = toRad(a[0]);
  const la2 = toRad(b[0]);
  const dLon = toRad(b[1] - a[1]);
  const y = Math.sin(dLon) * Math.cos(la2);
  const x = Math.cos(la1) * Math.sin(la2) - Math.sin(la1) * Math.cos(la2) * Math.cos(dLon);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

/** Signed angle difference b - a, normalised to (-180, 180]. */
function angleDelta(a, b) {
  let d = (b - a) % 360;
  if (d > 180) d -= 360;
  if (d <= -180) d += 360;
  return d;
}

const key = (lat, lon) => `${lat.toFixed(7)},${lon.toFixed(7)}`;

/**
 * Build a routing graph from way descriptors.
 * @param {Array<{id:number, t:string, name?:string, g:Array<[number,number]>, oneway?:number, private?:number}>} ways
 * @returns {{nodes: Map<string,{lat:number,lon:number}>, adj: Map<string,Array<{to:string,d:number,name?:string,t:string,oneway?:boolean}>>, ways: Array}}
 */
export function buildGraph(ways) {
  const nodes = new Map();
  const adj = new Map();
  const addNode = (lat, lon) => {
    const k = key(lat, lon);
    if (!nodes.has(k)) nodes.set(k, { lat, lon });
    if (!adj.has(k)) adj.set(k, []);
    return k;
  };
  const addEdge = (from, to, d, meta) => {
    adj.get(from).push({ to, d, ...meta });
    adj.get(to).push({ to: from, d, ...meta }); // walking: bidirectional even for oneway streets
  };

  for (const way of ways) {
    if (way.private) continue; // skip private service roads
    const g = way.g;
    if (!g || g.length < 2) continue;
    const meta = { name: way.name, t: way.t };
    for (let i = 0; i < g.length - 1; i++) {
      const a = addNode(g[i][0], g[i][1]);
      const b = addNode(g[i + 1][0], g[i + 1][1]);
      if (a === b) continue;
      const d = haversine(g[i], g[i + 1]);
      // avoid duplicating an identical edge
      if (!adj.get(a).some((e) => e.to === b)) addEdge(a, b, d, meta);
    }
  }
  bridgeComponents({ nodes, adj });
  return { nodes, adj };
}

/**
 * Merge disconnected fragments by linking each to the nearest other component
 * (up to maxBridge metres). OSM footway gaps otherwise strand whole gates.
 */
export function bridgeComponents(graph, maxBridge = 160) {
  const compOf = new Map();
  let comps = [];
  for (const k of graph.nodes.keys()) {
    if (compOf.has(k)) continue;
    const idx = comps.length;
    const stack = [k];
    const comp = [];
    compOf.set(k, idx);
    while (stack.length) {
      const c = stack.pop();
      comp.push(c);
      for (const e of graph.adj.get(c) || []) {
        if (!compOf.has(e.to)) {
          compOf.set(e.to, idx);
          stack.push(e.to);
        }
      }
    }
    comps.push(comp);
  }
  if (comps.length <= 1) return 0;

  let bridges = 0;
  // Repeatedly merge the closest pair of components until one remains.
  for (;;) {
    let best = null;
    for (let i = 0; i < comps.length; i++) {
      for (let j = i + 1; j < comps.length; j++) {
        for (const ka of comps[i]) {
          const na = graph.nodes.get(ka);
          for (const kb of comps[j]) {
            const nb = graph.nodes.get(kb);
            const d = haversine([na.lat, na.lon], [nb.lat, nb.lon]);
            if (d <= maxBridge && (!best || d < best.d)) best = { i, j, ka, kb, d };
          }
        }
      }
    }
    if (!best) break;
    const meta = { name: null, t: 'path', bridge: true };
    graph.adj.get(best.ka).push({ to: best.kb, d: best.d, ...meta });
    graph.adj.get(best.kb).push({ to: best.ka, d: best.d, ...meta });
    // absorb j into i
    comps[best.i] = comps[best.i].concat(comps[best.j]);
    comps.splice(best.j, 1);
    bridges++;
    if (comps.length === 1) break;
  }
  return bridges;
}

/** Nearest graph node to [lat,lon]; returns {k, d} or null. */
export function snap(graph, point, maxM = 400) {
  let best = null;
  let bestD = Infinity;
  const [lat, lon] = point;
  for (const [k, n] of graph.nodes) {
    const d = haversine(point, [n.lat, n.lon]);
    if (d < bestD) {
      bestD = d;
      best = k;
    }
  }
  if (!best || bestD > maxM) return null;
  return { k: best, d: bestD };
}

/**
 * A* shortest path between two graph node keys.
 * @returns {Array<string>|null} node key sequence
 */
export function astar(graph, startK, endK) {
  const end = graph.nodes.get(endK);
  const h = (k) => {
    const n = graph.nodes.get(k);
    return haversine([n.lat, n.lon], [end.lat, end.lon]);
  };
  const gScore = new Map([[startK, 0]]);
  const fScore = new Map([[startK, h(startK)]]);
  const cameFrom = new Map();
  const open = new Set([startK]);
  const closed = new Set();

  while (open.size) {
    let current = null;
    let bestF = Infinity;
    for (const k of open) {
      const f = fScore.get(k) ?? Infinity;
      if (f < bestF) {
        bestF = f;
        current = k;
      }
    }
    if (current === endK) {
      const path = [current];
      while (cameFrom.has(current)) {
        current = cameFrom.get(current);
        path.unshift(current);
      }
      return path;
    }
    open.delete(current);
    closed.add(current);
    for (const e of graph.adj.get(current) || []) {
      if (closed.has(e.to)) continue;
      const tentative = (gScore.get(current) ?? Infinity) + e.d;
      if (tentative < (gScore.get(e.to) ?? Infinity)) {
        cameFrom.set(e.to, current);
        gScore.set(e.to, tentative);
        fScore.set(e.to, tentative + h(e.to));
        open.add(e.to);
      }
    }
  }
  return null;
}

const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const compass = (deg) => COMPASS[Math.round(((deg % 360) + 360) % 360 / 45) % 8];

/** Relative significance of a manoeuvre (for micro-segment merging). */
function turnRank(type) {
  return { arrive: 5, uturn: 4, sharp_left: 4, sharp_right: 4, left: 3, right: 3, slight_left: 2, slight_right: 2, depart: 1, continue: 0, straight: 0 }[type] ?? 0;
}

/**
 * Turn instruction from a bearing change.
 * @returns {'straight'|'slight_left'|'left'|'sharp_left'|'slight_right'|'right'|'sharp_right'|'uturn'}
 */
export function turnType(delta) {
  const a = Math.abs(delta);
  if (a < 20) return 'straight';
  if (a < 55) return delta < 0 ? 'slight_left' : 'slight_right';
  if (a < 120) return delta < 0 ? 'left' : 'right';
  if (a < 160) return delta < 0 ? 'sharp_left' : 'sharp_right';
  return 'uturn';
}

/** Walking speed inside the covered souk is slower than open street. */
const SPEED = { path: 1.05, pedestrian: 1.1, footway: 1.15, default: 1.25 };

/**
 * Turn a node-key path into a full route:
 * { coords, distance, duration, steps: [{type, street, distance, duration, bearing, at}] }
 */
export function buildRoute(graph, pathKeys, { lang = 'en' } = {}) {
  const pts = pathKeys.map((k) => {
    const n = graph.nodes.get(k);
    return [n.lat, n.lon];
  });
  const steps = [];
  let total = 0;
  let duration = 0;

  // First step: depart
  let segDist = 0;
  let segDur = 0;
  let lastBearing = bearing(pts[0], pts[1] || pts[0]);
  let street = edgeNameBetween(graph, pathKeys[0], pathKeys[1]);

  const pushStep = (type, at, dist, dur, brg, name) => {
    steps.push({ type, street: name ?? null, distance: Math.round(dist), duration: Math.round(dur), bearing: Math.round(brg), at });
  };

  pushStep('depart', 0, 0, 0, lastBearing, street);

  for (let i = 1; i < pathKeys.length - 1; i++) {
    const inB = bearing(pts[i - 1], pts[i]);
    const outB = bearing(pts[i], pts[i + 1]);
    const delta = angleDelta(inB, outB);
    const nextStreet = edgeNameBetween(graph, pathKeys[i], pathKeys[i + 1]);
    const type = turnType(delta);

    const nameChanged = nextStreet && street && nextStreet !== street;
    if (type !== 'straight' || nameChanged) {
      // close previous segment
      const d = segDist;
      pushStep(type === 'straight' ? 'continue' : type, i, d, segDur, inB, street);
      segDist = 0;
      segDur = 0;
      street = nextStreet;
      if (type !== 'straight') {
        // the turn itself belongs to the new street
        street = nextStreet;
      }
    }

    const seg = haversine(pts[i], pts[i + 1]);
    const speed = SPEED[graph.adj.get(pathKeys[i])?.[0]?.t] || SPEED.default;
    segDist += seg;
    segDur += seg / speed;
    total += 0; // added below via steps
  }
  // final segment folds into the previous step; arrive itself is 0m
  const lastSeg = pts.length > 1 ? haversine(pts[pts.length - 2], pts[pts.length - 1]) : 0;
  segDist += lastSeg;
  segDur += lastSeg / SPEED.default;
  if (steps.length > 1) {
    const prev = steps[steps.length - 1];
    prev.distance += Math.round(segDist);
    prev.duration += Math.round(segDur);
    pushStep('arrive', pathKeys.length - 1, 0, 0, lastBearing, street);
  } else {
    pushStep('arrive', pathKeys.length - 1, Math.round(segDist), Math.round(segDur), lastBearing, street);
  }

  // Recompute totals from full polyline for accuracy
  let full = 0;
  for (let i = 0; i < pts.length - 1; i++) full += haversine(pts[i], pts[i + 1]);
  let fullDur = 0;
  for (let i = 0; i < pathKeys.length - 1; i++) {
    const t = streetTypeBetween(graph, pathKeys[i], pathKeys[i + 1]);
    fullDur += haversine(pts[i], pts[i + 1]) / (SPEED[t] || SPEED.default);
  }

  // Merge micro-segments: turns closer than MIN_STEP apart get folded together,
  // keeping the most significant manoeuvre.
  const MIN_STEP = 12; // metres
  const merged = [];
  for (const s of steps) {
    const prev = merged[merged.length - 1];
    if (prev && s.type !== 'arrive' && prev.type !== 'arrive' &&
        (s.distance < MIN_STEP || prev.distance < MIN_STEP) &&
        merged.length > 1) {
      // fold s into prev: keep the larger turn, sum distances
      const keepTurn = turnRank(s.type) > turnRank(prev.type) ? s : prev;
      prev.type = keepTurn.type;
      prev.street = s.street || prev.street;
      prev.distance += s.distance;
      prev.duration += s.duration;
      continue;
    }
    merged.push({ ...s });
  }
  steps.length = 0;
  steps.push(...merged);

  // Attach running distance offsets to steps
  let acc = 0;
  for (const s of steps) {
    s.offset = acc;
    acc += s.distance;
  }

  return {
    coords: pts,
    distance: Math.round(full),
    duration: Math.round(fullDur),
    lang,
    steps,
    compassOf: (i) => compass(bearing(pts[i], pts[Math.min(i + 1, pts.length - 1)])),
  };
}

function edgeNameBetween(graph, a, b) {
  for (const e of graph.adj.get(a) || []) if (e.to === b) return e.name || null;
  return null;
}
function streetTypeBetween(graph, a, b) {
  for (const e of graph.adj.get(a) || []) if (e.to === b) return e.t || 'default';
  return 'default';
}

/**
 * Full A→B route: snap both ends, A*, build instructions.
 * @param {{from:[number,number], to:[number,number]}} ends
 * @returns {{ok:true, route:Object} | {ok:false, reason:string}}
 */
export function route(graph, { from, to }) {
  const s = snap(graph, from);
  const e = snap(graph, to);
  if (!s) return { ok: false, reason: 'no_snap_start' };
  if (!e) return { ok: false, reason: 'no_snap_end' };
  const path = astar(graph, s.k, e.k);
  if (!path) return { ok: false, reason: 'no_path' };
  const routeOut = buildRoute(graph, path);
  routeOut.snapStart = s.d;
  routeOut.snapEnd = e.d;
  return { ok: true, route: routeOut };
}

/**
 * Route from arbitrary points to the nearest gate — used when the user is
 * outside the mapped network (e.g. arrived by taxi on a street we don't have).
 */
export function routeToNetwork(graph, point) {
  const s = snap(graph, point, 800);
  if (!s) return null;
  return s;
}
