#!/usr/bin/env bash
# Build the cPanel upload package: soukelahad-cpanel.tar.gz
#
# The package contains everything the "Setup Node.js App" needs at runtime:
#   dist/            prerendered site (831 pages, assets, soukmap)
#   server/          Express app (API + statics + admin)
#   shared/          shared constants
#   package.json     runtime dependencies
#   passenger.cjs    Passenger startup file
#   deploy/          mysql-schema.sql + .htaccess
#
# Upload via cPanel File Manager to the app root, then Extract.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ ! -f dist/shell.html ]; then
  echo "dist/ missing — run 'npm install && npm run build' first." >&2
  exit 1
fi

tar czf soukelahad-cpanel.tar.gz \
  dist \
  server \
  shared \
  client \
  content \
  public \
  map \
  scripts \
  vite.config.js \
  package.json package-lock.json \
  passenger.cjs \
  .env.example \
  deploy \
  CPANEL-DEPLOY.md \
  GOOGLE-SERVICES.md \
  ADSENSE-GUIDE.md \
  README.md

echo "→ soukelahad-cpanel.tar.gz  ($(du -h soukelahad-cpanel.tar.gz | cut -f1))"
