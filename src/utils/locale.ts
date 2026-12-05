import type { Language } from '../types/portfolio';

export const LANGUAGE_DETECTION_KEY = 'vm-portfolio-language-detected';

// Caixa aproximada do território brasileiro (continental e insular). É uma
// aproximação: áreas de fronteira podem cair na caixa sem serem Brasil.
const BRAZIL_BOUNDS = {
  minLat: -33.75,
  maxLat: 5.27,
  minLon: -73.99,
  maxLon: -34.79,
};

export function isInBrazil(latitude: number, longitude: number): boolean {
  return (
    latitude >= BRAZIL_BOUNDS.minLat &&
    latitude <= BRAZIL_BOUNDS.maxLat &&
    longitude >= BRAZIL_BOUNDS.minLon &&
    longitude <= BRAZIL_BOUNDS.maxLon
  );
}

export function languageFromCoordinates(latitude: number, longitude: number): Language {
  return isInBrazil(latitude, longitude) ? 'pt' : 'en';
}

// Fusos horários do Brasil (inclui Fernando de Noronha e Acre).
const BRAZIL_TIMEZONES = new Set([
  'America/Sao_Paulo', 'America/Fortaleza', 'America/Recife', 'America/Bahia', 'America/Belem',
  'America/Manaus', 'America/Cuiaba', 'America/Porto_Velho', 'America/Rio_Branco', 'America/Boa_Vista',
  'America/Noronha', 'America/Araguaina', 'America/Maceio', 'America/Santarem', 'America/Campo_Grande',
  'America/Eirunepe',
]);

/**
 * Idioma sugerido sem pedir permissão: fuso horário do Brasil ou idioma pt do navegador.
 * Retorna null quando não há sinal (o site então usa inglês).
 */
export function languageFromBrowserHints(languages: readonly string[], timeZone?: string): Language | null {
  if (timeZone && BRAZIL_TIMEZONES.has(timeZone)) return 'pt';
  if (languages.some((l) => /^pt(-|$)/i.test(l))) return 'pt';
  return null;
}
