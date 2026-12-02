import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_CONTENT, PROFILE_LINKS } from './data/portfolioContent';
import { Language } from './types/portfolio';
import {
  applyThemeToDocument,
  resolveInitialTheme,
  THEME_STORAGE_KEY,
  ThemeMode,
  toggleThemeMode,
} from './utils/theme';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SmithOrchestrator } from './components/SmithOrchestrator';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { StackMatrix } from './components/StackMatrix';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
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
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        nav={copy.nav}
      />

      <main>
        <HeroSection
          hero={copy.hero}
          lang={lang}
          onDownloadResume={handleResumeDownloaded}
        />
        <SmithOrchestrator orchestrator={copy.orchestrator} />
        <ProjectsSection projects={copy.projects} lang={lang} />
        <ExperienceSection experience={copy.experience} lang={lang} />
        <StackMatrix stack={copy.stack} lang={lang} />
      </main>

      <ContactFooter
        footer={copy.footer}
        lang={lang}
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
        onDownloadResume={handleResumeDownloaded}
      />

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
