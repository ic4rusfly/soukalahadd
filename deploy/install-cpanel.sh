#!/usr/bin/env bash
# =====================================================================
# Souk El Had (soukelahad.com) — one-time cPanel installer
#
# Run once inside the application root (the folder registered in
# "Setup Node.js App", e.g. /home/USER/soukelahad):
#
#     bash deploy/install-cpanel.sh
#
# What it does (idempotent — safe to re-run, never destructive):
#   1. checks the Node.js version (>= 18 required)
#   2. installs runtime dependencies (npm ci / npm install)
#   3. loads .env (if present) and validates which variables are set
#   4. connects to MySQL and verifies all 9 tables exist
#   5. builds the site if dist/ is missing (heavy step, shared hosts: slow)
#   6. writes the Passenger restart token and prints a health report
#
# Re-run with --force to redo every step.
# =====================================================================
set -u

cd "$(dirname "$0")/.." || exit 1
APP_ROOT="$(pwd)"
MARKER=".install-ok"
FORCE=0
[ "${1:-}" = "--force" ] && FORCE=1

bold()  { printf '\033[1m%s\033[0m\n' "$*"; }
ok()    { printf '  \033[32m✓\033[0m %s\n' "$*"; }
warn()  { printf '  \033[33m!\033[0m %s\n' "$*"; }
fail()  { printf '  \033[31m✗\033[0m %s\n' "$*"; FAILED=1; }
FAILED=0

bold "Souk El Had — one-time installer"
echo "app root: $APP_ROOT"
echo

# ---------------------------------------------------------------- 1. node
if [ -f "$MARKER" ] && [ "$FORCE" -ne 1 ]; then
  echo "Already installed ($(cat "$MARKER")). Re-running checks only."
  echo "(Use --force to redo everything.)"
  echo
fi

bold "1/6 Node.js version"
NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)"
if [ "$NODE_MAJOR" -ge 18 ]; then
  ok "node $(node -v) — supported"
else
  fail "node $(node -v 2>/dev/null || echo 'missing') — version 18+ required. Pick 20.x/22.x in Setup Node.js App."
fi

# ---------------------------------------------------------------- 2. deps
bold "2/6 Dependencies"
if [ -f "$MARKER" ] && [ "$FORCE" -ne 1 ] && [ -d node_modules ]; then
  ok "node_modules present — skipped (use --force to reinstall)"
else
  echo "  installing (this can take a few minutes)…"
  # --include=dev: cPanel venvs set NODE_ENV=production, and npm would
  # otherwise skip devDependencies (vite) which the build requires.
  if npm ci --include=dev --no-audit --no-fund > /tmp/npm-install.log 2>&1 || npm install --include=dev --no-audit --no-fund > /tmp/npm-install.log 2>&1; then
    ok "dependencies installed"
  else
    fail "npm install failed — see /tmp/npm-install.log"
  fi
fi

# ---------------------------------------------------------------- 3. .env
bold "3/6 Environment (.env + Setup Node.js App vars)"
if [ -f .env ]; then
  set -a; . ./.env 2>/dev/null; set +a
  ok ".env found and loaded"
else
  warn "no .env file — create one from .env.example (cp .env.example .env)"
fi

check_env() {
  if [ -n "${!1:-}" ]; then ok "$1 is set"; else warn "$1 is NOT set (see .env.example)"; fi
}
check_env DB_HOST
check_env DB_NAME
check_env DB_USER
check_env DB_PASS
check_env NODE_ENV
check_env ADMIN_BOOTSTRAP_EMAIL
check_env ADMIN_BOOTSTRAP_PASSWORD
if [ -n "${SMTP_HOST:-}" ] && [ -n "${SMTP_USER:-}" ]; then
  ok "SMTP configured — contact form will send email"
else
  warn "SMTP not configured yet — contact form works in scaffold mode (stores, no sending)"
fi
if [ -n "${RECAPTCHA_SITE_KEY:-}" ] && [ -n "${RECAPTCHA_SECRET_KEY:-}" ]; then
  ok "reCAPTCHA v3 configured"
else
  warn "reCAPTCHA not configured yet — forms work without it (add tokens later)"
fi

# ---------------------------------------------------------------- 4. mysql
bold "4/6 MySQL database"
DB_CHECK="$(node --input-type=module -e "
const { hasMySQL, query } = await import('./server/mysql.js');
if (!hasMySQL()) { console.log('skip'); process.exit(0); }
try {
  await query('SELECT 1');
  const EXPECT = ['itineraries','poi_suggestions','admin_users','admin_sessions',
                  'publications','subscribers','visits','app_settings','contact_messages'];
  const rows = await query(\"SHOW TABLES\");
  const have = rows.map(r => Object.values(r)[0]);
  const missing = EXPECT.filter(t => !have.includes(t));
  console.log(missing.length ? 'missing:' + missing.join(',') : 'ok');
} catch (e) { console.log('error:' + (e.message || e)); }
" 2>&1)"
case "$DB_CHECK" in
  skip)   warn "DB_* not set — MySQL driver inactive (in-memory/file fallback will be used)" ;;
  ok)     ok "connection OK — all 9 tables present" ;;
  missing:*)
    fail "tables missing: ${DB_CHECK#missing:}"
    echo "      → import deploy/mysql-schema.sql via phpMyAdmin (Import tab)"
    ;;
  error:*) fail "cannot reach MySQL: ${DB_CHECK#error:}" ;;
  *)      fail "unexpected DB check result: $DB_CHECK" ;;
esac

# ---------------------------------------------------------------- 5. build
bold "5/6 Static site (dist/)"
if [ -f dist/shell.html ]; then
  PAGES="$(find dist -name '*.html' | wc -l | tr -d ' ')"
  ok "dist/ present ($PAGES html files)"
elif [ -f "$MARKER" ] && [ "$FORCE" -ne 1 ]; then
  warn "dist/ missing but install already ran — run 'npm run build' manually"
else
  echo "  building (prerenders every page — heavy on shared hosting)…"
  if npm run build > /tmp/build.log 2>&1; then
    ok "build complete ($(find dist -name '*.html' | wc -l | tr -d ' ') html files)"
  else
    fail "build failed — see /tmp/build.log"
  fi
fi

# ---------------------------------------------------------------- 6. restart
bold "6/6 Passenger restart"
mkdir -p tmp
touch tmp/restart.txt
ok "restart token written (Passenger restarts the app)"
echo "  If the Setup Node.js App page has a Restart button, press it too."

# ---------------------------------------------------------------- report
echo
bold "Health report"
STATUS="READY"
[ "$FAILED" -ne 0 ] && STATUS="NEEDS ATTENTION"
printf '  status: \033[1m%s\033[0m\n' "$STATUS"
echo
echo "  Next checks once the app is started:"
echo "    curl https://soukelahad.com/api/health      → {\"ok\":true,…}"
echo "    curl https://soukelahad.com/en/             → 200"
echo "    https://soukelahad.com/contact              → contact form"
echo "    https://soukelahad.com/admin                → admin panel (typed URL)"
echo

# one-time marker
if [ ! -f "$MARKER" ]; then
  date -u +"%Y-%m-%dT%H:%M:%SZ" > "$MARKER"
  ok "marked one-time install complete (.install-ok)"
fi

[ "$FAILED" -ne 0 ] && exit 1
exit 0
