'use strict';
/* Vercel serverless function: receives the contact form and emails it via Resend.
   Needs ONE environment variable in Vercel: RESEND_API_KEY.
   Optional: CONTACT_TO (default below) and CONTACT_FROM (default: Resend's test sender). */

const TO = process.env.CONTACT_TO || 'germanx90@gmail.com';
const FROM = process.env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();            // ip -> timestamps (best effort: per warm instance)

const oneLine = (s, max) => String(s ?? '').replace(/[\r\n\t]+/g, ' ').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, max);
const multiLine = (s, max) => String(s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 500) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return list.length > MAX_PER_WINDOW;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const send = (code, obj) => res.status(code).json(obj);

  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return send(405, { ok: false, error: 'method' }); }

  // same-origin only
  const origin = req.headers.origin;
  if (origin) {
    let ok = false;
    try { ok = new URL(origin).host === req.headers.host; } catch { /* invalid */ }
    if (!ok) return send(403, { ok: false, error: 'origin' });
  }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body && typeof body === 'object' ? body : {};

  if (body.website) return send(200, { ok: true });                       // honeypot: pretend, send nothing
  if (!(Number(body.elapsed) >= 2000)) return send(400, { ok: false, error: 'too_fast' });

  const name = oneLine(body.name, 80);
  const email = oneLine(body.email, 120);
  const message = multiLine(body.message, 2000);
  const lang = body.lang === 'es' ? 'es' : 'en';
  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) return send(400, { ok: false, error: 'invalid' });

  const ip = oneLine((req.headers['x-forwarded-for'] || '').split(',')[0], 64) || (req.socket && req.socket.remoteAddress) || 'unknown';
  if (limited(ip)) return send(429, { ok: false, error: 'rate' });

  const key = process.env.RESEND_API_KEY;
  if (!key) return send(503, { ok: false, error: 'not_configured' });

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: `Portfolio contact: ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nLanguage: ${lang}\n\n${message}\n`
      }),
      signal: ctrl.signal
    });
    if (!r.ok) { console.error('resend status', r.status); return send(502, { ok: false, error: 'provider' }); }
    return send(200, { ok: true });
  } catch (err) {
    console.error('contact send failed:', err && err.name);
    return send(502, { ok: false, error: 'provider' });
  } finally {
    clearTimeout(timer);
  }
};
