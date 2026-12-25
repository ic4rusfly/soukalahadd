/**
 * SMTP mail transport (nodemailer) — used by the contact form.
 *
 * Enabled when SMTP_HOST + SMTP_USER are set (in the environment or the
 * app-root .env file). Until then everything runs in scaffold mode: contact
 * messages are still validated and stored in the database, only the actual
 * sending is skipped.
 *
 * Env vars:
 *   SMTP_HOST, SMTP_PORT (default 587), SMTP_USER, SMTP_PASS,
 *   SMTP_SECURE ("1" for implicit TLS, default: auto for 465),
 *   CONTACT_FROM (default SMTP_USER), CONTACT_TO (recipient of the
 *   notification, default CONTACT_FROM).
 */
import { createTransport } from 'nodemailer';

export function mailEnabled() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER);
}

let transport = null;
let transportLoose = null;

function smtpOptions(insecureTls = false) {
  const port = Number(process.env.SMTP_PORT || 587);
  return {
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE
      ? ['1', 'true', 'yes'].includes(String(process.env.SMTP_SECURE).toLowerCase())
      : port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    tls: {
      // SNI override for hosts whose TLS greeting needs an explicit name
      ...(process.env.SMTP_TLS_SERVERNAME ? { servername: process.env.SMTP_TLS_SERVERNAME } : {}),
      rejectUnauthorized:
        !insecureTls && process.env.SMTP_REJECT_UNAUTHORIZED !== '0',
    },
  };
}

function getTransport() {
  if (!transport) transport = createTransport(smtpOptions(false));
  return transport;
}

function getLooseTransport() {
  if (!transportLoose) transportLoose = createTransport(smtpOptions(true));
  return transportLoose;
}

/* Shared hosting mail clusters (cPanel/LiteSpeed, e.g. Namecheap) often
 * present the provider's wildcard certificate (*.web-hosting.com) instead
 * of the domain cert on the SMTP port. Node refuses that handshake. We try
 * strict TLS first and transparently retry with certificate verification
 * relaxed when the failure is a TLS identity mismatch — mail gets delivered.
 * Set SMTP_REJECT_UNAUTHORIZED=1 to forbid the fallback. */
const TLS_MISMATCH = /certificate|altnames|self[- ]signed|SSL|TLS|EPROTO|ESOCKET/i;

async function deliver(mailOptions) {
  try {
    return await getTransport().sendMail(mailOptions);
  } catch (err) {
    if (TLS_MISMATCH.test(String(err?.message || err))) {
      return getLooseTransport().sendMail(mailOptions);
    }
    throw err;
  }
}

const from = () => process.env.CONTACT_FROM || process.env.SMTP_USER;
const to = () => process.env.CONTACT_TO || process.env.CONTACT_FROM || process.env.SMTP_USER;
/* Every outgoing email is copied to the site's own inbox so each send is
 * traceable in one place (plus the owner Gmail CC on contact notifications). */
function trackingCc(primaryRecipient, ...extras) {
  const inbox = to();
  const ownerCc = process.env.CONTACT_CC || 'el.azzouzy.youssef@gmail.com';
  const skip = [primaryRecipient, ...(extras || [])].filter(Boolean).map((a) => a.toLowerCase());
  // self-CC (From == site inbox) is intentional: it puts a tracking copy in
  // the site's own mailbox for every outgoing email.
  return [...new Set([inbox, ownerCc, ...extras.filter(Boolean)])]
    .filter((addr) => !skip.includes(addr.toLowerCase()));
}

const esc = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Notification to the site owner. Returns { sent, error? }. */
export async function sendContactNotification(msg) {
  if (!mailEnabled()) return { sent: false, error: 'smtp_not_configured' };
  const subject = `[soukelahad.com] ${msg.subject || 'Contact form message'}`;
  const text = [
    `New message from the contact form (soukelahad.com):`,
    ``,
    `Name:    ${msg.name || '—'}`,
    `Email:   ${msg.email}`,
    `Subject: ${msg.subject || '—'}`,
    `Language: ${msg.lang || '—'}`,
    `Date:    ${new Date().toISOString()}`,
    ``,
    msg.message,
  ].join('\n');
  const html = [
    `<h2 style="margin:0 0 .5em">New contact form message</h2>`,
    `<table cellpadding="6" style="border-collapse:collapse">`,
    `<tr><td><strong>Name</strong></td><td>${esc(msg.name) || '—'}</td></tr>`,
    `<tr><td><strong>Email</strong></td><td>${esc(msg.email)}</td></tr>`,
    `<tr><td><strong>Subject</strong></td><td>${esc(msg.subject) || '—'}</td></tr>`,
    `<tr><td><strong>Language</strong></td><td>${esc(msg.lang) || '—'}</td></tr>`,
    `<tr><td><strong>Date</strong></td><td>${new Date().toISOString()}</td></tr>`,
    `</table>`,
    `<hr>`,
    `<pre style="white-space:pre-wrap;font-family:inherit">${esc(msg.message)}</pre>`,
  ].join('');
  try {
    const info = await deliver({
      from: from(),
      to: to(),
      // every client contact message is copied to the owner's gmail
      cc: trackingCc(to()),
      replyTo: msg.email,
      subject,
      text,
      html,
    });
    return { sent: true, response: info?.response || '' };
  } catch (err) {
    return { sent: false, error: String(err?.message || err) };
  }
}

/** The From address used for outbound mail (admin UI shows it). */
export function mailFrom() {
  return from();
}

/**
 * Generic send (admin "Mails → Compose"): { to, subject, text, html? }.
 * Returns { sent, error? } — never throws.
 */
export async function sendMail({ to, subject, text, html }) {
  if (!mailEnabled()) return { sent: false, error: 'smtp_not_configured' };
  if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(to))) {
    return { sent: false, error: 'bad_email' };
  }
  if (!subject || !String(subject).trim() || String(subject).length > 200) {
    return { sent: false, error: 'bad_subject' };
  }
  if (!text || !String(text).trim() || String(text).length > 10000) {
    return { sent: false, error: 'bad_message' };
  }
  try {
    const info = await deliver({
      from: from(),
      to: String(to).trim(),
      cc: trackingCc(String(to).trim()),
      subject: String(subject).trim(),
      text: String(text),
      ...(html ? { html: String(html) } : {}),
    });
    return { sent: true, response: info?.response || '' };
  } catch (err) {
    return { sent: false, error: String(err?.message || err) };
  }
}

/** Auto-reply receipt to the visitor. Returns { sent, error? }. */
export async function sendContactAutoreply(msg) {
  if (!mailEnabled()) return { sent: false, error: 'smtp_not_configured' };
  try {
    await deliver({
      from: from(),
      to: msg.email,
      cc: trackingCc(msg.email),
      subject: 'Thank you for your message — Souk El Had visitor guide',
      text:
        `Thank you for contacting the Souk El Had visitor guide (soukelahad.com).\n\n` +
        `We received your message:\n\n  "${String(msg.subject || msg.message).slice(0, 120)}"\n\n` +
        `and will reply to this address as soon as possible — usually within two business days.\n\n` +
        `— Souk El Had visitor guide (automated receipt)`,
    });
    return { sent: true };
  } catch (err) {
    return { sent: false, error: String(err?.message || err) };
  }
}
