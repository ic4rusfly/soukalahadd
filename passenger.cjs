/**
 * Passenger startup file — cPanel "Setup Node.js App" → Application startup
 * file: passenger.cjs
 *
 * CommonJS shim: Passenger prefers a .cjs entry while the app itself is ESM.
 * server/prod.js serves the prerendered dist/ statics plus the Express API
 * and listens on process.env.PORT (the port Passenger assigns).
 */
import('./server/prod.js');
