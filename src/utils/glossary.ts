import { GLOSSARY, GlossaryEntry } from '../data/glossary';
import type { Language } from '../types/portfolio';

export type Segment = { text: string; explanation?: string };

// Ordena do termo mais longo para o mais curto, para "Cloudflare Workers" vencer "Workers".
const sorted = [...GLOSSARY].sort((a, b) => b.pattern.length - a.pattern.length);

const combined = new RegExp(
  `(?<![\\p{L}\\p{N}])(${sorted.map((e) => `(?:${e.pattern})`).join('|')})(?![\\p{L}\\p{N}])`,
  'giu',
);

function findEntry(match: string): GlossaryEntry | undefined {
  return sorted.find((e) => new RegExp(`^(?:${e.pattern})$`, 'iu').test(match));
}

/**
 * Divide o texto em trechos simples e trechos com explicação do glossário.
 * Por padrão, só a primeira ocorrência de cada termo recebe a explicação,
 * para não poluir o texto com sublinhados.
 */
export function segmentText(text: string, lang: Language, firstOnly = true): Segment[] {
  const segments: Segment[] = [];
  const seen = new Set<string>();
  let last = 0;
  for (const match of text.matchAll(combined)) {
    const index = match.index ?? 0;
    const term = match[0];
    const entry = findEntry(term);
    if (!entry) continue;
    const key = entry.pattern;
    if (index > last) segments.push({ text: text.slice(last, index) });
    if (firstOnly && seen.has(key)) {
      segments.push({ text: term });
    } else {
      segments.push({ text: term, explanation: lang === 'pt' ? entry.pt : entry.en });
      seen.add(key);
    }
    last = index + term.length;
  }
  if (last < text.length) segments.push({ text: text.slice(last) });
  return segments;
}
