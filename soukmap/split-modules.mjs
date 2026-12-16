// Split Next.js Turbopack chunks into single modules (minified output, then run prettier).
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('soukmap-client');
const inDir = path.join(root, 'chunks');
const outDir = path.join(root, 'src', 'modules');
fs.mkdirSync(outDir, { recursive: true });

for (const file of fs.readdirSync(inDir).filter((f) => f.endsWith('.js'))) {
  const code = fs.readFileSync(path.join(inDir, file), 'utf8');
  const chunks = [];
  globalThis.TURBOPACK = { push: (args) => chunks.push(args) };
  try {
    // The chunk only registers module factories; nothing runs until the runtime calls them.
    new Function(code)();
  } catch (err) {
    console.log(`${file}: not a Turbopack chunk (${String(err).slice(0, 80)})`);
    delete globalThis.TURBOPACK;
    continue;
  }
  delete globalThis.TURBOPACK;

  const dir = path.join(outDir, file.replace(/\.js$/, ''));
  fs.mkdirSync(dir, { recursive: true });
  let count = 0;
  for (const args of chunks) {
    // args[0] is the script element, then repeating [id, id..., function]
    let ids = [];
    for (let i = 1; i < args.length; i++) {
      const item = args[i];
      if (typeof item === 'number') ids.push(item);
      else if (typeof item === 'function') {
        const name = `module-${ids.join('_')}.js`;
        const header = `// chunk: ${file}\n// turbopack module id(s): ${ids.join(', ')}\n// source: https://soukmap.com/_next/static/immutable/chunks/${file}\n`;
        fs.writeFileSync(path.join(dir, name), header + item.toString() + '\n');
        count++;
        ids = [];
      } else if (typeof item === 'string') {
        // script element or module name, ignore
      } else if (item !== undefined) {
        console.log(`  unexpected item in ${file}: ${typeof item}`);
      }
    }
    if (ids.length) console.log(`  ids without function in ${file}: ${ids.join(',')}`);
  }
  console.log(`${file}: ${count} module(s)`);
}
console.log('\nDone. Files in', outDir);
