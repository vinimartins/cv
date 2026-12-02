import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ChevronDown, Download, ExternalLink, Layers } from 'lucide-react';
import { Language, PortfolioCopy } from '../types/portfolio';
import { PROFILE_LINKS } from '../data/portfolioContent';
import { triggerResumeDownload } from '../utils/pdfGenerator';

interface HeroSectionProps {
  hero: PortfolioCopy['hero'];
  lang: Language;
  onDownloadResume?: (downloadLang: Language) => void;
}

const HERO_VISUAL_PATH = '/src/assets/images/hero_agent_architecture_1796125675545.jpg';

export function HeroSection({ hero, lang, onDownloadResume }: HeroSectionProps) {
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setResumeMenuOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setResumeMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleResumeSelect = (targetLang: Language) => {
    setResumeMenuOpen(false);
    triggerResumeDownload(targetLang);
    onDownloadResume?.(targetLang);
  };

  return (
    <section
      id="top"
      className="relative border-b border-slate-200 bg-dot-matrix py-14 transition-colors duration-150 dark:border-slate-800/80 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-5 flex items-center gap-2.5 text-sm font-medium text-emerald-700 dark:text-emerald-400">
              <span
                aria-hidden="true"
                className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 dark:bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              </span>
              <span className="tracking-wide">{hero.availability}</span>
            </div>

            <h1 className="max-w-2xl text-balance text-[clamp(2.15rem,4vw,3.45rem)] font-bold leading-[1.12] tracking-tight text-slate-900 dark:text-slate-50">
              {hero.headlinePrefix}{' '}
              <span className="text-cyan-600 dark:text-cyan-400">{hero.headlineAccentA}</span>{' '}
              {hero.headlineConnector}{' '}
              <span className="text-violet-600 dark:text-violet-400">{hero.headlineAccentB}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-[1.65] tracking-[0.005em] text-slate-600 dark:text-slate-300 sm:text-lg">
              {hero.subheadline}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#architecture"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 dark:focus-visible:ring-cyan-300 whitespace-nowrap shrink-0"
              >
                <span>{hero.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {/* Resume PDF Dropdown */}
              <div ref={menuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setResumeMenuOpen((prev) => !prev)}
                  aria-expanded={resumeMenuOpen}
                  aria-haspopup="menu"
                  data-testid="resume-dropdown-trigger"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-150 hover:border-cyan-600/50 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                  <span>{hero.resumeButton}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition-transform duration-150 dark:text-slate-400 ${
                      resumeMenuOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {resumeMenuOpen && (
                  <div
                    role="menu"
                    aria-label={hero.resumeButton}
                    className="absolute left-0 z-30 mt-2 w-48 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-xl dark:border-slate-700 dark:bg-slate-900"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleResumeSelect('en')}
                      className="flex min-h-[42px] w-full items-center justify-between px-4 py-2 text-left text-sm text-slate-800 transition-colors hover:bg-slate-100 hover:text-cyan-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-cyan-300"
                    >
                      <span>{hero.resumeEnglish}</span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">EN</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleResumeSelect('pt')}
                      className="flex min-h-[42px] w-full items-center justify-between px-4 py-2 text-left text-sm text-slate-800 transition-colors hover:bg-slate-100 hover:text-cyan-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-cyan-300"
                    >
                      <span>{hero.resumePortuguese}</span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">PT-BR</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE_LINKS.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>{hero.githubLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE_LINKS.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>{hero.linkedinLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-500 dark:text-slate-400">
              <span>Vinícius Manara Martins</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'pt' ? 'São Paulo, Brasil' : 'São Paulo, Brazil'}</span>
              <span aria-hidden="true">·</span>
              <span>aeepet.com.br</span>
            </div>
          </div>

          {/* Right column: Matching-height visual architectural showcase */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-slate-800 dark:bg-[#0F1524]">
              {!imgFailed ? (
                <img
                  src={HERO_VISUAL_PATH}
                  alt={hero.visualCaptionTitle}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center lg:min-h-[380px]"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0B0F19] to-slate-900 p-8 text-center">
                  <Layers className="mb-3 h-10 w-10 text-cyan-400" aria-hidden="true" />
                  <p className="font-mono text-sm font-medium text-slate-200">
                    {hero.visualCaptionTitle}
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F19]/95 via-[#0B0F19]/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-sm font-semibold text-slate-100">
                  {hero.visualCaptionTitle}
                </p>
                <p className="mt-1 font-mono text-[11px] leading-snug text-slate-300">
                  {hero.visualCaptionSubtitle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Quick Stats Strip below Hero split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0F1524]/90 md:grid-cols-3 md:divide-x md:divide-y-0">
          {hero.stats.map((stat) => (
            <div key={stat.value} className="px-6 py-5">
              <div className="font-mono text-xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-slate-50 sm:text-2xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
