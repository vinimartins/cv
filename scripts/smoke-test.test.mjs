import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extractAssetPaths, extractChunkNames, fetchWithRetry, runSmokeTest } from './smoke-test.mjs';

const HTML = `<html><head><link rel="stylesheet" href="/cv/assets/index.css"><script type="module" src="/cv/assets/index-1.js"></script></head><body><div id="root"></div></body></html>`;

test('extrai script e CSS do HTML, ignorando URLs externas', () => {
  const html = HTML + '<link rel="stylesheet" href="https://fonts.googleapis.com/x.css">';
  assert.deepEqual(extractAssetPaths(html), ['/cv/assets/index-1.js', '/cv/assets/index.css']);
});

test('extrai chunks de import() dinâmico sem duplicar', () => {
  const js = 'import(`./A-1.js`).then(); import(`./B-2.js`); import(`./A-1.js`);';
  assert.deepEqual(extractChunkNames(js), ['A-1.js', 'B-2.js']);
});

test('fetchWithRetry tenta de novo até dar certo', async () => {
  let calls = 0;
  const fakeFetch = async () => {
    calls++;
    return calls < 3 ? { ok: false, status: 404 } : { ok: true, text: async () => 'ok' };
  };
  const text = await fetchWithRetry('https://x/y', { fetchImpl: fakeFetch, delayMs: 0, sleep: async () => {} });
  assert.equal(text, 'ok');
  assert.equal(calls, 3);
});

test('runSmokeTest aponta chunk ausente', async () => {
  const files = {
    'https://site/cv/': HTML,
    'https://site/cv/assets/index-1.js': 'import(`./Missing-9.js`)',
    'https://site/cv/assets/index.css': 'body{}',
  };
  const fakeFetch = async (url) => (files[url] !== undefined ? { ok: true, text: async () => files[url] } : { ok: false, status: 404 });
  const problems = await runSmokeTest('https://site/cv', { fetchImpl: fakeFetch, attempts: 1, delayMs: 0, sleep: async () => {} });
  assert.equal(problems.length, 1);
  assert.match(problems[0], /Missing-9\.js/);
});

test('runSmokeTest passa quando tudo existe', async () => {
  const files = {
    'https://site/cv/': HTML,
    'https://site/cv/assets/index-1.js': 'import(`./Ok-2.js`)',
    'https://site/cv/assets/index.css': 'body{}',
    'https://site/cv/assets/Ok-2.js': 'x',
  };
  const fakeFetch = async (url) => (files[url] !== undefined ? { ok: true, text: async () => files[url] } : { ok: false, status: 404 });
  assert.deepEqual(await runSmokeTest('https://site/cv/', { fetchImpl: fakeFetch, attempts: 1, delayMs: 0, sleep: async () => {} }), []);
});
