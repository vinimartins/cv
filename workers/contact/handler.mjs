// Worker que recebe o formulário do portfólio e envia o e-mail.
// Não guarda dados: envia pelo binding send_email do Cloudflare Email Service.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TOPICS = ['job', 'project', 'consulting', 'other'];
const LIMITS = { name: 100, company: 120, email: 254, phone: 40, message: 4000 };

export function validatePayload(data) {
  const errors = [];
  if (!data || typeof data !== 'object') return ['payload'];
  const str = (k) => (typeof data[k] === 'string' ? data[k].trim() : '');
  if (str('name').length < 2 || str('name').length > LIMITS.name) errors.push('name');
  if (!EMAIL_RE.test(str('email')) || str('email').length > LIMITS.email) errors.push('email');
  if (str('message').length < 10 || str('message').length > LIMITS.message) errors.push('message');
  if (str('company').length > LIMITS.company) errors.push('company');
  if (str('phone').length > LIMITS.phone) errors.push('phone');
  if (!TOPICS.includes(data.topic)) errors.push('topic');
  if (data.consent !== true) errors.push('consent');
  // Campo honeypot: humanos não o preenchem.
  if (typeof data.website === 'string' && data.website.trim() !== '') errors.push('spam');
  return errors;
}

export function buildEmail(data, lang) {
  const pt = lang !== 'en';
  const topicLabel = {
    job: pt ? 'Vaga' : 'Job opportunity',
    project: pt ? 'Projeto' : 'Project',
    consulting: pt ? 'Consultoria' : 'Consulting',
    other: pt ? 'Outro' : 'Other',
  }[data.topic];
  const rows = [
    [pt ? 'Nome' : 'Name', data.name.trim()],
    [pt ? 'Empresa' : 'Company', data.company.trim() || (pt ? 'não informado' : 'not provided')],
    [pt ? 'E-mail' : 'Email', data.email.trim()],
    [pt ? 'Telefone' : 'Phone', data.phone.trim() || (pt ? 'não informado' : 'not provided')],
    [pt ? 'Assunto' : 'Topic', topicLabel],
  ];
  const text = [...rows.map(([k, v]) => `${k}: ${v}`), '', pt ? 'Mensagem:' : 'Message:', data.message.trim()].join('\n');
  const html = `<table style="font-family:system-ui,sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#475569"><b>${escapeHtml(k)}</b></td><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</table><p style="font-family:system-ui,sans-serif;white-space:pre-wrap">${escapeHtml(data.message.trim())}</p>`;
  const subject = pt ? `Contato pelo portfólio: ${data.name.trim()}` : `Portfolio contact: ${data.name.trim()}`;
  return { subject, text, html };
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function corsHeaders(origin, allowedOrigin) {
  const ok = origin === allowedOrigin;
  return {
    'Access-Control-Allow-Origin': ok ? origin : allowedOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}


export const RATE_LIMIT = { max: 5, windowSeconds: 600 };

/** Incrementa o contador do IP e devolve a contagem atual (por datacenter, via Cache API). */
export async function bumpRateCounter(cache, ip, windowSeconds = RATE_LIMIT.windowSeconds) {
  const key = new Request(`https://rate-limit.local/contact/${encodeURIComponent(ip)}`);
  const hit = await cache.match(key);
  const current = hit ? Number(await hit.text()) : 0;
  const next = current + 1;
  await cache.put(key, new Response(String(next), { headers: { 'Cache-Control': `max-age=${windowSeconds}` } }));
  return next;
}

export function isRateLimited(count, max = RATE_LIMIT.max) {
  return count > max;
}

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/**
 * Valida o token do Turnstile no servidor. Sem TURNSTILE_SECRET configurado,
 * a verificação é desligada (o site continua funcionando até o widget ser criado).
 */
export async function verifyTurnstile(token, secret, ip, fetchImpl = fetch) {
  if (!secret) return true;
  if (typeof token !== 'string' || token === '') return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip && ip !== 'unknown') body.set('remoteip', ip);
  const res = await fetchImpl(SITEVERIFY_URL, { method: 'POST', body });
  if (!res.ok) return false;
  const json = await res.json();
  return json?.success === true;
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || 'https://vinimartins.github.io';
    const origin = request.headers.get('Origin') || '';
    const headers = { ...corsHeaders(origin, allowedOrigin), 'Content-Type': 'application/json' };

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'POST') return new Response('{"error":"method"}', { status: 405, headers });
    if (origin !== allowedOrigin) return new Response('{"error":"origin"}', { status: 403, headers });

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const count = await bumpRateCounter(caches.default, ip);
    if (isRateLimited(count)) {
      return new Response('{"error":"rate_limited"}', { status: 429, headers: { ...headers, 'Retry-After': '600' } });
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return new Response('{"error":"json"}', { status: 400, headers });
    }
    const errors = validatePayload(data);
    if (errors.length) return new Response(JSON.stringify({ error: 'validation', fields: errors }), { status: 422, headers });

    let human = false;
    try {
      human = await verifyTurnstile(data.turnstileToken, env.TURNSTILE_SECRET, ip);
    } catch {
      human = false;
    }
    if (!human) return new Response('{"error":"captcha"}', { status: 403, headers });

    const lang = data.lang === 'en' ? 'en' : 'pt';
    const mail = buildEmail(data, lang);
    const replyTo = data.email.trim();

    const base = {
      to: env.CONTACT_TO,
      from: { email: env.CONTACT_FROM, name: 'Portfólio Vinícius' },
      replyTo,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    };
    try {
      // Tenta com cópia ao contratante. No plano gratuito do Cloudflare, só
      // destinatários verificados são aceitos; nesse caso reenvia só ao dono.
      let result;
      try {
        result = await env.EMAIL.send({ ...base, cc: replyTo });
      } catch (e) {
        if (e?.code !== 'E_RECIPIENT_PLAN_RESTRICTED') throw e;
        console.warn('cc_skipped_plan_restricted');
        result = await env.EMAIL.send(base);
      }
      if (!result?.messageId) return new Response('{"error":"provider"}', { status: 502, headers });
    } catch (e) {
      // Não registra conteúdo do formulário; só o código de erro.
      console.error('send_error', e?.code || e?.name || 'unknown');
      return new Response('{"error":"provider"}', { status: 502, headers });
    }
    return new Response('{"ok":true}', { status: 200, headers });
  },
};
