import assert from 'node:assert/strict';
import test from 'node:test';
import worker, {
  languageForBrowser,
  languageForCountry,
  manualLanguagePreference,
} from './worker.js';

function makeRequest(url, { country = null, cookie = '', acceptLanguage = '' } = {}) {
  return {
    url,
    headers: new Headers({
      ...(cookie ? { cookie } : {}),
      ...(acceptLanguage ? { 'accept-language': acceptLanguage } : {}),
    }),
    cf: { country },
  };
}

test('maps Portuguese-speaking countries to the existing Portuguese locale', () => {
  for (const country of ['BR', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL', 'GQ', 'MO']) {
    assert.equal(languageForCountry(country), 'pt', country);
  }
  assert.equal(languageForCountry('PT'), 'en', 'Portugal uses no PT-PT copy yet');
});

test('uses English for other or unavailable country codes', () => {
  assert.equal(languageForCountry('US'), 'en');
  assert.equal(languageForCountry(null), 'en');
  assert.equal(languageForCountry(undefined), 'en');
});

test('matches compatible browser languages by quality before country fallback', () => {
  assert.equal(
    languageForBrowser(makeRequest('https://portfolio.test/', {
      acceptLanguage: 'fr-CA, pt-BR;q=0.9, en-US;q=0.8',
    })),
    'pt',
  );
  assert.equal(
    languageForBrowser(makeRequest('https://portfolio.test/', {
      acceptLanguage: 'pt-PT,pt;q=0.9,en-US;q=0.8',
      country: 'PT',
    })),
    'en',
  );
  assert.equal(
    languageForBrowser(makeRequest('https://portfolio.test/', {
      acceptLanguage: 'pt',
      country: 'BR',
    })),
    'pt',
  );
  assert.equal(
    languageForBrowser(makeRequest('https://portfolio.test/', {
      acceptLanguage: 'pt;q=0.8, en;q=0.9',
    })),
    'en',
  );
  assert.equal(
    languageForBrowser(makeRequest('https://portfolio.test/', {
      acceptLanguage: 'pt;q=0',
      country: 'BR',
    })),
    null,
  );
});

test('reads only supported explicit language preferences from cookies', () => {
  const request = makeRequest('https://portfolio.test/', {
    cookie: 'theme=dark; portfolio-language=pt; session=abc',
  });
  assert.equal(manualLanguagePreference(request), 'pt');
  assert.equal(
    manualLanguagePreference(makeRequest('https://portfolio.test/', {
      cookie: 'portfolio-language=fr',
    })),
    null,
  );
});

test('redirects the root to the country locale without caching the decision', async () => {
  const response = await worker.fetch(makeRequest('https://portfolio.test/?from=linkedin', {
    country: 'BR',
  }), {
    ASSETS: { fetch: () => new Response('unexpected static response') },
  });

  assert.equal(response.status, 302);
  assert.equal(response.headers.get('location'), 'https://portfolio.test/pt/?from=linkedin');
  assert.equal(response.headers.get('cache-control'), 'private, no-store');
});

test('browser language takes precedence over the country fallback', async () => {
  const response = await worker.fetch(makeRequest('https://portfolio.test/', {
    country: 'BR',
    acceptLanguage: 'en-US,en;q=0.9',
  }), {
    ASSETS: { fetch: () => new Response('unexpected static response') },
  });

  assert.equal(response.headers.get('location'), 'https://portfolio.test/en/');
});

test('manual language choice takes precedence over browser language and country', async () => {
  const response = await worker.fetch(makeRequest('https://portfolio.test/', {
    country: 'BR',
    acceptLanguage: 'pt-BR,pt;q=0.9',
    cookie: 'portfolio-language=en',
  }), {
    ASSETS: { fetch: () => new Response('unexpected static response') },
  });

  assert.equal(response.headers.get('location'), 'https://portfolio.test/en/');
});

test('uses country only when no compatible browser language is available', async () => {
  const response = await worker.fetch(makeRequest('https://portfolio.test/', {
    country: 'BR',
    acceptLanguage: 'pt-PT',
  }), {
    ASSETS: { fetch: () => new Response('unexpected static response') },
  });

  assert.equal(response.headers.get('location'), 'https://portfolio.test/pt/');
});

test('serves an explicit localized route without redirecting it', async () => {
  const response = await worker.fetch(makeRequest('https://portfolio.test/pt/'), {
    ASSETS: {
      fetch: (request) => new Response(`served ${new URL(request.url).pathname}`),
    },
  });

  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'served /pt/');
});
