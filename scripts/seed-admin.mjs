/**
 * Seed the first admin account — one-time bootstrap:
 *   node scripts/seed-admin.mjs admin@example.com "long password" [name] [role]
 * Works against MySQL when DB_* env vars are set, otherwise the local
 * fallback store (server/data/admin/). Password is stored scrypt-hashed.
 */
import { createAdminStore } from '../server/adminStore.js';

const [email, password, name, role] = process.argv.slice(2);
if (!email || !password) {
  console.error('usage: node scripts/seed-admin.mjs <email> <password> [name] [admin|editor]');
  process.exit(1);
}
if (password.length < 10) {
  console.error('password must be at least 10 characters');
  process.exit(1);
}

const store = createAdminStore();
try {
  const user = await store.createUser({ email, password, name: name || 'Admin', role: role || 'admin' });
  console.log(`admin user created: ${user.email} (${user.role}) — id ${user.id}`);
} catch (e) {
  console.error('failed:', e.message);
  process.exit(1);
}
