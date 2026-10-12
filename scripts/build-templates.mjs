/**
 * Builds the PHP page templates and the localised article seeds from the
 * authoring pages in source/pages/.
 *
 * The authoring pages stay the single source of truth. Running this script
 * rewrites:
 *   soukalahadd-private/app/Templates/pages/<slug>.php
 *   soukalahadd-private/app/Templates/pages/_meta.php
 *   soukalahadd-private/seeds/data/articles.php
 */
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { attr, findAll, findFirst, parseHtml, removeAttr, serialize, setAttr, walk } from './lib/html.mjs';
import { loadTranslations, repoRoot } from './lib/translations.mjs';

const pagesDir = path.join(repoRoot, 'source/pages');
const templateDir = path.join(repoRoot, 'soukalahadd-private/app/Templates/pages');
const seedDir = path.join(repoRoot, 'soukalahadd-private/seeds/data');
const assetsRoot = path.join(repoRoot, 'source/assets');

/** Slugs whose content lives in the articles table. */
const ARTICLE_SLUGS = ['souk', 'history', 'culture', 'agriculture', 'nearby'];

const translations = await loadTranslations();

/** basename (without query) -> public URL, built from the source tree. */
async function buildAssetManifest() {
    const manifest = new Map();

    const walkDir = async (dir) => {
        const entries = await readdir(dir, { withFileTypes: true });
        for (const entry of entries) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                await walkDir(full);
            } else if (entry.isFile()) {
                const relative = path.relative(assetsRoot, full).split(path.sep).join('/');
                manifest.set(path.basename(entry.name), `/assets/${relative}`);
            }
        }
    };

    await walkDir(assetsRoot);
    return manifest;
}

const assetManifest = await buildAssetManifest();

function resolveAsset(reference) {
    const clean = reference.split('?')[0];
    const base = path.basename(clean);
    return assetManifest.get(base) ?? `/assets/${base}`;
}

/** Rewrites authoring-relative addresses to site-absolute addresses. */
function rewritePaths(node) {
    walk(node, (element) => {
        for (const name of ['href', 'cite']) {
            const value = attr(element, name);
            if (value === null) continue;
            setAttr(element, name, rewriteReference(value));
        }

        // Images and other sub-resources are resolved through the asset
        // manifest so they land on their real public address.
        for (const name of ['src', 'srcset']) {
            const value = attr(element, name);
            if (value === null) continue;
            if (/^([a-z][a-z0-9+.-]*:|\/\/|#|data:)/i.test(value)) continue;
            setAttr(element, name, resolveAsset(value));
        }
    });
}

function rewriteReference(value) {
    if (value === null) return value;
    if (/^([a-z][a-z0-9+.-]*:|\/\/|#|data:|mailto:|tel:)/i.test(value)) return value;

    let reference = value;
    if (reference.startsWith('../')) reference = reference.slice(3);
    else if (reference.startsWith('./')) reference = reference.slice(2);

    if (reference === 'index.html' || reference === '') return '/';
    if (reference.startsWith('index.html#')) return '/' + reference.slice('index.html'.length);

    return '/' + reference.replace(/^\/+/, '');
}

/** Resolves a module import map to public asset addresses. */
function resolveImportmap(map) {
    if (!map || typeof map !== 'object') return null;

    const resolved = {};
    for (const [key, value] of Object.entries(map)) {
        if (key === 'imports' && value && typeof value === 'object') {
            const imports = {};
            for (const [specifier, target] of Object.entries(value)) {
                imports[specifier] = typeof target === 'string' ? resolveAsset(target) : target;
            }
            resolved[key] = imports;
            continue;
        }
        resolved[key] = value;
    }

    return resolved;
}

/** Replaces the text of every translated element for one language. */
function localize(node, dictionary) {
    walk(node, (element) => {
        const key = attr(element, 'data-i18n');
        if (key !== null && Object.prototype.hasOwnProperty.call(dictionary, key)) {
            element.children = [{ type: 'raw', value: dictionary[key] }];
        }
        const ariaKey = attr(element, 'data-i18n-aria');
        if (ariaKey !== null && dictionary[ariaKey] !== undefined) setAttr(element, 'aria-label', dictionary[ariaKey]);
        const altKey = attr(element, 'data-i18n-alt');
        if (altKey !== null && dictionary[altKey] !== undefined) setAttr(element, 'alt', dictionary[altKey]);
        const titleKey = attr(element, 'data-i18n-title');
        if (titleKey !== null && dictionary[titleKey] !== undefined) setAttr(element, 'title', dictionary[titleKey]);
        const placeholderKey = attr(element, 'data-i18n-placeholder');
        if (placeholderKey !== null && dictionary[placeholderKey] !== undefined) {
            setAttr(element, 'placeholder', dictionary[placeholderKey]);
        }
    });

    stripI18nAttributes(node);
    return node;
}

function stripI18nAttributes(node) {
    walk(node, (element) => {
        for (const name of ['data-i18n', 'data-i18n-aria', 'data-i18n-alt', 'data-i18n-title', 'data-i18n-placeholder']) {
            removeAttr(element, name);
        }
    });
}

function clone(node) {
    if (node.type === 'element') {
        return {
            type: 'element',
            tag: node.tag,
            attrs: node.attrs.map(([name, value]) => [name, value]),
            children: node.children.map(clone),
            selfClosing: node.selfClosing,
        };
    }
    return { ...node };
}

function innerHtml(node) {
    return node.children.map(serialize).join('').trim();
}

function textOf(node) {
    if (!node) return '';
    return node.children
        .map((child) => (child.type === 'text' ? child.value : child.type === 'element' ? textOf(child) : ''))
        .join('')
        .replace(/\s+/g, ' ')
        .trim();
}

function browserTitle(rawTitle, key) {
    const title = rawTitle.replace(/<br\s*\/?\s*>/gi, ' ').replace(/\s+/g, ' ').trim();
    if (title === '') return 'Souk El Had, Agadir — Visitor Guide';
    if (title.includes('Souk El Had')) return title;
    if (key === 'meta.title') return title;
    return `${title} | Souk El Had`;
}

/** Emits a PHP array literal from a plain JavaScript value. */
function phpString(value) {
    return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

function phpValue(value, indent) {
    const pad = ' '.repeat(indent);
    if (value === null) return 'null';
    if (typeof value === 'number' || typeof value === 'boolean') return String(value);
    if (typeof value === 'string') return phpString(value);
    if (Array.isArray(value)) {
        if (value.length === 0) return '[]';
        const items = value.map((item) => `${pad}    ${phpValue(item, indent + 4)},`).join('\n');
        return `[\n${items}\n${pad}]`;
    }
    const entries = Object.entries(value)
        .map(([key, item]) => `${pad}    ${phpString(key)} => ${phpValue(item, indent + 4)},`)
        .join('\n');
    return `[\n${entries}\n${pad}]`;
}

/** Extra PHP appended to the market page so verified shops can be listed. */
const SHOP_BLOCK = `
<?php if (!empty($shops)): ?>
  <section class="section section--shops page-width" aria-labelledby="shops-title">
    <div class="section-heading section-heading--split">
      <div>
        <p class="section-kicker"><span>04</span><span>VERIFIED LISTINGS</span></p>
        <h2 id="shops-title">Shops we could verify</h2>
      </div>
      <p class="section-lede">A listing appears here only when it has a current public source, an explicit permission record and a verification inside the last 365 days. This guide never invents merchants.</p>
    </div>
    <ul class="shop-list">
      <?php foreach ($shops as $shop): ?>
        <?php $label = (string) ($shop['translation']['name'] ?? $shop['name'] ?? ''); ?>
        <?php $blurb = (string) ($shop['translation']['description'] ?? ''); ?>
        <li class="shop-card">
          <h3 class="shop-card__name"><?= \\SoukAlAhad\\Support\\Html::escape($label) ?></h3>
          <?php if ($blurb !== ''): ?><p class="shop-card__description"><?= \\SoukAlAhad\\Support\\Html::escape($blurb) ?></p><?php endif; ?>
          <p class="shop-card__meta">
            <?php if ((string) $shop['category'] !== ''): ?><span><?= \\SoukAlAhad\\Support\\Html::escape((string) $shop['category']) ?></span><?php endif; ?>
            <?php if ((string) $shop['city'] !== ''): ?><span><?= \\SoukAlAhad\\Support\\Html::escape((string) $shop['city']) ?></span><?php endif; ?>
          </p>
          <p class="shop-card__source">
            <a href="<?= \\SoukAlAhad\\Support\\Html::escape((string) $shop['source_url']) ?>" target="_blank" rel="noopener noreferrer">Public source</a>
            <span>Verified <?= \\SoukAlAhad\\Support\\Html::escape(substr((string) $shop['verified_at'], 0, 10)) ?></span>
          </p>
        </li>
      <?php endforeach; ?>
    </ul>
  </section>
<?php endif; ?>
`;

await mkdir(templateDir, { recursive: true });
await mkdir(seedDir, { recursive: true });

const pageFiles = (await readdir(pagesDir)).filter((file) => file.endsWith('.html')).sort();

const meta = {};
const articleSeeds = {};
const written = [];

for (const file of pageFiles) {
    const slug = path.basename(file, '.html');
    const source = await readFile(path.join(pagesDir, file), 'utf8');
    const document = parseHtml(source);
    const head = findFirst(document, (node) => node.tag === 'head');
    const body = findFirst(document, (node) => node.tag === 'body');
    const main = findFirst(document, (node) => node.tag === 'main');

    if (!body || !main) {
        throw new Error(`${file} is missing a <body> or <main> element.`);
    }

    const titleKey = attr(body, 'data-title-key');
    const descriptionKey = attr(body, 'data-description-key');

    const headTitle = findFirst(head ?? document, (node) => node.tag === 'title');
    const headDescription = findFirst(
        head ?? document,
        (node) => node.tag === 'meta' && (attr(node, 'name') === 'description'),
    );
    const metaDescription = headDescription ? attr(headDescription, 'content') ?? '' : '';

    const scripts = [];
    const modules = [];
    let importmap = null;

    findAll(head ?? document, (node) => node.tag === 'script').forEach((script) => {
        const reference = attr(script, 'src');
        if (reference === null) {
            if (attr(script, 'type') === 'importmap') {
                try {
                    importmap = JSON.parse(innerHtml(script));
                } catch {
                    importmap = null;
                }
            }
            return;
        }
        const url = resolveAsset(reference);
        if (attr(script, 'type') === 'module') modules.push(url);
        else scripts.push(url);
    });

    meta[slug] = {
        path: slug === 'home' ? '/' : `/${slug}/`,
        title: browserTitle(textOf(headTitle), titleKey ?? 'meta.title'),
        description: metaDescription,
        titleKey,
        descriptionKey,
        bodyClass: attr(body, 'class') ?? '',
        scripts,
        modules,
        importmap: resolveImportmap(importmap),
    };

    if (ARTICLE_SLUGS.includes(slug)) {
        const rows = {};
        for (const locale of translations.locales) {
            const dictionary = translations.combined[locale] ?? {};
            const localMain = localize(clone(main), dictionary);
            rewritePaths(localMain);

            const heading = findFirst(localMain, (node) => node.tag === 'h1');
            const hero = findFirst(
                localMain,
                (node) => node.tag === 'section' && (attr(node, 'class') ?? '').includes('article-hero'),
            );
            const standfirst = hero
                ? findFirst(hero, (node) => node.tag === 'p' && attr(node, 'class') === null)
                : null;

            const title = textOf(heading);
            const dek = textOf(standfirst);
            const description = descriptionKey && dictionary[descriptionKey] ? dictionary[descriptionKey] : dek;
            const rawTitle = titleKey && dictionary[titleKey] ? dictionary[titleKey] : title;

            rows[locale] = {
                title,
                dek,
                meta_title: browserTitle(rawTitle, titleKey ?? 'meta.title'),
                meta_description: description,
                body: innerHtml(localMain),
                sources: '',
                credits: '',
            };
        }

        articleSeeds[slug] = rows;
        continue;
    }

    const localMain = clone(main);
    rewritePaths(localMain);
    let bodyHtml = serialize(localMain);
    if (slug === 'market') {
        bodyHtml += SHOP_BLOCK;
    }

    const template = `<?php

declare(strict_types=1);

/**
 * Generated page template — ${slug}.
 *
 * Source of truth: source/pages/${file}
 * Regenerate with: npm run build
 *
 * @var array<string, mixed> $page
 * @var \\SoukAlAhad\\Support\\SiteContext $site
 */

?>
${bodyHtml}
`;

    await writeFile(path.join(templateDir, `${slug}.php`), template, 'utf8');
    written.push(`${slug}.php`);
}

const metaFile = `<?php

declare(strict_types=1);

/**
 * Generated page metadata.
 *
 * Source of truth: source/pages/*.html
 * Regenerate with: npm run build
 */

return ${phpValue(meta, 0)};
`;

await writeFile(path.join(templateDir, '_meta.php'), metaFile, 'utf8');

const seedFile = `<?php

declare(strict_types=1);

/**
 * Generated article seed data.
 *
 * Source of truth: source/pages/{${ARTICLE_SLUGS.join(', ')}}.html together with the
 * translation dictionaries in source/assets/js/. The wording is identical to the
 * wording the pages already ship, so the seeded articles stay source-backed.
 *
 * Regenerate with: npm run build
 */

return ${phpValue(articleSeeds, 0)};
`;

await writeFile(path.join(seedDir, 'articles.php'), seedFile, 'utf8');

console.log(`Generated ${written.length} page templates, _meta.php and seeds/data/articles.php`);
console.log(`Article slugs seeded: ${Object.keys(articleSeeds).join(', ')}`);
