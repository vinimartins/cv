import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  buildWhatsappText,
  buildWhatsappUrl,
  validateContactRequest,
  type ContactRequest,
} from './contact.ts';

const base: ContactRequest = {
  name: 'Ana Souza',
  company: 'Acme',
  email: 'ana@acme.com.br',
  phone: '',
  topic: 'job',
  message: 'Gostaria de conversar sobre uma vaga de engenharia.',
  consent: true,
};

test('valida campos obrigatórios e consentimento', () => {
  assert.deepEqual(validateContactRequest(base), {});
  const errors = validateContactRequest({ ...base, name: 'A', email: 'x', message: 'curta', consent: false });
  assert.deepEqual(errors, { name: true, email: true, message: true, consent: true });
});

test('texto do WhatsApp tem negrito e campos formatados', () => {
  const text = buildWhatsappText(base, 'pt');
  assert.match(text, /^\*Novo contato pelo portfólio\*/);
  assert.match(text, /\*Nome:\* Ana Souza/);
  assert.match(text, /\*Telefone:\* não informado/);
  assert.match(text, /\*Assunto:\* Vaga/);
});

test('URL do WhatsApp codifica o texto', () => {
  const url = buildWhatsappUrl('https://wa.me/5511971919069', 'olá & tchau');
  assert.equal(url, 'https://wa.me/5511971919069?text=ol%C3%A1%20%26%20tchau');
});

test('mailto envia para o dono com cópia para o contratante', () => {
  const url = buildMailtoUrl('vinimanara@hotmail.com', base, 'pt');
  assert.ok(url.startsWith('mailto:vinimanara@hotmail.com?'));
  const params = new URLSearchParams(url.split('?')[1]);
  assert.equal(params.get('cc'), 'ana@acme.com.br');
  assert.match(params.get('subject') ?? '', /Ana Souza/);
  assert.ok(!url.includes('+'), 'espaços devem ser %20');
});
