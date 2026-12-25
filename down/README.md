# down/ — downloadable distribution files

`soukelahad-cpanel.tar.gz` — the prebuilt cPanel upload package (prerendered
site + Express server + deploy kit). Download it, upload to your cPanel app
root, extract, then follow `CPANEL-DEPLOY.md`.

Rebuild after code changes with:  `bash deploy/make-cpanel-package.sh`
