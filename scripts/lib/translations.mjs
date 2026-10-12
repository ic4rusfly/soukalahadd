/**
 * Reads the existing front-end translation dictionaries so the article seeds
 * use exactly the same wording as the shipped pages.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const locales = ['en', 'fr', 'ar', 'es', 'de', 'it'];

/**
 * Extracts the `window.SOUK_EXTRA_COPY = { pages: { en: {...} } }` style object
 * from a browser script without executing it.
 */
function extractObject(source, marker) {
    const start = source.indexOf(marker);
    if (start === -1) return null;
    const open = source.indexOf('{', start + marker.length);
    if (open === -1) return null;

    let depth = 0;
    let quote = null;
    for (let i = open; i < source.length; i += 1) {
        const char = source[i];
        if (quote) {
            if (char === '\\') {
                i += 1;
                continue;
            }
            if (char === quote) quote = null;
            continue;
        }
        if (char === '"' || char === "'" || char === '`') {
            quote = char;
            continue;
        }
        if (char === '{') depth += 1;
        if (char === '}') {
            depth -= 1;
            if (depth === 0) {
                return source.slice(open, i + 1);
            }
        }
    }
    return null;
}

/**
 * Evaluates a plain object literal of string values into a JavaScript object.
 * The dictionaries use only single-quoted keys and string values, so a
 * Function-based evaluation is safe and avoids a bundler dependency.
 */
function evaluateLiteral(literal) {
    const factory = new Function(`"use strict"; return (${literal});`);
    const value = factory();
    return value && typeof value === 'object' ? value : {};
}

function mergeDictionaries(base, extra) {
    const merged = {};
    for (const locale of Object.keys(base)) {
        merged[locale] = { ...(base[locale] ?? {}), ...(extra[locale] ?? {}) };
    }
    for (const locale of Object.keys(extra)) {
        merged[locale] = { ...(base[locale] ?? {}), ...(extra[locale] ?? {}) };
    }
    return merged;
}

let cached = null;

export async function loadTranslations() {
    if (cached) return cached;

    const appSource = await readFile(path.join(root, 'source/assets/js/app.js'), 'utf8');
    const extraSource = await readFile(path.join(root, 'source/assets/js/locales-extra.js'), 'utf8');
    const pagesSource = await readFile(path.join(root, 'source/assets/js/page-translations.js'), 'utf8');

    const appLiteral = extractObject(appSource, 'const COPY =') ?? extractObject(appSource, 'COPY =');
    const uiLiteral = extractObject(extraSource, 'ui:') ?? extractObject(extraSource, 'SOUK_EXTRA_COPY');
    const pagesLiteral = extractObject(pagesSource, 'pages:');

    const app = appLiteral ? evaluateLiteral(appLiteral) : {};
    const ui = uiLiteral ? evaluateLiteral(uiLiteral) : {};
    const pages = pagesLiteral ? evaluateLiteral(pagesLiteral) : {};

    const uiDictionary = ui.pages ? { ...ui } : { ...ui, pages: undefined };
    const combined = mergeDictionaries(app, pages);

    cached = {
        locales,
        app,
        ui: Object.fromEntries(
            locales.map((locale) => [locale, { ...(app[locale] ?? {}), ...(ui[locale] ?? {}) }]),
        ),
        pages: Object.fromEntries(
            locales.map((locale) => [locale, { ...(app[locale] ?? {}), ...(pages[locale] ?? {}) }]),
        ),
        combined: Object.fromEntries(
            locales.map((locale) => [locale, { ...(app[locale] ?? {}), ...(ui[locale] ?? {}), ...(pages[locale] ?? {}) }]),
        ),
        uiDictionary,
    };

    return cached;
}

export { root as repoRoot };
