import { Fragment } from 'react';
import type { Language } from '../types/portfolio';
import { segmentText } from '../utils/glossary';

/** Texto com termos técnicos que mostram explicação ao passar o mouse ou focar (teclado/toque). */
export function GlossaryText({ text, lang, className }: { text: string; lang: Language; className?: string }) {
  const segments = segmentText(text, lang);
  return (
    <span className={className}>
      {segments.map((segment, i) =>
        segment.explanation ? (
          <span
            key={i}
            tabIndex={0}
            className="group relative cursor-help rounded-sm underline decoration-dotted decoration-cyan-500/70 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            {segment.text}
            <span
              role="tooltip"
              className="pointer-events-none invisible absolute bottom-full left-0 z-30 mb-2 w-64 max-w-[80vw] rounded-lg bg-slate-900 px-3 py-2 text-xs font-normal leading-relaxed text-slate-100 opacity-0 shadow-xl transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus:visible group-focus:opacity-100 dark:bg-slate-800"
            >
              {segment.explanation}
            </span>
          </span>
        ) : (
          <Fragment key={i}>{segment.text}</Fragment>
        ),
      )}
    </span>
  );
}
