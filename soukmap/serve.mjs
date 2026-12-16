// Local preview server for the captured SoukMap client.
// Maps the site's asset paths to the files in this folder:
//   /_next/static/immutable/chunks/*  -> chunks/*
//   /_next/static/immutable/media/*   -> public/media/*
//   /icons/*, /favicon.ico, ...       -> public/*
//   /d/*                              -> data/d/*
// Every other GET path returns index.html.
import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const PORT = 4173;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function resolveFile(pathname) {
  let rel = pathname;
  if (rel.startsWith("/_next/static/immutable/chunks/")) {
    rel = "/chunks/" + rel.slice("/_next/static/immutable/chunks/".length);
  } else if (rel.startsWith("/_next/static/immutable/media/")) {
    rel = "/public/media/" + rel.slice("/_next/static/immutable/media/".length);
  } else if (rel.startsWith("/d/")) {
    rel = "/data" + rel;
  } else if (rel !== "/") {
    rel = "/public" + rel;
  }
  const file = join(ROOT, normalize(rel));
  if (!file.startsWith(ROOT)) return null;
  return existsSync(file) && statSync(file).isFile() ? file : null;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  if (url.pathname.startsWith("/api/")) {
    res.writeHead(404, { "content-type": "text/plain" });
    return res.end("Not Found");
  }
  let file = resolveFile(decodeURIComponent(url.pathname));
  if (!file) {
    // Unknown paths get the app shell, like the site's fallback page.
    const isAsset = /\.[a-z0-9]+$/i.test(url.pathname);
    if (isAsset) {
      res.writeHead(404, { "content-type": "text/plain" });
      return res.end("Not Found");
    }
    file = join(ROOT, "index.html");
  }
  res.writeHead(200, {
    "content-type": TYPES[extname(file).toLowerCase()] || "application/octet-stream",
    "service-worker-allowed": "/",
  });
  createReadStream(file).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`SoukMap preview: http://127.0.0.1:${PORT}/`);
});
