import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildPhone, phoneDigitsValid } from './phone.ts';
import { defaultCountryFor, dialCodeFor } from '../data/countries.ts';
import { validateContactRequest, type ContactRequest } from './contact.ts';

const base: ContactRequest = {
  name: 'Ana Souza', company: '', email: 'ana@acme.com.br', phone: '',
  topic: 'job', message: 'Gostaria de conversar sobre uma vaga.', consent: true,
};

test('monta o telefone com o código do país', () => {
  assert.equal(buildPhone('55', ' 11 91234-5678 '), '+55 11 91234-5678');
  assert.equal(buildPhone('55', '   '), '');
  assert.equal(dialCodeFor('BR'), '55');
  assert.equal(dialCodeFor('PT'), '351');
});

test('telefone é opcional, mas precisa ter de 10 a 15 dígitos quando preenchido', () => {
  assert.equal(phoneDigitsValid('+55 11 91234-5678'), true);
  assert.equal(phoneDigitsValid('+55 11 9123'), false);
  assert.equal(phoneDigitsValid('+1234567890123456'), false);
  assert.deepEqual(validateContactRequest({ ...base, phone: '' }), {});
  assert.deepEqual(validateContactRequest({ ...base, phone: '+55 11 9123' }), { phone: true });
});

test('país padrão acompanha o idioma e o navegador', () => {
  assert.equal(defaultCountryFor('pt', 'en-US'), 'BR');
  assert.equal(defaultCountryFor('en', 'pt-PT'), 'PT');
  assert.equal(defaultCountryFor('en', 'de-DE'), 'DE');
  assert.equal(defaultCountryFor('en', ''), 'US');
});
