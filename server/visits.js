/**
 * First-party, cookieless visit collection (privacy-friendly, GDPR-friendly):
 * POST /api/collect with { path, ref, lang, utm, screen } — no cookies, no
 * PII, no persistent identifiers. Device parsed from the User-Agent class,
 * source classified from referrer/UTM, country from the edge geo header
 * (Vercel / Cloudflare). Stored in MySQL (DB_* env) or Supabase (SUPABASE_*
 * env); a bounded in-memory ring otherwise. Powers the Statistics dashboard
 * inside /admin.
 */
import { hasMySQL, query, iso } from './mysql.js';

const MAX = 20000;
const memory = [];

const RE = { mobile: /(iPhone|iPod|Android(?!.*Tablet)|Windows Phone|BlackBerry|Opera Mini|Mobile)/i,
             tablet: /(iPad|Tablet|PlayBook|Silk|Kindle)/i };

function classifyDevice(ua = '') {
  if (RE.tablet.test(ua)) return 'tablet';
  if (RE.mobile.test(ua)) return 'phone';
  return 'pc';
}

function classifySource(ref, utm) {
  const r = String(ref || '').toLowerCase();
  if (utm) {
    const u = String(utm).toLowerCase();
    if (u.includes('google') && u.includes('ads')) return 'google-ads';
    if (u.includes('google')) return 'google';
    if (['facebook', 'instagram', 'whatsapp', 'twitter', 'x', 'tiktok', 'snapchat'].some((s) => u.includes(s))) return 'social';
    return 'campaign';
  }
  if (!r) return 'direct';
  if (r.includes('google.')) return 'google';
  if (r.includes('bing.') || r.includes('yandex.') || r.includes('duckduckgo.')) return 'search';
  if (['facebook', 'instagram', 'whatsapp', 'twitter', 't.co', 'tiktok', 'snapchat'].some((s) => r.includes(s))) return 'social';
  if (r.includes('soukalahad')) return 'internal';
  return 'referral';
}

export function createCollectHandler({ visits }) {
  return (req, res) => {
    const { path: p, ref, lang, utm, screen } = req.body || {};
    if (!p || String(p).length > 300 || !String(p).startsWith('/')) {
      return res.status(400).json({ ok: false });
    }
    const country =
      req.headers['x-vercel-ip-country'] || req.headers['cf-ip-country'] || null;
    const row = {
      path: String(p).slice(0, 300),
      ref: String(ref || '').slice(0, 300),
      lang: String(lang || '').slice(0, 5),
      source: classifySource(ref, utm),
      device: classifyDevice(req.headers['user-agent']),
      country,
      screen: String(screen || '').slice(0, 12),
      at: new Date().toISOString(),
    };
    visits.add(row).catch(() => {});
    res.json({ ok: true });
  };
}

export function createVisitsStore() {
  const hasSupabase = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  let sb = null;
  const client = () => {
    if (!sb) {
      // lazy import — keeps the memory-only path dependency-free
      return import('@supabase/supabase-js').then(({ createClient }) => {
        sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
          auth: { persistSession: false },
        });
        return sb;
      });
    }
    return Promise.resolve(sb);
  };

  return {
    async add(row) {
      if (hasMySQL()) {
        try {
          await query(
            'INSERT INTO visits (path, ref, lang, source, device, country, screen) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [row.path, row.ref, row.lang, row.source, row.device, row.country, row.screen],
          );
          return;
        } catch { /* fall through to memory */ }
      }
      if (hasSupabase) {
        try { await (await client()).from('visits').insert(row); return; } catch { /* fall through */ }
      }
      memory.push(row);
      if (memory.length > MAX) memory.splice(0, memory.length - MAX);
    },
    async summarize(days = 30) {
      let rows = memory;
      if (hasMySQL()) {
        try {
          const since = new Date(Date.now() - days * 86400_000);
          const dbRows = await query(
            'SELECT path, ref, lang, source, device, country, at FROM visits WHERE at >= ? LIMIT 50000',
            [since],
          );
          rows = dbRows.map((r) => ({ ...r, at: iso(r.at) }));
        } catch { /* memory fallback */ }
      } else if (hasSupabase) {
        try {
          const since = new Date(Date.now() - days * 86400_000).toISOString();
          const { data } = await (await client())
            .from('visits').select('path,ref,lang,source,device,country,at')
            .gte('at', since).limit(50000);
          if (data) rows = data;
        } catch { /* memory fallback */ }
      }
      const cutoff = Date.now() - days * 86400_000;
      rows = rows.filter((r) => new Date(r.at).getTime() >= cutoff);
      return summarize(rows, days);
    },
  };
}

function summarize(rows, days) {
  const byDay = new Map();
  const top = { path: new Map(), source: new Map(), device: new Map(), lang: new Map(), country: new Map(), ref: new Map() };
  for (const r of rows) {
    const day = String(r.at).slice(0, 10);
    byDay.set(day, (byDay.get(day) || 0) + 1);
    for (const [k, m] of [
      ['path', top.path], ['source', top.source], ['device', top.device],
      ['lang', top.lang], ['country', top.country],
    ]) {
      const key = r[k] || '—';
      m.set(key, (m.get(key) || 0) + 1);
    }
    if (r.ref) {
      try {
        const host = new URL(r.ref).hostname.replace(/^www\./, '');
        top.ref.set(host, (top.ref.get(host) || 0) + 1);
      } catch { /* malformed */ }
    }
  }
  const sorted = (m, n = 8) =>
    [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n)
      .map(([k, v]) => ({ label: k, count: v }));

  // fill the day series (missing days = 0)
  const series = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 86400_000).toISOString().slice(0, 10);
    series.push({ day: d, count: byDay.get(d) || 0 });
  }
  return {
    total: rows.length,
    series,
    pages: sorted(top.path),
    sources: sorted(top.source),
    devices: sorted(top.device),
    langs: sorted(top.lang),
    countries: sorted(top.country, 10),
    referrers: sorted(top.ref),
  };
}
