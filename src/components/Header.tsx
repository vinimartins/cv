import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Language, LanguagePreference, PortfolioCopy } from '../types/portfolio';
import { ThemeMode } from '../utils/theme';

interface HeaderProps {
  lang: Language;
  languagePreference: LanguagePreference;
  showAutoLanguage?: boolean;
  onChangeLang: (preference: LanguagePreference) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  nav: PortfolioCopy['nav'];
}

export function Header({
  lang,
  languagePreference,
  showAutoLanguage = false,
  onChangeLang,
  theme,
  onToggleTheme,
  nav,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#architecture', label: nav.architecture },
    { href: '#projects', label: nav.projects },
    { href: '#experience', label: nav.experience },
    { href: '#stack', label: nav.stack },
    { href: '#contact-panel', label: nav.contact },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-slate-50/90 backdrop-blur-md transition-colors duration-150 dark:border-slate-800/90 dark:bg-[#0B0F19]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="font-mono text-sm font-semibold tracking-tight text-slate-900 transition-colors hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:text-slate-100 dark:hover:text-cyan-400 whitespace-nowrap shrink-0 sm:text-base"
        >
          <span className="sm:hidden">VM</span>
          <span className="hidden sm:inline">VM // AI-First</span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 underline-offset-4 transition-colors duration-150 hover:text-cyan-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:text-slate-300 dark:hover:text-cyan-300 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme toggle + Language switcher + Primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? nav.switchToLight : nav.switchToDark}
            aria-pressed={theme === 'light'}
            data-testid="theme-toggle"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg sm:min-h-[38px] sm:min-w-[38px] border border-slate-200 bg-white text-slate-700 transition-colors duration-150 hover:border-cyan-600/40 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-cyan-500/40 dark:hover:text-cyan-300 shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div
            role="group"
            aria-label={showAutoLanguage ? 'Language preference' : 'Language switcher'}
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-900/90"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={showAutoLanguage ? languagePreference === 'en' : lang === 'en'}
              data-testid="language-en"
              className={`min-h-[44px] rounded-md px-2 font-mono text-xs font-medium sm:min-h-[36px] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                (showAutoLanguage ? languagePreference === 'en' : lang === 'en')
                  ? 'border border-cyan-600/25 bg-white text-cyan-700 shadow-xs dark:border-cyan-500/30 dark:bg-cyan-500/15 dark:text-cyan-300 dark:shadow-none'
                  : 'border border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('pt')}
              aria-pressed={showAutoLanguage ? languagePreference === 'pt' : lang === 'pt'}
              data-testid="language-pt"
              className={`min-h-[44px] rounded-md px-2 font-mono text-xs font-medium sm:min-h-[36px] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                (showAutoLanguage ? languagePreference === 'pt' : lang === 'pt')
                  ? 'border border-cyan-600/25 bg-white text-cyan-700 shadow-xs dark:border-cyan-500/30 dark:bg-cyan-500/15 dark:text-cyan-300 dark:shadow-none'
                  : 'border border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              PT
            </button>
            {showAutoLanguage && (
              <button
                type="button"
                onClick={() => onChangeLang('auto')}
                aria-pressed={languagePreference === 'auto'}
                data-testid="language-auto"
                title="Use automatic language detection"
                className={`min-h-[36px] rounded-md px-2 font-mono text-[10px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                  languagePreference === 'auto'
                    ? 'border border-cyan-600/25 bg-white text-cyan-700 shadow-xs dark:border-cyan-500/30 dark:bg-cyan-500/15 dark:text-cyan-300 dark:shadow-none'
                    : 'border border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                AUTO
              </button>
            )}
          </div>

          <a
            href="#contact-panel"
            className="hidden min-h-[40px] items-center justify-center rounded-lg bg-cyan-600 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 dark:focus-visible:ring-cyan-300 whitespace-nowrap shrink-0 sm:inline-flex"
          >
            {nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? nav.menuClose : nav.menuOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:text-white lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-slate-50 px-4 py-4 dark:border-slate-800 dark:bg-[#0B0F19] lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200/70 hover:text-cyan-700 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact-panel"
              onClick={handleNavClick}
              className="mt-1 flex min-h-[44px] items-center justify-center rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-cyan-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
            >
              {nav.cta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
