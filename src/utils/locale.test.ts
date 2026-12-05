import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isInBrazil, languageFromCoordinates } from './locale.ts';

test('coordenadas de cidades brasileiras resolvem para pt', () => {
  assert.equal(languageFromCoordinates(-23.5505, -46.6333), 'pt'); // São Paulo
  assert.equal(languageFromCoordinates(-3.7319, -38.5267), 'pt'); // Fortaleza
  assert.equal(languageFromCoordinates(-30.0346, -51.2177), 'pt'); // Porto Alegre
});

test('coordenadas fora do Brasil resolvem para en', () => {
  assert.equal(languageFromCoordinates(40.7128, -74.006), 'en'); // Nova York
  assert.equal(languageFromCoordinates(51.5074, -0.1278), 'en'); // Londres
  assert.equal(languageFromCoordinates(-34.6037, -58.3816), 'en'); // Buenos Aires
});

test('limites da caixa são incluídos', () => {
  assert.equal(isInBrazil(-33.75, -73.99), true);
  assert.equal(isInBrazil(5.27, -34.79), true);
  assert.equal(isInBrazil(5.3, -50), false);
});

import { languageFromBrowserHints } from './locale.ts';

test('idioma sugerido pelo fuso horário do Brasil ou pelo navegador em português', () => {
  assert.equal(languageFromBrowserHints(['en-US'], 'America/Sao_Paulo'), 'pt');
  assert.equal(languageFromBrowserHints(['pt-BR'], 'Europe/Paris'), 'pt');
  assert.equal(languageFromBrowserHints(['pt'], undefined), 'pt');
  assert.equal(languageFromBrowserHints(['en-US'], 'Europe/London'), null);
  assert.equal(languageFromBrowserHints([], undefined), null);
});
