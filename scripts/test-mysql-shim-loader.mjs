/**
 * Test-only loader: redirects `mysql2/promise` to the in-memory shim engine
 * so the MySQL driver code paths can be exercised end-to-end without a real
 * server. Register via scripts/test-mysql-api.mjs (never in production).
 */
export async function resolve(specifier, context, nextResolve) {
  if (specifier === 'mysql2/promise') {
    return {
      shortCircuit: true,
      url: new URL('./test-mysql-shim-engine.mjs', import.meta.url).href,
      format: 'module',
    };
  }
  return nextResolve(specifier, context);
}
