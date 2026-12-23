/**
 * Minimal, dependency-free Markdown renderer for publications.
 * Supports: #/##/### headings, paragraphs, **bold**, *italic*, [links](url),
 * - lists, > quotes, images ![alt](url). All HTML in the source is escaped
 * first, so output is safe.
 */
function esc(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function inline(s) {
  return s
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy" />')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

export function renderMarkdown(md) {
  const out = [];
  let para = [];
  let list = null; // 'ul' | 'ol' | null
  const flushPara = () => {
    if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; }
  };
  const flushList = () => {
    if (list) { out.push(`</${list}>`); list = null; }
  };

  for (const rawLine of String(md || '').split(/\r?\n/)) {
    const line = esc(rawLine.trimEnd());
    const li = line.match(/^[-*]\s+(.*)$/);
    const oli = line.match(/^\d+[.)]\s+(.*)$/);
    const h = line.match(/^(#{1,3})\s+(.*)$/);
    const quote = line.match(/^>\s+(.*)$/);

    if (!line.trim()) { flushPara(); flushList(); continue; }
    if (h) {
      flushPara(); flushList();
      const level = h[1].length;
      out.push(`<h${level + 1}>${inline(h[2])}</h${level + 1}>`);
      continue;
    }
    if (li || oli) {
      flushPara();
      const want = li ? 'ul' : 'ol';
      if (list !== want) { flushList(); out.push(`<${want}>`); list = want; }
      out.push(`<li>${inline((li || oli)[1])}</li>`);
      continue;
    }
    if (quote) {
      flushPara(); flushList();
      out.push(`<blockquote>${inline(quote[1])}</blockquote>`);
      continue;
    }
    flushList();
    para.push(line);
  }
  flushPara();
  flushList();
  return out.join('\n');
}
