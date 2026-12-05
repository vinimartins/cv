import { lazy, Suspense, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_CONTENT, PROFILE_LINKS } from './data/portfolioContent';
import { Language, LanguagePreference } from './types/portfolio';
import {
  applyThemeToDocument,
  resolveInitialTheme,
  THEME_STORAGE_KEY,
  ThemeMode,
  toggleThemeMode,
} from './utils/theme';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SectionSkeleton } from './components/SectionSkeleton';
import { ChunkErrorBoundary } from './components/ChunkErrorBoundary';

// Seções abaixo da dobra são carregadas sob demanda, para a primeira tela ficar leve.
const HowIHelpSection = lazy(() => import('./components/HowIHelpSection').then((m) => ({ default: m.HowIHelpSection })));
const ProjectsSection = lazy(() => import('./components/ProjectsSection').then((m) => ({ default: m.ProjectsSection })));
const ExperienceSection = lazy(() => import('./components/ExperienceSection').then((m) => ({ default: m.ExperienceSection })));
const StackMatrix = lazy(() => import('./components/StackMatrix').then((m) => ({ default: m.StackMatrix })));
const ContactPanel = lazy(() => import('./components/ContactPanel').then((m) => ({ default: m.ContactPanel })));
const ContactFooter = lazy(() => import('./components/ContactFooter').then((m) => ({ default: m.ContactFooter })));
import {
  detectLanguageFromBrowserLocation,
  hasRunLanguageDetection,
  markLanguageDetectionDone,
} from './utils/geolocation';
import { languageFromBrowserHints } from './utils/locale';

interface AppProps {
  initialLang?: Language;
  persistLanguage?: boolean;
}

export default function App({
  initialLang,
  persistLanguage = false,
}: AppProps) {
  const [lang, setLang] = useState<Language>(
    () => initialLang ?? languageFromBrowserHints(navigator.languages ?? [navigator.language], Intl.DateTimeFormat().resolvedOptions().timeZone) ?? 'en',
  );
  const [languagePreference, setLanguagePreference] =
    useState<LanguagePreference>('auto');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return resolveInitialTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      return 'dark';
    }
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const copy = PORTFOLIO_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  useEffect(() => {
    // Uma única vez por navegador: se o usuário negar, nunca mais perguntamos.
    if (hasRunLanguageDetection()) {
      return;
    }
    markLanguageDetectionDone();
    let cancelled = false;
    detectLanguageFromBrowserLocation().then((detected) => {
      if (!cancelled && detected) {
        setLang(detected);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!persistLanguage) {
      return;
    }

    const preference = document.cookie
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.startsWith('portfolio-language='))
      ?.slice('portfolio-language='.length);

    if (preference === 'pt' || preference === 'en') {
      // An explicitly opened locale route should keep its own language active,
      // even when the previous root-route preference points to the other locale.
      setLanguagePreference(preference === lang ? preference : lang);
    }
  }, [lang, persistLanguage]);

  useEffect(() => {
    applyThemeToDocument(theme, document.documentElement);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, [theme]);

  useEffect(() => {
    if (!toastMessage) {
      return;
    }
    const timer = window.setTimeout(() => {
      setToastMessage(null);
      setEmailCopied(false);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleToggleTheme = () => {
    setTheme((prev) => toggleThemeMode(prev));
  };

  const handleChangeLanguage = (nextPreference: LanguagePreference) => {
    setLanguagePreference(nextPreference);

    if (!persistLanguage) {
      if (nextPreference !== 'auto') {
        setLang(nextPreference);
      }
      return;
    }

    try {
      const secureCookie = window.location.protocol === 'https:' ? '; Secure' : '';
      if (nextPreference === 'auto') {
        document.cookie = `portfolio-language=; Max-Age=0; Path=/; SameSite=Lax${secureCookie}`;
        window.location.assign(`/${window.location.search}${window.location.hash}`);
        return;
      }

      setLang(nextPreference);
      document.cookie = `portfolio-language=${nextPreference}; Max-Age=15552000; Path=/; SameSite=Lax${secureCookie}`;
      const localizedPath = `/${nextPreference}/${window.location.search}${window.location.hash}`;
      window.history.replaceState(window.history.state, '', localizedPath);
    } catch {
      // Keep the in-page language switch usable if persistence is unavailable.
    }
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE_LINKS.email);
      }
    } catch {
      // Clipboard fallback handled cleanly via toast confirmation
    }
    setEmailCopied(true);
    setToastMessage(copy.footer.copiedToast);
  };

  const handleResumeDownloaded = (downloadLang: Language) => {
    setToastMessage(
      lang === 'pt'
        ? `Currículo em ${downloadLang === 'pt' ? 'Português' : 'Inglês'} (PDF) baixado.`
        : `Downloaded ${downloadLang === 'pt' ? 'Portuguese' : 'English'} Resume PDF.`,
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-150 dark:bg-[#0B0F19] dark:text-slate-100">
      <Header
        lang={lang}
        languagePreference={languagePreference}
        showAutoLanguage={persistLanguage}
        onChangeLang={handleChangeLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        nav={copy.nav}
      />

      <main>
        <HeroSection
          hero={copy.hero}
          lang={lang}
          theme={theme}
          onDownloadResume={handleResumeDownloaded}
        />
        <ChunkErrorBoundary lang={lang}>
        <Suspense fallback={<SectionSkeleton label={(lang === 'pt' ? 'Carregando seção' : 'Loading section')} />}>
          <HowIHelpSection lang={lang} />
          <ProjectsSection projects={copy.projects} lang={lang} />
          <ExperienceSection experience={copy.experience} lang={lang} />
          <StackMatrix stack={copy.stack} lang={lang} />
        </Suspense>
        </ChunkErrorBoundary>
      </main>

      <ChunkErrorBoundary lang={lang}>
      <Suspense fallback={<SectionSkeleton label={(lang === 'pt' ? 'Carregando seção' : 'Loading section')} />}>
        <ContactPanel lang={lang} />
      </Suspense>
      </ChunkErrorBoundary>

      <ChunkErrorBoundary lang={lang}>
      <Suspense fallback={null}>
      <ContactFooter
        footer={copy.footer}
        lang={lang}
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
        onDownloadResume={handleResumeDownloaded}
      />
      </Suspense>
      </ChunkErrorBoundary>

      {/* Accessible Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          data-testid="toast-notification"
          className="fixed bottom-5 left-4 right-4 z-50 flex items-center gap-2.5 rounded-lg border border-cyan-600/30 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-2xl dark:border-cyan-500/40 dark:bg-slate-900 dark:text-slate-100 sm:left-auto sm:right-5 sm:max-w-sm"
        >
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
            aria-hidden="true"
          />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
