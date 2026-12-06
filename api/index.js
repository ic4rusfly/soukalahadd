/**
 * Vercel serverless entry — wraps the same Express app used locally.
 * vercel.json rewrites /api/* AND unknown page paths here (static
 * prerendered files are served by the CDN before rewrites apply).
 */
import { createApp } from '../server/app.js';

const app = createApp({ html404: true });

// Vercel Node.js functions expect (req, res); Express app is compatible.
export default app;
