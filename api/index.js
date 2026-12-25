/**
 * Vercel serverless entry — wraps the same Express app used locally.
 * vercel.json rewrites /api/* AND unknown page paths here (static
 * prerendered files are served by the CDN before rewrites apply).
 */
import { loadEnvFile } from '../server/env.js';
import { createApp } from '../server/app.js';

loadEnvFile(); // no-op on Vercel (no .env file) — dashboard envs win

const app = createApp({ html404: true });

// Vercel Node.js functions expect (req, res); Express app is compatible.
export default app;
