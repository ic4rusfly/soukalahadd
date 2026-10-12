import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const output = new URL('../source/assets/fonts/', import.meta.url);
await mkdir(output, { recursive: true });

const files = [
    ['@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2', 'dm-sans-latin.woff2'],
    ['@fontsource-variable/dm-sans/files/dm-sans-latin-ext-wght-normal.woff2', 'dm-sans-latin-ext.woff2'],
    ['@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2', 'playfair-display-latin.woff2'],
    ['@fontsource-variable/playfair-display/files/playfair-display-latin-ext-wght-normal.woff2', 'playfair-display-latin-ext.woff2'],
    ['@fontsource-variable/noto-sans-arabic/files/noto-sans-arabic-arabic-wght-normal.woff2', 'noto-sans-arabic.woff2'],
];

for (const [source, destination] of files) {
    await copyFile(join(process.cwd(), 'node_modules', source), new URL(destination, output));
}

const licenses = [
    ['@fontsource-variable/dm-sans/LICENSE', 'DM-Sans-OFL.txt'],
    ['@fontsource-variable/playfair-display/LICENSE', 'Playfair-Display-OFL.txt'],
    ['@fontsource-variable/noto-sans-arabic/LICENSE', 'Noto-Sans-Arabic-OFL.txt'],
];

for (const [source, destination] of licenses) {
    await copyFile(join(process.cwd(), 'node_modules', source), new URL(destination, output));
}

console.log(`Copied ${files.length} locally hosted font files and their licenses to ${new URL('.', output).pathname}`);
