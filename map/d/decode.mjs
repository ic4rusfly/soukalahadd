// Decoder for soukmap.com /d/c.bin (format found in chunk 3omcm7y3hbp42.js).
// Usage: node decode.mjs [input.bin] [output.json]
// Default: ../soukmap/d/c.bin -> ./c.decoded.json (run from this folder)
import fs from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const input = process.argv[2] || path.join(here, 'c.bin');
const output = process.argv[3] || path.join(here, 'c.decoded.json');

function unxor(e) {
  let r, t = e.length;
  const a = (r = (0x6b1d93a7 ^ Math.imul(t, 0x9e3779b1)) >>> 0, () => {
    let e = Math.imul((r = (r + 0x6d2b79f5) >>> 0) ^ (r >>> 15), 1 | r);
    return ((e ^= e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ (e >>> 14)) >>> 0;
  });
  const n = new Uint8Array(t), s = new Uint32Array(t), o = new Uint8Array(t);
  for (let i = 0; i < t; i++) { n[i] = a() >>> 24; s[i] = i; }
  for (let i = t - 1; i > 0; i--) {
    const j = a() % (i + 1);
    [s[i], s[j]] = [s[j], s[i]];
  }
  for (let i = 0, prev = 255 & a(); i < t; i++) {
    const v = e[s[i]];
    o[i] = v ^ n[i] ^ prev;
    prev = v;
  }
  return o;
}

const expand = (v) => {
  if (Array.isArray(v)) return v.map(expand);
  if (!v || typeof v !== 'object') return v;
  const t = v['~'];
  if (!t) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, expand(x)]));
  const out = [];
  let lat = 0, lng = 0;
  for (let i = 0; i < t.length; i += 2) {
    lat += t[i];
    lng += t[i + 1];
    out.push([lat / 1e7, lng / 1e7]);
  }
  return out;
};

const bytes = fs.readFileSync(input);
const inflated = zlib.inflateRawSync(Buffer.from(unxor(new Uint8Array(bytes))));
const result = expand(JSON.parse(inflated.toString('utf8')));
fs.writeFileSync(output, JSON.stringify(result, null, 1));
console.log('decoded', input, '->', output, 'top-level keys:', Object.keys(result).join(', '));
