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
