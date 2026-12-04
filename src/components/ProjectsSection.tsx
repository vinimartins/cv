import { ArrowUpRight } from 'lucide-react';
import { Language, PortfolioCopy } from '../types/portfolio';
import { GlossaryText } from './GlossaryText';

interface ProjectsSectionProps {
  projects: PortfolioCopy['projects'];
  lang: Language;
}

export function ProjectsSection({ projects, lang }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="border-b border-slate-200 bg-slate-50 py-16 transition-colors duration-150 dark:border-slate-800/80 dark:bg-[#0B0F19] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-cyan-700 dark:text-cyan-400">
            {lang === 'pt' ? '02. Estudos de Caso' : '02. Case Studies'}
          </p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            {projects.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {projects.sectionSubtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.items.map((project) => {
            const isExternal = project.href.startsWith('http');

            return (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0F1524] dark:hover:border-slate-700"
              >
                <div>
                  {/* Unboxed metadata header */}
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                    <span className="text-cyan-700 dark:text-cyan-400">{project.role}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.period}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold leading-snug text-slate-900 dark:text-slate-50">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    <GlossaryText text={project.summary} lang={lang} />
                  </p>

                  <p className="mt-3 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                    <GlossaryText text={project.architectureNote} lang={lang} />
                  </p>
                </div>

                <div className="mt-6">
                  {/* Zero-pill unboxed tech stack metadata */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                    {project.tags.map((tag, idx) => (
                      <span key={tag} className="inline-flex items-center gap-2">
                        <span>{tag}</span>
                        {idx < project.tags.length - 1 && (
                          <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-cyan-700 transition-colors hover:text-cyan-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300"
                  >
                    <span>{project.linkLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
