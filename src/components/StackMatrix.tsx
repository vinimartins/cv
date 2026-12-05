import { Language, PortfolioCopy } from '../types/portfolio';
import { GlossaryText } from './GlossaryText';

interface StackMatrixProps {
  stack: PortfolioCopy['stack'];
  lang: Language;
}

export function StackMatrix({ stack, lang }: StackMatrixProps) {
  return (
    <section
      id="stack"
      className="border-b border-slate-200 bg-slate-50 py-16 transition-colors duration-150 dark:border-slate-800/80 dark:bg-[#0B0F19] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-violet-700 dark:text-violet-400">
            {lang === 'pt' ? '04. Competências' : '04. Capabilities'}
          </p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            {stack.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {stack.sectionSubtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {stack.categories.map((category, idx) => {
            const accentText =
              idx % 2 === 0
                ? 'text-cyan-700 dark:text-cyan-400'
                : 'text-violet-700 dark:text-violet-400';

            return (
              <div
                key={category.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0F1524]"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50 sm:text-lg">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className={`font-mono text-xs font-semibold tabular-nums ${accentText}`}>
                    0{idx + 1}
                  </span>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
                  {category.items.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-2 font-mono text-xs text-slate-700 dark:text-slate-200 sm:text-[13px]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500"
                      />
                      <span><GlossaryText text={tech} lang={lang} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
