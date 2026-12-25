# down/ — distribution notes

The prebuilt cPanel upload package (`soukelahad-cpanel.tar.gz`) is **not
stored in git anymore** — it is a build artifact (17 MB) that regenerates
in seconds:

```bash
npm install && npm run build
bash deploy/make-cpanel-package.sh   # → soukelahad-cpanel.tar.gz at repo root
```

For ongoing updates you do not need the package at all: connect the repo to
cPanel with Git Version Control and let `deploy/auto-update.sh` pull + build
automatically (see CPANEL-DEPLOY.md → "Git deploy").
