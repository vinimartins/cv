import { Check, Copy, Download, ExternalLink, Mail, MessageSquare } from 'lucide-react';
import { Language, PortfolioCopy } from '../types/portfolio';
import { PROFILE_LINKS } from '../data/portfolioContent';
import { triggerResumeDownload } from '../utils/pdfGenerator';

interface ContactFooterProps {
  footer: PortfolioCopy['footer'];
  lang: Language;
  onCopyEmail: () => void;
  emailCopied: boolean;
  onDownloadResume?: (lang: Language) => void;
}

export function ContactFooter({
  footer,
  lang,
  onCopyEmail,
  emailCopied,
  onDownloadResume,
}: ContactFooterProps) {
  const handleDownload = (targetLang: Language) => {
    triggerResumeDownload(targetLang);
    onDownloadResume?.(targetLang);
  };

  return (
    <footer
      id="contact"
      className="bg-slate-100 py-16 transition-colors duration-150 dark:bg-[#090D16] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-cyan-700 dark:text-cyan-400">
            {lang === 'pt' ? '05. Credenciais & Contato' : '05. Credentials & Contact'}
          </p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            {footer.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {footer.sectionSubtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Education & Languages */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0F1524] lg:col-span-6">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              {footer.educationTitle}
            </h3>

            <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800/80">
              {footer.educationItems.map((edu) => (
                <div key={edu.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="font-semibold text-cyan-700 dark:text-cyan-400">
                      {edu.institution}
                    </span>
                    {edu.period && (
                      <>
                        <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                          ·
                        </span>
                        <span className="text-slate-500 tabular-nums dark:text-slate-400">
                          {edu.period}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {edu.degree}
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {edu.focus}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
              <h4 className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                {footer.languagesTitle}
              </h4>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-800 dark:text-slate-200">
                {footer.languagesList.map((item, idx) => (
                  <span key={item.name} className="inline-flex items-center gap-2">
                    <span>
                      {item.name}{' '}
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        ({item.level})
                      </span>
                    </span>
                    {idx < footer.languagesList.length - 1 && (
                      <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Direct Contact Card */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0F1524] lg:col-span-6">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                {footer.contactTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {footer.contactSubtitle}
              </p>

              {/* Email row with one-click Copy Email */}
              <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800/80">
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {footer.emailLabel}
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE_LINKS.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 font-mono text-sm font-medium text-slate-900 transition-colors hover:text-cyan-700 dark:text-slate-100 dark:hover:text-cyan-300"
                  >
                    <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                    <span>{PROFILE_LINKS.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={onCopyEmail}
                    data-testid="copy-email-button"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-cyan-600/50 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 whitespace-nowrap shrink-0"
                  >
                    {emailCopied ? (
                      <Check
                        className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy
                        className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                    <span>{footer.copyEmailButton}</span>
                  </button>
                </div>
              </div>

              {/* WhatsApp row */}
              <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800/80">
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {footer.whatsappLabel}
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-sm text-slate-900 tabular-nums dark:text-slate-100">
                    {PROFILE_LINKS.phoneDisplay}
                  </span>
                  <a
                    href={PROFILE_LINKS.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-cyan-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 dark:focus-visible:ring-cyan-300 whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{footer.whatsappCta}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* External Profile Links + Direct Resume PDFs */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
                <a
                  href={PROFILE_LINKS.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 py-2 text-slate-600 transition-colors sm:min-h-0 sm:py-0 hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300"
                >
                  <span>{PROFILE_LINKS.linkedinLabel}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE_LINKS.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 py-2 text-slate-600 transition-colors sm:min-h-0 sm:py-0 hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300"
                >
                  <span>{PROFILE_LINKS.githubLabel}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE_LINKS.aeepetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 py-2 text-slate-600 transition-colors sm:min-h-0 sm:py-0 hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300"
                >
                  <span>{PROFILE_LINKS.aeepetLabel}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDownload('en')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-700 transition-colors hover:border-cyan-600/50 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 whitespace-nowrap shrink-0"
                >
                  <Download className="h-3 w-3 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                  <span>CV EN</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload('pt')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-700 transition-colors hover:border-cyan-600/50 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 whitespace-nowrap shrink-0"
                >
                  <Download className="h-3 w-3 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                  <span>CV PT</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-12 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
}
