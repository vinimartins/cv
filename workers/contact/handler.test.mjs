import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validatePayload, buildEmail, escapeHtml, corsHeaders, bumpRateCounter, isRateLimited } from './handler.mjs';

const ok = {
  name: 'Ana Souza', company: 'Acme', email: 'ana@acme.com.br', phone: '',
  topic: 'job', message: 'Gostaria de conversar sobre uma vaga.', consent: true, lang: 'pt',
};

test('aceita payload válido', () => {
  assert.deepEqual(validatePayload(ok), []);
});

test('rejeita campos inválidos, consentimento ausente e honeypot preenchido', () => {
  assert.deepEqual(validatePayload({ ...ok, email: 'x', consent: false }), ['email', 'consent']);
  assert.deepEqual(validatePayload({ ...ok, topic: 'hack' }), ['topic']);
  assert.deepEqual(validatePayload({ ...ok, website: 'http://spam' }), ['spam']);
});

test('escapa HTML do conteúdo do e-mail', () => {
  assert.equal(escapeHtml('<script>"x"&'), '&lt;script&gt;&quot;x&quot;&amp;');
  const mail = buildEmail({ ...ok, message: '<b>oi</b> mensagem longa' }, 'pt');
  assert.ok(!mail.html.includes('<b>oi</b>'));
  assert.match(mail.subject, /Ana Souza/);
});

test('CORS só libera a origem configurada', () => {
  const h = corsHeaders('https://evil.example', 'https://vinimartins.github.io');
  assert.equal(h['Access-Control-Allow-Origin'], 'https://vinimartins.github.io');
});

test('limite por IP bloqueia após o máximo na janela', async () => {
  const store = new Map();
  const cache = {
    match: async (key) => (store.has(key.url) ? new Response(store.get(key.url)) : undefined),
    put: async (key, res) => store.set(key.url, await res.text()),
  };
  const counts = [];
  for (let i = 0; i < 6; i++) counts.push(await bumpRateCounter(cache, '1.2.3.4'));
  assert.deepEqual(counts, [1, 2, 3, 4, 5, 6]);
  assert.equal(isRateLimited(5), false);
  assert.equal(isRateLimited(6), true);
  assert.equal(await bumpRateCounter(cache, '5.6.7.8'), 1);
});


import { verifyTurnstile } from './handler.mjs';

test('verifyTurnstile: sem segredo, não exige token', async () => {
  assert.equal(await verifyTurnstile(undefined, '', '1.2.3.4'), true);
});

test('verifyTurnstile: sem token com segredo configurado, recusa', async () => {
  assert.equal(await verifyTurnstile('', 'secret', '1.2.3.4'), false);
});

test('verifyTurnstile: aceita quando o Cloudflare responde success', async () => {
  let sent;
  const fakeFetch = async (url, init) => {
    sent = { url, body: init.body.toString() };
    return { ok: true, json: async () => ({ success: true }) };
  };
  assert.equal(await verifyTurnstile('tok', 'sec', '1.2.3.4', fakeFetch), true);
  assert.match(sent.url, /siteverify$/);
  assert.match(sent.body, /secret=sec/);
  assert.match(sent.body, /response=tok/);
});

test('verifyTurnstile: recusa quando o Cloudflare responde falha', async () => {
  const fakeFetch = async () => ({ ok: true, json: async () => ({ success: false }) });
  assert.equal(await verifyTurnstile('tok', 'sec', '1.2.3.4', fakeFetch), false);
});
