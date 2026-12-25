/**
 * Tiny fetch wrapper for the /api/admin endpoints: sends the CSRF header
 * (double-submit cookie), throws on non-ok with the server's error code.
 */

function readCookie(name) {
  const m = document.cookie.split(/;\s*/).find((c) => c.startsWith(name + '='));
  return m ? m.slice(name.length + 1) : '';
}

async function call(path, { method = 'GET', body, _retried } = {}) {
  const res = await fetch('/api/admin' + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(readCookie('admin_csrf') ? { 'X-CSRF-Token': readCookie('admin_csrf') } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  let data = {};
  try { data = await res.json(); } catch { /* empty body */ }
  if (!res.ok && !data.ok) {
    // A 'csrf' rejection means our token cookie went stale (e.g. kept from a
    // previous deployment). Re-mint it via the server and retry once.
    if (res.status === 403 && data.error === 'csrf' && method !== 'GET' && !_retried) {
      try { await fetch('/api/admin/csrf'); } catch { /* session may be gone */ }
      return call(path, { method, body, _retried: true });
    }
    const err = new Error(data.error || 'request_failed');
    err.code = data.error;
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const adminApi = {
  login: (payload) => call('/login', { method: 'POST', body: payload }),
  me: () => call('/me'),
  logout: () => call('/logout', { method: 'POST' }),
  users: () => call('/users'),
  createUser: (u) => call('/users', { method: 'POST', body: u }),
  patchUser: (id, patch) => call(`/users/${encodeURIComponent(id)}`, { method: 'PATCH', body: patch }),
  deleteUser: (id) => call(`/users/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  publications: () => call('/publications'),
  savePublication: (p) => call('/publications', { method: 'POST', body: p }),
  deletePublication: (id) => call(`/publications/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  subscribers: () => call('/subscribers'),
  deleteSubscriber: (email) => call(`/subscribers/${encodeURIComponent(email)}`, { method: 'DELETE' }),
  messages: () => call('/messages'),
  deleteMessage: (id) => call(`/messages/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  mailStatus: () => call('/mail-status'),
  sendMail: (payload) => call('/send-mail', { method: 'POST', body: payload }),
  stats: (days = 30) => call(`/stats?days=${days}`),
  settings: () => call('/settings'),
  saveSettings: (patch) => call('/settings', { method: 'POST', body: patch }),
};
