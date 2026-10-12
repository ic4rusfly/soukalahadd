/**
 * Minimal, dependency-free HTML helpers for the build scripts.
 *
 * The authoring pages are well-formed HTML, so a small recursive parser is
 * enough. Text is preserved verbatim so entities and inline markup survive.
 */

const VOID_ELEMENTS = new Set([
    'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
    'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

/**
 * @typedef {{ type: 'root', children: Node[] }}
 * @typedef {{ type: 'text', value: string }}
 * @typedef {{ type: 'comment', value: string }}
 * @typedef {{ type: 'doctype', value: string }}
 * @typedef {{ type: 'element', tag: string, attrs: Array<[string, string|null]>, children: Node[], selfClosing: boolean }}
 * @typedef {object} Node
 */

export function parseHtml(html) {
    /** @type {Node} */
    const root = { type: 'root', children: [] };
    const stack = [root];
    let index = 0;

    const push = (node) => {
        const parent = stack[stack.length - 1];
        if (parent.type === 'element' || parent.type === 'root') {
            parent.children.push(node);
        }
    };

    while (index < html.length) {
        const next = html.indexOf('<', index);
        if (next === -1) {
            push({ type: 'text', value: html.slice(index) });
            break;
        }

        if (next > index) {
            push({ type: 'text', value: html.slice(index, next) });
        }

        if (html.startsWith('<!--', next)) {
            const end = html.indexOf('-->', next + 4);
            const stop = end === -1 ? html.length : end + 3;
            push({ type: 'comment', value: html.slice(next, stop) });
            index = stop;
            continue;
        }

        if (html.startsWith('<!', next)) {
            const end = html.indexOf('>', next);
            const stop = end === -1 ? html.length : end + 1;
            push({ type: 'doctype', value: html.slice(next, stop) });
            index = stop;
            continue;
        }

        const closing = html.startsWith('</', next);
        const nameStart = closing ? next + 2 : next + 1;
        const nameMatch = /^([a-zA-Z][a-zA-Z0-9:-]*)/.exec(html.slice(nameStart));
        if (!nameMatch) {
            push({ type: 'text', value: '<' });
            index = next + 1;
            continue;
        }

        const tag = nameMatch[1].toLowerCase();
        const afterName = nameStart + nameMatch[0].length;

        if (closing) {
            const end = html.indexOf('>', afterName);
            index = end === -1 ? html.length : end + 1;
            for (let depth = stack.length - 1; depth > 0; depth -= 1) {
                if (stack[depth].type === 'element' && stack[depth].tag === tag) {
                    stack.length = depth;
                    break;
                }
            }
            continue;
        }

        const tagEnd = findTagEnd(html, afterName);
        if (tagEnd === -1) {
            push({ type: 'text', value: html.slice(next) });
            break;
        }

        const raw = html.slice(afterName, tagEnd);
        const selfClosing = raw.trimEnd().endsWith('/');
        const attrs = parseAttributes(selfClosing ? raw.trimEnd().slice(0, -1) : raw);
        const node = { type: 'element', tag, attrs, children: [], selfClosing: selfClosing || VOID_ELEMENTS.has(tag) };
        push(node);
        if (!node.selfClosing) {
            stack.push(node);
        }
        index = tagEnd + 1;
    }

    return root;
}

function findTagEnd(html, from) {
    let quote = null;
    for (let i = from; i < html.length; i += 1) {
        const char = html[i];
        if (quote) {
            if (char === quote) quote = null;
            continue;
        }
        if (char === '"' || char === "'") {
            quote = char;
            continue;
        }
        if (char === '>') return i;
    }
    return -1;
}

export function parseAttributes(raw) {
    const attrs = [];
    const pattern = /([^\s=/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'`=<>]+)))?/g;
    let match;
    while ((match = pattern.exec(raw)) !== null) {
        if (!match[0].trim()) {
            pattern.lastIndex += 1;
            continue;
        }
        const name = match[1];
        if (!name || name === '/') continue;
        const value = match[2] ?? match[3] ?? match[4] ?? null;
        attrs.push([name, value]);
    }
    return attrs;
}

export function serialize(node) {
    switch (node.type) {
        case 'root':
            return node.children.map(serialize).join('');
        case 'text':
            return node.value;
        case 'raw':
            return node.value;
        case 'comment':
            return node.value;
        case 'doctype':
            return node.value;
        case 'element': {
            const attrs = node.attrs
                .map(([name, value]) => (value === null ? ` ${name}` : ` ${name}="${value}"`))
                .join('');
            if (node.selfClosing) {
                return `<${node.tag}${attrs} />`;
            }
            return `<${node.tag}${attrs}>${node.children.map(serialize).join('')}</${node.tag}>`;
        }
        default:
            return '';
    }
}

export function walk(node, visit) {
    if (node.type === 'element') visit(node);
    if (node.type === 'element' || node.type === 'root') {
        for (const child of node.children) walk(child, visit);
    }
}

export function attr(node, name) {
    const found = node.attrs.find(([key]) => key.toLowerCase() === name.toLowerCase());
    return found ? found[1] : null;
}

export function setAttr(node, name, value) {
    const index = node.attrs.findIndex(([key]) => key.toLowerCase() === name.toLowerCase());
    if (index === -1) node.attrs.push([name, value]);
    else node.attrs[index] = [name, value];
}

export function removeAttr(node, name) {
    node.attrs = node.attrs.filter(([key]) => key.toLowerCase() !== name.toLowerCase());
}

export function findFirst(node, predicate) {
    let found = null;
    const search = (current) => {
        if (found) return;
        if (current.type === 'element' && predicate(current)) {
            found = current;
            return;
        }
        if (current.type === 'element' || current.type === 'root') {
            for (const child of current.children) {
                search(child);
                if (found) return;
            }
        }
    };
    search(node);
    return found;
}

export function findAll(node, predicate, results = []) {
    if (node.type === 'element' && predicate(node)) results.push(node);
    if (node.type === 'element' || node.type === 'root') {
        for (const child of node.children) findAll(child, predicate, results);
    }
    return results;
}
