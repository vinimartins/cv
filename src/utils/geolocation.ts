import type { Language } from '../types/portfolio';
import { LANGUAGE_DETECTION_KEY, languageFromCoordinates } from './locale';

/**
 * Pede a posição ao navegador uma única vez e devolve o idioma sugerido.
 * As coordenadas são usadas só aqui, na memória; não são enviadas nem guardadas.
 * Retorna null quando não há suporte, a permissão é negada ou o tempo esgota.
 */
export function detectLanguageFromBrowserLocation(timeoutMs = 8000): Promise<Language | null> {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve(languageFromCoordinates(position.coords.latitude, position.coords.longitude));
      },
      () => resolve(null),
      { enableHighAccuracy: false, timeout: timeoutMs, maximumAge: 24 * 60 * 60 * 1000 },
    );
  });
}

export function hasRunLanguageDetection(): boolean {
  try {
    return window.localStorage.getItem(LANGUAGE_DETECTION_KEY) !== null;
  } catch {
    return true;
  }
}

export function markLanguageDetectionDone(): void {
  try {
    window.localStorage.setItem(LANGUAGE_DETECTION_KEY, new Date().toISOString());
  } catch {
    // Armazenamento indisponível: a detecção pode rodar de novo na próxima visita.
  }
}
