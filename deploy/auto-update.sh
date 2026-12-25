#!/usr/bin/env bash
# =====================================================================
# Souk El Had — cPanel auto-update from GitHub
#
# Runs on a cPanel cron job. Pulls the latest main, rebuilds ONLY when
# tracked files actually changed, restarts Passenger, logs everything.
#
# Install (cPanel → Terminal, inside the node environment):
#   chmod +x deploy/auto-update.sh
#   crontab -e          # then add the line printed by the script
#
# Safe to run any number of times: no changes → exits in ~1 second.
# Untracked files (.env, tmp/, server/data/, logs) are never touched.
# =====================================================================
set -u

APP_DIR="${APP_DIR:-/home/needkhcf/souk.com}"
LOG="${LOG:-$APP_DIR/auto-update.log}"
BRANCH="${BRANCH:-main}"
NVM_ACTIVATOR="${NVM_ACTIVATOR:-/home/needkhcf/nodevenv/souk.com/*/bin/activate}"
MAX_LOG_BYTES=$(( 2 * 1024 * 1024 ))

cd "$APP_DIR" || { echo "$(date -u +%FT%TZ) FATAL: cannot enter $APP_DIR" >> "$LOG"; exit 1; }

# rotate the log when it grows past 2 MB
[ -f "$LOG" ] && [ "$(du -b "$LOG" | cut -f1)" -gt "$MAX_LOG_BYTES" ] && mv "$LOG" "$LOG.old"

log() { echo "$(date -u +%FT%TZ) $*" >> "$LOG"; }

# node environment (Setup Node.js App venv) — needed for npm/node.
# A cron shell starts with a minimal PATH and NO venv pre-activated, so we
# have to discover the cPanel venv ourselves and fall back gracefully.
if ! command -v node >/dev/null 2>&1; then
  VENV_ACT=""
  # explicit override wins (crontab may set NVM_ACTIVATOR=/full/path/bin/activate)
  if [ -n "${NVM_ACTIVATOR:-}" ] && [ -f "$NVM_ACTIVATOR" ]; then
    VENV_ACT="$NVM_ACTIVATOR"
  else
    # cPanel "Setup Node.js App" venvs live under ~/nodevenv/<app-name>/<hash>/bin/activate
    # (the dir is named after the APP, not the domain — hence the wide globs).
    for cand in \
      /home/needkhcf/nodevenv/souk.com/*/bin/activate \
      /home/needkhcf/nodevenv/*/*souk*/bin/activate \
      /home/needkhcf/nodevenv/*/*/bin/activate \
      /home/needkhcf/nodevenv/*/bin/activate; do
      [ -f "$cand" ] || continue
      VENV_ACT="$cand"
      case "$cand" in *souk*) break ;; esac   # prefer an app dir named after the souk
    done
  fi
  if [ -n "$VENV_ACT" ]; then
    # shellcheck disable=SC1090
    . "$VENV_ACT" >/dev/null 2>&1 || true
    hash -r
  fi
fi
if ! command -v node >/dev/null 2>&1; then
  # last resort: CloudLinux alt-node installs directly on PATH
  for nd in /opt/alt/nodejs*/bin; do
    [ -d "$nd" ] && PATH="$nd:$PATH"
  done
  export PATH
  hash -r
fi
command -v node >/dev/null 2>&1 || {
  log "FATAL: node not found. venvs seen: $(ls -d /home/needkhcf/nodevenv/*/*/bin/activate /home/needkhcf/nodevenv/*/bin/activate 2>/dev/null | tr '\n' ' ')"
  exit 1
}
command -v npm >/dev/null 2>&1 || { log "FATAL: npm not found after activation"; exit 1; }
log "env: node $(node -v) npm $(npm -v 2>/dev/null | cut -d' ' -f1)"

# only one updater at a time
LOCK="/tmp/souk-update.lock"
if [ -e "$LOCK" ] && kill -0 "$(cat "$LOCK" 2>/dev/null)" 2>/dev/null; then
  log "skip: another update still running"; exit 0
fi
echo $$ > "$LOCK"; trap 'rm -f "$LOCK"' EXIT

git fetch origin "$BRANCH" >> "$LOG" 2>&1 || { log "FATAL: git fetch failed (check deploy key / network)"; exit 1; }

LOCAL="$(git rev-parse HEAD)"
REMOTE="$(git rev-parse "origin/$BRANCH")"
if [ "$LOCAL" = "$REMOTE" ]; then
  exit 0   # nothing new — silent success (cron noise kept minimal)
fi

CHANGED="$(git diff --name-only "$LOCAL" "$REMOTE")"
log "update: $LOCAL -> $REMOTE ($(echo "$CHANGED" | wc -l | tr -d ' ') files changed)"

# hard-sync to remote main (untracked files like .env survive this)
git reset --hard "origin/$BRANCH" >> "$LOG" 2>&1 || { log "FATAL: git reset failed"; exit 1; }

# reinstall dependencies only when the lockfile changed.
# --include=dev is required: the cPanel node venv sets NODE_ENV=production,
# which makes npm skip devDependencies (vite lives there — the build needs it).
if echo "$CHANGED" | grep -q "^package-lock.json$\|^package.json$"; then
  log "npm ci…"
  npm ci --include=dev --no-audit --no-fund >> "$LOG" 2>&1 \
    || npm install --include=dev --no-audit --no-fund >> "$LOG" 2>&1 \
    || { log "FATAL: npm install failed"; exit 1; }
fi

# full build (846 pages) — the heavy step
log "npm run build…"
if npm run build >> "$LOG" 2>&1; then
  log "build OK ($(find dist -name '*.html' | wc -l | tr -d ' ') pages)"
else
  log "FATAL: build failed — keeping previous dist/, NOT restarting. Read this log."
  exit 1
fi

# restart Passenger (atomic token touch) + optional admin reseed safety
mkdir -p tmp && touch tmp/restart.txt
log "restarted. update complete."
