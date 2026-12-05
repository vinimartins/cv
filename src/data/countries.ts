import type { Language } from '../types/portfolio';

export interface CountryOption {
  /** Código ISO 3166-1 alfa-2, usado para o nome exibido e o padrão. */
  code: string;
  /** Código de discagem internacional, sem o "+". */
  dial: string;
}

// Países mais prováveis para quem visita o portfólio. Brasil fica primeiro.
export const COUNTRIES: CountryOption[] = [
  { code: 'BR', dial: '55' },
  { code: 'US', dial: '1' },
  { code: 'CA', dial: '1' },
  { code: 'PT', dial: '351' },
  { code: 'ES', dial: '34' },
  { code: 'FR', dial: '33' },
  { code: 'DE', dial: '49' },
  { code: 'IT', dial: '39' },
  { code: 'NL', dial: '31' },
  { code: 'IE', dial: '353' },
  { code: 'GB', dial: '44' },
  { code: 'AR', dial: '54' },
  { code: 'CL', dial: '56' },
  { code: 'CO', dial: '57' },
  { code: 'MX', dial: '52' },
  { code: 'PE', dial: '51' },
  { code: 'UY', dial: '598' },
  { code: 'PY', dial: '595' },
  { code: 'BO', dial: '591' },
  { code: 'EC', dial: '593' },
  { code: 'VE', dial: '58' },
  { code: 'AU', dial: '61' },
  { code: 'JP', dial: '81' },
  { code: 'CN', dial: '86' },
  { code: 'IN', dial: '91' },
  { code: 'AE', dial: '971' },
  { code: 'ZA', dial: '27' },
];

export function dialCodeFor(code: string): string {
  return COUNTRIES.find((c) => c.code === code)?.dial ?? '';
}

/** Nome do país no idioma da página (ex.: "Brasil" / "Brazil"). */
export function countryName(code: string, lang: Language): string {
  try {
    const names = new Intl.DisplayNames([lang === 'pt' ? 'pt-BR' : 'en'], { type: 'region' });
    return names.of(code) ?? code;
  } catch {
    return code;
  }
}

/** País inicial: Brasil para português; senão, o país do idioma do navegador; senão EUA. */
export function defaultCountryFor(lang: Language, browserLanguage = ''): string {
  if (lang === 'pt') return 'BR';
  const region = browserLanguage.split('-')[1]?.toUpperCase();
  if (region && COUNTRIES.some((c) => c.code === region)) return region;
  return 'US';
}
