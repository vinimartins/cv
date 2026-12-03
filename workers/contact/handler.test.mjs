import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validatePayload, buildEmail, escapeHtml, corsHeaders } from './handler.mjs';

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
