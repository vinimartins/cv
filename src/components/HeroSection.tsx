import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ChevronDown, Download, ExternalLink } from 'lucide-react';
import { Language, PortfolioCopy } from '../types/portfolio';
import { PROFILE_LINKS } from '../data/portfolioContent';
import { ThemeMode } from '../utils/theme';
import { PointerReactiveBackground } from './PointerReactiveBackground';
import profilePhoto from '../assets/images/vinicius-manara-profile-480.webp?url';
import { GlossaryText } from './GlossaryText';

interface HeroSectionProps {
  hero: PortfolioCopy['hero'];
  lang: Language;
  theme: ThemeMode;
  onDownloadResume?: (downloadLang: Language) => void;
}

function ArchitectureDiagram({ lang }: { lang: Language }) {
  const labels =
    lang === 'pt'
      ? {
          architecture: 'NÚCLEO HEXAGONAL',
          primary: 'PROVEDOR PRINCIPAL',
          fallback: 'ROTA DE RESERVA',
          quality: 'GATE DE QUALIDADE',
          human: 'APROVAÇÃO HUMANA',
          orchestrator: 'ORQUESTRADOR',
        }
      : {
          architecture: 'HEXAGONAL CORE',
          primary: 'PRIMARY PROVIDER',
          fallback: 'FALLBACK ROUTE',
          quality: 'QUALITY GATE',
          human: 'HUMAN APPROVAL',
          orchestrator: 'ORCHESTRATOR',
        };

  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(34, 211, 238, 0.13), transparent 48%), linear-gradient(145deg, #0b1220 0%, #111a2b 52%, #0a101b 100%)',
        }}
      />
      <svg
        viewBox="0 0 500 400"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        data-testid="architecture-diagram"
        className="absolute inset-0 hidden h-full w-full sm:block"
      >
        <defs>
          <pattern id="architecture-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke="#94a3b8" strokeOpacity="0.075" />
          </pattern>
          <linearGradient id="architecture-hub" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#123344" />
            <stop offset="1" stopColor="#121c31" />
          </linearGradient>
          <filter id="architecture-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="500" height="400" fill="url(#architecture-grid)" />
        <path
          d="M250 30 422 83 452 194 250 352 48 194 78 83Z"
          fill="none"
          stroke="#64748b"
          strokeDasharray="4 9"
          strokeOpacity="0.32"
        />

        <g fill="none" strokeLinecap="round">
          <path d="M188 110C202 110 204 148 213 170" stroke="#a78bfa" strokeWidth="2" />
          <path d="M312 110C298 110 296 148 287 170" stroke="#22d3ee" strokeWidth="2" />
          <path d="M213 231C201 244 185 246 164 259" stroke="#34d399" strokeWidth="2" />
          <path d="M287 231C299 244 315 246 336 259" stroke="#fbbf24" strokeWidth="2" />
        </g>
        <g filter="url(#architecture-glow)">
          <circle cx="202" cy="132" r="3" fill="#c4b5fd" />
          <circle cx="298" cy="132" r="3" fill="#67e8f9" />
          <circle cx="190" cy="244" r="3" fill="#6ee7b7" />
          <circle cx="310" cy="244" r="3" fill="#fcd34d" />
        </g>

        <g>
          <rect x="28" y="78" width="160" height="64" rx="15" fill="#111a2b" stroke="#8b5cf6" strokeOpacity="0.62" />
          <circle cx="49" cy="101" r="5" fill="#a78bfa" />
          <text x="64" y="105" fill="#f8fafc" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui">Claude</text>
          <text x="45" y="125" fill="#a5b4fc" fontSize="8" letterSpacing="1.1" fontFamily="ui-monospace, monospace">{labels.primary}</text>

          <rect x="312" y="78" width="160" height="64" rx="15" fill="#111a2b" stroke="#06b6d4" strokeOpacity="0.62" />
          <circle cx="333" cy="101" r="5" fill="#22d3ee" />
          <text x="348" y="105" fill="#f8fafc" fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui">Codex</text>
          <text x="329" y="125" fill="#a5f3fc" fontSize="8" letterSpacing="1.1" fontFamily="ui-monospace, monospace">{labels.fallback}</text>

          <rect x="28" y="245" width="160" height="64" rx="15" fill="#111a2b" stroke="#10b981" strokeOpacity="0.62" />
          <circle cx="49" cy="268" r="5" fill="#34d399" />
          <text x="64" y="272" fill="#f8fafc" fontSize="11" fontWeight="700" fontFamily="ui-sans-serif, system-ui">QA</text>
          <text x="45" y="292" fill="#a7f3d0" fontSize="8" letterSpacing="1.1" fontFamily="ui-monospace, monospace">{labels.quality}</text>

          <rect x="312" y="245" width="160" height="64" rx="15" fill="#111a2b" stroke="#f59e0b" strokeOpacity="0.62" />
          <circle cx="333" cy="268" r="5" fill="#fbbf24" />
          <text x="348" y="272" fill="#f8fafc" fontSize="11" fontWeight="700" fontFamily="ui-sans-serif, system-ui">HITL</text>
          <text x="329" y="292" fill="#fde68a" fontSize="8" letterSpacing="1.1" fontFamily="ui-monospace, monospace">{labels.human}</text>
        </g>

        <path
          d="M250 148 300 176V232L250 260 200 232V176Z"
          fill="url(#architecture-hub)"
          stroke="#22d3ee"
          strokeWidth="1.5"
          strokeOpacity="0.8"
        />
        <path d="M250 163 286 183V225L250 245 214 225V183Z" fill="none" stroke="#67e8f9" strokeOpacity="0.22" />
        <text x="250" y="201" fill="#f8fafc" textAnchor="middle" fontSize="17" fontWeight="800" letterSpacing="2" fontFamily="ui-sans-serif, system-ui">SMITH</text>
        <text x="250" y="219" fill="#67e8f9" textAnchor="middle" fontSize="8" letterSpacing="1.15" fontFamily="ui-monospace, monospace">{labels.orchestrator}</text>

        <rect x="160" y="30" width="180" height="22" rx="11" fill="#0f172a" stroke="#334155" />
        <circle cx="175" cy="41" r="3" fill="#22d3ee" />
        <text x="187" y="44" fill="#cbd5e1" fontSize="8" letterSpacing="1.2" fontFamily="ui-monospace, monospace">{labels.architecture}</text>
      </svg>
    </>
  );
}

export function HeroSection({ hero, lang, theme, onDownloadResume }: HeroSectionProps) {
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);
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
    // PDF gerado só ao clicar (código carregado sob demanda).
    void import('../utils/pdfGenerator').then((m) => m.triggerResumeDownload(targetLang));
    onDownloadResume?.(targetLang);
  };

  return (
    <section
      id="top"
      className="relative isolate border-b border-slate-200 bg-dot-matrix py-14 transition-colors duration-150 dark:border-slate-800/80 sm:py-20 lg:py-24"
    >
      <PointerReactiveBackground theme={theme} />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-6 flex items-center gap-4">
              <img
                src={profilePhoto}
                alt={
                  lang === 'pt'
                    ? 'Foto de perfil de Vinícius Manara Martins'
                    : 'Profile photo of Vinícius Manara Martins'
                }
                width={96}
                height={96}
                loading="eager"
                decoding="async"
                className="h-20 w-20 shrink-0 rounded-full border-2 border-cyan-600/25 object-cover shadow-lg shadow-cyan-950/10 ring-4 ring-white dark:border-cyan-400/30 dark:ring-[#0B0F19] sm:h-24 sm:w-24"
              />
              <div className="min-w-0">
                <p className="mb-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Vinícius Manara Martins
                </p>
                <div className="flex items-start gap-2.5 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  <span
                    aria-hidden="true"
                    className="relative mt-1 flex h-2.5 w-2.5 shrink-0 items-center justify-center"
                  >
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 dark:bg-emerald-400" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  </span>
                  <span className="tracking-wide">{hero.availability}</span>
                </div>
              </div>
            </div>

            <h1 className="max-w-2xl text-balance text-[clamp(2.15rem,4vw,3.45rem)] font-bold leading-[1.12] tracking-tight text-slate-900 dark:text-slate-50">
              {hero.headlinePrefix}{' '}
              <span className="text-cyan-600 dark:text-cyan-400">{hero.headlineAccentA}</span>{' '}
              {hero.headlineConnector}{' '}
              <span className="text-violet-600 dark:text-violet-400">{hero.headlineAccentB}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-[1.65] tracking-[0.005em] text-slate-600 dark:text-slate-300 sm:text-lg">
              <GlossaryText text={hero.subheadline} lang={lang} />
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#how-i-help"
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

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://aeepet.com.br"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-cyan-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 whitespace-nowrap shrink-0"
                >
                  <span>{hero.aeepetLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/vinimartins/hexatriage"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>{hero.hexatriageLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                </a>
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
              <span>{lang === 'pt' ? 'São Paulo, Brasil' : 'São Paulo, Brazil'}</span>
              <span aria-hidden="true">·</span>
              <span>aeepet.com.br</span>
            </div>
          </div>

          {/* Right column: Matching-height visual architectural showcase */}
          <div className="lg:col-span-5 lg:flex lg:items-center">
            <div className="relative aspect-[5/4] min-h-[260px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-slate-800 dark:bg-[#0F1524]">
              <ArchitectureDiagram lang={lang} />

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
