import { test } from 'node:test';
import assert from 'node:assert/strict';
import { segmentText } from './glossary.ts';

test('marca termos técnicos e mantém o restante do texto', () => {
  const segs = segmentText('Usa RLS e HMAC no Supabase.', 'pt');
  const terms = segs.filter((s) => s.explanation).map((s) => s.text);
  assert.deepEqual(terms, ['RLS', 'HMAC', 'Supabase']);
  assert.equal(segs.map((s) => s.text).join(''), 'Usa RLS e HMAC no Supabase.');
});

test('não marca palavras dentro de outras palavras', () => {
  const segs = segmentText('Ciclo, vintage e cidade', 'pt');
  assert.equal(segs.filter((s) => s.explanation).length, 0);
});

test('prefere o termo mais longo e usa a explicação do idioma', () => {
  const [term] = segmentText('Cloudflare Workers', 'en').filter((s) => s.explanation);
  assert.equal(term.text, 'Cloudflare Workers');
  assert.match(term.explanation ?? '', /Serverless/);
});

test('texto sem termos vira um único trecho', () => {
  assert.deepEqual(segmentText('Olá mundo', 'pt'), [{ text: 'Olá mundo' }]);
});

test('explica só a primeira ocorrência de cada termo', () => {
  const segs = segmentText('RLS e depois RLS de novo', 'pt');
  assert.equal(segs.filter((s) => s.explanation).length, 1);
  const all = segmentText('RLS e depois RLS de novo', 'pt', false);
  assert.equal(all.filter((s) => s.explanation).length, 2);
});
