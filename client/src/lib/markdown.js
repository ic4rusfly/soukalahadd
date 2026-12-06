/**
 * Minimal, safe markdown pipeline for the guide articles.
 * Frontmatter (title/description/category/published) + a small markdown
 * subset: h2/h3, hr, ul/ol, blockquote, bold, italic, inline code, links.
 * HTML in source is escaped — articles are plain markdown, not raw HTML.
 */

export function parseFrontmatter(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!m) return { data: {}, body: raw };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { data, body: raw.slice(m[0].length) };
}

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Inline formatting on already-escaped text. */
function inline(s) {
  return s
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) => {
      const safe = /^(https?:\/\/|\/|#|mailto:)/.test(href) ? href : '#';
      const ext = /^https?:\/\//.test(safe);
      return `<a href="${esc(safe)}"${ext ? ' rel="noopener" target="_blank"' : ''}>${text}</a>`;
    });
}

/** Markdown → HTML. Deterministic; used by both SSR and the client. */
export function renderMarkdown(src) {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let list = null; // 'ul' | 'ol' | null
  let para = [];
  let quote = [];

  const closeList = () => {
    if (list) { out.push(`</${list}>`); list = null; }
  };
  const flushPara = () => {
    if (para.length) { out.push(`<p>${inline(esc(para.join(' ')))}</p>`); para = []; }
  };
  const flushQuote = () => {
    if (quote.length) {
      out.push(`<blockquote><p>${inline(esc(quote.join(' ')))}</p></blockquote>`);
      quote = [];
    }
  };
  const flushAll = () => { flushPara(); closeList(); flushQuote(); };

  for (const line of lines) {
    const t = line.trim();
    if (!t) { flushAll(); continue; }

    if (/^(-{3,}|\*{3,})$/.test(t)) { flushAll(); out.push('<hr>'); continue; }

    const h = /^(#{2,4})\s+(.*)$/.exec(t);
    if (h) {
      flushAll();
      const lvl = h[1].length;
      out.push(`<h${lvl}>${inline(esc(h[2]))}</h${lvl}>`);
      continue;
    }

    if (/^>\s?/.test(t)) {
      flushPara(); closeList();
      quote.push(t.replace(/^>\s?/, ''));
      continue;
    }
    flushQuote();

    const ul = /^[-*]\s+(.*)$/.exec(t);
    if (ul) {
      flushPara();
      if (list !== 'ul') { closeList(); out.push('<ul>'); list = 'ul'; }
      out.push(`<li>${inline(esc(ul[1]))}</li>`);
      continue;
    }

    const ol = /^\d+[.)]\s+(.*)$/.exec(t);
    if (ol) {
      flushPara();
      if (list !== 'ol') { closeList(); out.push('<ol>'); list = 'ol'; }
      out.push(`<li>${inline(esc(ol[1]))}</li>`);
      continue;
    }

    closeList();
    para.push(t);
  }
  flushAll();
  return out.join('\n');
}

/** Reading time in whole minutes (≈200 wpm), minimum 1. */
export function readingMinutes(body) {
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
