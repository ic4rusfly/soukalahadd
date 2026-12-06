/** Express API dev server (port 3001; Vite proxies /api here). */
import { createApp } from './app.js';

const port = Number(process.env.PORT) || 3001;
const app = createApp();
app.listen(port, '127.0.0.1', () => {
  console.log(`[api] dev server → http://127.0.0.1:${port}/api/health`);
});
