import { copyFile, mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceAssets = path.join(root, 'source/assets');
const publicAssets = path.join(root, 'public/assets');
const publicUploads = path.join(root, 'public/uploads');

async function exists(target) {
    try {
        await stat(target);
        return true;
    } catch {
        return false;
    }
}

async function copyTree(from, to) {
    await mkdir(to, { recursive: true });
    const entries = await readdir(from, { withFileTypes: true });
    let copied = 0;

    for (const entry of entries) {
        const source = path.join(from, entry.name);
        const destination = path.join(to, entry.name);
        if (entry.isDirectory()) {
            copied += await copyTree(source, destination);
        } else if (entry.isFile()) {
            await copyFile(source, destination);
            copied += 1;
        }
    }

    return copied;
}

if (!(await exists(sourceAssets))) {
    throw new Error('Missing source/assets. The front-end source inputs live there.');
}

const copied = await copyTree(sourceAssets, publicAssets);
await mkdir(publicUploads, { recursive: true });

const keep = path.join(publicUploads, '.gitkeep');
if (!(await exists(keep))) {
    await copyFile(path.join(root, 'scripts/lib/.gitkeep'), keep);
}

console.log(`Copied ${copied} source assets into public/assets and prepared public/uploads`);
