/**
 * Minimal .env loader for hosts that do not inject environment variables
 * (cPanel Passenger). Called by server/prod.js and api/index.js before any
 * configuration is read. Real environment variables always win — values in
 * .env only fill in what is missing, never override.
 *
 * Format: KEY=VALUE per line, # comments, optional quotes, blank lines OK.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

let loaded = false;

export function loadEnvFile() {
  if (loaded) return;
  loaded = true;
  try {
    const root = join(dirname(fileURLToPath(import.meta.url)), '..');
    const file = join(root, '.env');
    if (!existsSync(file)) return;
    for (const raw of readFileSync(file, 'utf8').split(/\r?\n/)) {
      const line = raw.trim();
      if (!line || line.startsWith('#')) continue;
      const eq = line.indexOf('=');
      if (eq <= 0) continue;
      const key = line.slice(0, eq).trim();
      let value = line.slice(eq + 1).trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      if (!(key in process.env)) process.env[key] = value;
    }
  } catch {
    /* unreadable .env — fall back to real environment only */
  }
}
