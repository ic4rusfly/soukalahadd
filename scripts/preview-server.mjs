#!/usr/bin/env node
/**
 * Static preview server.
 *
 * The real site is PHP, so this server cannot execute the router or the CMS.
 * What it can do is serve the exact front-end files that get uploaded to
 * public_html/ — the compiled CSS, the JavaScript modules, the fonts, the
 * vector data and the images — and render the source pages against them, so a
 * change to the design can be checked in a browser without a PHP host.
 *
 *   npm run preview          → http://localhost:4173/
 *
 * PHP routes (/admin/, /api/*, /sitemap.xml, …) are reported as such rather
 * than faked, so nothing in the preview can be mistaken for the real app.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const PUBLIC = join(ROOT, 'public');
const PAGES = join(ROOT, 'source', 'pages');
const PORT = Number(process.env.PORT ?? 4173);
const HOST = process.env.HOST ?? '0.0.0.0';

/** Source page address → source file, mirroring the original site layout. */
const ROUTES = new Map([
    ['/', ['home.html', '']],
    ['/visit', ['visit.html', 'visit/']],
    ['/planner', ['planner.html', 'planner/']],
    ['/market', ['market.html', 'market/']],
    ['/map', ['map.html', 'map/']],
    ['/wayfinding', ['wayfinding.html', 'wayfinding/']],
    ['/field-notes', ['field-notes.html', 'field-notes/']],
    ['/faq', ['faq.html', 'faq/']],
    ['/explore', ['explore.html', 'explore/']],
    ['/souk', ['souk.html', 'souk/']],
    ['/history', ['history.html', 'history/']],
    ['/culture', ['culture.html', 'culture/']],
    ['/agriculture', ['agriculture.html', 'agriculture/']],
    ['/nearby', ['nearby.html', 'nearby/']],
    ['/privacy', ['privacy.html', 'privacy/']],
    ['/terms', ['terms.html', 'terms/']],
]);

/**
 * Resolves a reference the way the original static site did, then points it at
 * the built public assets so the preview uses the exact files that get uploaded.
 */
function resolveReference(reference, baseDir) {
    const [withoutQuery] = reference.split('?');
    if (/^([a-z]+:|#|\/)/i.test(withoutQuery)) {
        return reference;
    }

    const stack = baseDir.split('/').filter(Boolean);
    for (const part of withoutQuery.split('/')) {
        if (part === '' || part === '.') continue;
        if (part === '..') stack.pop();
        else stack.push(part);
    }

    const resolved = stack.join('/');

    if (resolved === 'styles.css') return '/assets/css/styles.css';
    if (resolved === 'tailwind.css') return '/assets/css/tailwind.css';
    if (resolved === 'favicon.svg') return '/assets/images/favicon.svg';
    if (resolved.startsWith('assets/')) return '/' + resolved;
    if (resolved.startsWith('map/')) return '/assets/' + resolved;
    if (resolved.endsWith('.js')) return '/assets/js/' + resolved;
    if (resolved.startsWith('fonts/')) return '/assets/' + resolved;

    return '/' + resolved;
}


const MIME = {
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.geojson': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2',
    '.txt': 'text/plain; charset=utf-8',
    '.md': 'text/plain; charset=utf-8',
    '.ico': 'image/x-icon',
};

function safeJoin(base, target) {
    const resolved = normalize(join(base, target));
    return resolved.startsWith(base + sep) || resolved === base ? resolved : null;
}

/** Points authoring-relative asset paths at the built public assets. */
function rewriteAssets(html, baseDir) {
    return html
        .replace(/(href|src|srcset)="([^"]+)"/g, (match, name, value) => {
            if (name === 'srcset') return match;
            return `${name}="${resolveReference(value, baseDir)}"`;
        })
        .replace(/href="index\.html"/g, 'href="/"');
}

async function send(response, status, body, type = 'text/html; charset=utf-8', headers = {}) {
    response.writeHead(status, {
        'Content-Type': type,
        'Cache-Control': 'no-store, max-age=0',
        'X-Content-Type-Options': 'nosniff',
        ...headers,
    });
    response.end(body);
}

const PHP_ROUTES = [
    ['/admin/', 'the private admin area (PHP session, CSRF, login throttling)'],
    ['/admin/login', 'the admin sign-in screen'],
    ['/api/consent', 'the cookie-consent endpoint'],
    ['/api/shops', 'the verified-shops endpoint'],
    ['/api/health', 'the health check'],
    ['/sitemap.xml', 'the generated sitemap'],
    ['/robots.txt', 'the generated robots file'],
    ['/ads.txt', 'the advertising disclosure file'],
];

const server = createServer(async (request, response) => {
    const url = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
    const path = decodeURIComponent(url.pathname).replace(/\/+$/, '') || '/';

    try {
        // Real uploaded and built assets, exactly as public_html/ would serve them.
        if (path.startsWith('/assets') || path.startsWith('/uploads')) {
            const file = safeJoin(PUBLIC, path);
            if (file === null) return send(response, 403, 'Forbidden');
            const info = await stat(file).catch(() => null);
            if (info?.isFile()) {
                const body = await readFile(file);
                return send(response, 200, body, MIME[extname(file).toLowerCase()] ?? 'application/octet-stream', {
                    'Cache-Control': 'public, max-age=60',
                });
            }
            return send(response, 404, 'Not found', 'text/plain; charset=utf-8');
        }

        // A page address: render the source page against the built assets.
        const page = ROUTES.get(path);
        if (page !== undefined) {
            const [file, baseDir] = page;
            const html = await readFile(join(PAGES, file), 'utf8');
            return send(response, 200, rewriteAssets(html, baseDir));
        }

        // Anything else is handled by the PHP router and cannot run here.
        const phpRoute = PHP_ROUTES.find(([route]) => path === route.replace(/\/$/, ''));
        if (phpRoute !== undefined) {
            return send(
                response,
                200,
                `<!doctype html><meta charset="utf-8"><title>PHP route</title>
<body style="font:16px/1.5 system-ui;padding:3rem;max-width:40rem">
<h1>${phpRoute[0]}</h1>
<p>This route is served by <code>public/index.php</code> and ${phpRoute[1]}.</p>
<p>The static preview cannot execute PHP, so it shows this note instead of a
fake response. Run the app on a PHP host to see the real output.</p>
<p><a href="/">Back to the preview</a></p>`,
            );
        }

        return send(
            response,
            404,
            `<!doctype html><meta charset="utf-8"><title>Not found</title>
<body style="font:16px/1.5 system-ui;padding:3rem;max-width:40rem">
<h1>Not in the static preview</h1>
<p>Unknown addresses fall through to the PHP router, which returns a 404.</p>
<p><a href="/">Back to the preview</a></p>`,
        );
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        return send(response, 500, `<!doctype html><meta charset="utf-8"><title>Preview error</title><body style="font:16px/1.5 system-ui;padding:3rem"><h1>Preview error</h1><pre>${message}</pre>`);
    }
});

server.listen(PORT, HOST, () => {
    console.log(`Static preview on http://localhost:${PORT}/ (serving ${PUBLIC})`);
    console.log('PHP routes are reported, not executed — the app needs a PHP host.');
});
