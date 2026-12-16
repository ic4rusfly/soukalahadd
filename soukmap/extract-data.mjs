// Run the site's own data modules in a small Turbopack-like sandbox and write their
// exported data (zones, areas, places, guide sectors, categories...) as plain JSON.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('soukmap-client');
const outDir = path.join(root, 'data');
fs.mkdirSync(outDir, { recursive: true });

// ---- load factories from every chunk -------------------------------------
const factories = new Map(); // module id -> factory function
for (const file of fs.readdirSync(path.join(root, 'chunks')).filter((f) => f.endsWith('.js'))) {
  const code = fs.readFileSync(path.join(root, 'chunks', file), 'utf8');
  const chunks = [];
  globalThis.TURBOPACK = { push: (args) => chunks.push(args) };
  try {
    new Function(code)();
  } catch {
    delete globalThis.TURBOPACK;
    continue;
  }
  delete globalThis.TURBOPACK;
  for (const args of chunks) {
    let ids = [];
    for (let i = 1; i < args.length; i++) {
      const item = args[i];
      if (typeof item === 'number') ids.push(item);
      else if (typeof item === 'function') {
        for (const id of ids) factories.set(id, item);
        ids = [];
      }
    }
  }
}

// ---- tiny runtime --------------------------------------------------------
const cache = new Map();
function load(id) {
  if (cache.has(id)) return cache.get(id);
  const factory = factories.get(id);
  if (!factory) throw new Error('no module ' + id);
  const exports = {};
  cache.set(id, exports);
  const ctx = {
    i: load,
    s(arr, target = id) {
      const out = {};
      for (let k = 0; k + 2 < arr.length; k += 3) out[arr[k]] = arr[k + 2];
      cache.set(target, out);
    },
  };
  factory(ctx);
  return cache.get(id);
}

// ---- collect data from the data chunk -----------------------------------
const DATA_MODULES = {
  30592: 'raw-data', // decompressed core data (zones, areas, ...)
  32332: 'zones',
  44278: 'module-44278',
  23282: 'compression',
  7929: 'zone-style',
  9308: 'zone-details',
  25005: 'guide-sectors',
  11013: 'category-groups',
  10162: 'overlays',
  87588: 'zone-label-candidates',
};

const stack = new Set();
function clean(value) {
  if (value === null || typeof value !== 'object') return value;
  if (stack.has(value)) return '[circular]';
  stack.add(value);
  let out;
  if (value instanceof Map) out = Object.fromEntries([...value].map(([k, v]) => [k, clean(v)]));
  else if (value instanceof Set) out = [...value].map(clean);
  else if (Array.isArray(value)) out = value.map(clean);
  else if (ArrayBuffer.isView(value)) out = `[binary ${value.constructor.name} ${value.byteLength} bytes]`;
  else {
    out = {};
    for (const [k, v] of Object.entries(value)) out[k] = clean(v);
  }
  stack.delete(value);
  return out;
}

for (const [id, name] of Object.entries(DATA_MODULES)) {
  try {
    const mod = load(Number(id));
    fs.writeFileSync(path.join(outDir, name + '.json'), JSON.stringify(clean(mod), null, 1) + '\n');
    console.log(`ok ${name} (${id}): keys = ${Object.keys(mod).join(', ')}`);
  } catch (err) {
    console.log(`FAIL ${name} (${id}): ${String(err).slice(0, 200)}`);
  }
}
