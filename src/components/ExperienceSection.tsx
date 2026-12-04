import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Language, PortfolioCopy } from '../types/portfolio';
import { GlossaryText } from './GlossaryText';

interface ExperienceSectionProps {
  experience: PortfolioCopy['experience'];
  lang: Language;
}

export function ExperienceSection({ experience, lang }: ExperienceSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'aeepet-exp': true,
    'olos-exp': false,
    'jadlog-exp': false,
    'interadapt-exp': false,
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="experience"
      className="border-b border-slate-200 bg-slate-50 py-16 transition-colors duration-150 dark:border-slate-800/80 dark:bg-[#0B0F19] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-cyan-700 dark:text-cyan-400">
            {lang === 'pt' ? '03. Trajetória' : '03. Career'}
          </p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            {experience.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {experience.sectionSubtitle}
          </p>
        </div>

        {/* Clean Vertical Timeline */}
        <div className="relative mt-10 space-y-6 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-slate-200 dark:before:bg-slate-800 sm:before:left-5">
          {experience.items.map((item, idx) => {
            const isExpanded = Boolean(expandedIds[item.id]);
            const isCurrent = idx === 0;

            return (
              <div key={item.id} className="relative pl-11 sm:pl-14">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-[11px] top-6 flex h-3 w-3 items-center justify-center rounded-full border sm:left-[15px] ${
                    isCurrent
                      ? 'border-cyan-600 bg-cyan-600 dark:border-cyan-400 dark:bg-cyan-400'
                      : 'border-slate-300 bg-slate-50 dark:border-slate-600 dark:bg-[#0B0F19]'
                  }`}
                />

                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0F1524] sm:p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                          {item.company}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.period}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-50">
                        {item.role}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isExpanded}
                      data-testid={`exp-toggle-${item.id}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 self-start rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-cyan-600/40 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-500/40 dark:hover:text-cyan-300 whitespace-nowrap shrink-0"
                    >
                      <span>
                        {isExpanded ? experience.collapseLabel : experience.expandLabel}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    <GlossaryText text={item.summary} lang={lang} />
                  </p>

                  {isExpanded && (
                    <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800/80 dark:text-slate-300">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-600 dark:bg-cyan-400"
                          />
                          <span><GlossaryText text={highlight} lang={lang} /></span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
