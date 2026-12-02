const PORTUGUESE_SPEAKING_COUNTRIES = new Set([
  'AO',
  'BR',
  'CV',
  'GQ',
  'GW',
  'MO',
  'MZ',
  'ST',
  'TL',
]);

export function languageForCountry(country) {
  return typeof country === 'string' &&
    PORTUGUESE_SPEAKING_COUNTRIES.has(country.trim().toUpperCase())
    ? 'pt'
    : 'en';
}

export function languageForBrowser(request, country = request.cf?.country) {
  const acceptedLanguages = (request.headers.get('accept-language') ?? '')
    .split(',')
    .map((value, index) => {
      const [tag, ...parameters] = value.trim().split(';');
      const qualityParameter = parameters.find((parameter) =>
        parameter.trim().startsWith('q='),
      );
      const quality = qualityParameter
        ? Number(qualityParameter.trim().slice(2))
        : 1;

      return { tag: tag?.toLowerCase(), quality, index };
    })
    .filter(({ tag, quality }) => Boolean(tag) && quality > 0 && quality <= 1)
    .sort((left, right) => right.quality - left.quality || left.index - right.index);
  const hasRegionalPortuguesePreference = acceptedLanguages.some(({ tag }) =>
    tag.startsWith('pt-'),
  );
  const normalizedCountry = country?.trim().toUpperCase();

  for (const { tag } of acceptedLanguages) {
    if (tag === 'en' || tag.startsWith('en-')) {
      return 'en';
    }

    if (tag === 'pt-br' || tag.startsWith('pt-br-')) {
      return 'pt';
    }

    // Generic Portuguese can map to the available Brazilian Portuguese copy,
    // except in Portugal, where that copy would be the wrong regional variant.
    if (tag === 'pt' && normalizedCountry !== 'PT' && !hasRegionalPortuguesePreference) {
      return 'pt';
    }
  }

  return null;
}

export function manualLanguagePreference(request) {
  const cookieHeader = request.headers.get('cookie') ?? '';
  const preference = cookieHeader
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith('portfolio-language='))
    ?.slice('portfolio-language='.length);

  return preference === 'pt' || preference === 'en' ? preference : null;
}

function redirectToLanguage(request, language) {
  const destination = new URL(request.url);
  destination.pathname = `/${language}/`;

  return new Response(null, {
    status: 302,
    headers: {
      'cache-control': 'private, no-store',
      location: destination.toString(),
    },
  });
}

export default {
  fetch(request, env) {
    const pathname = new URL(request.url).pathname;

    if (pathname === '/' || pathname === '/index.html') {
      const language =
        manualLanguagePreference(request) ??
        languageForBrowser(request) ??
        languageForCountry(request.cf?.country);

      return redirectToLanguage(request, language);
    }

    return env.ASSETS.fetch(request);
  },
};
