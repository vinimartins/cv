import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageSquare, Mail } from 'lucide-react';
import { Language } from '../types/portfolio';
import { PROFILE_LINKS } from '../data/portfolioContent';
import { COUNTRIES, countryName, defaultCountryFor, dialCodeFor } from '../data/countries';
import { buildPhone } from '../utils/phone';
import { TurnstileWidget } from './TurnstileWidget';
import {
  buildMailtoUrl,
  buildWhatsappText,
  buildWhatsappUrl,
  CONTACT_TOPICS,
  ContactRequest,
  ContactTopic,
  validateContactRequest,
} from '../utils/contact';

const COPY = {
  en: {
    title: 'Start a Conversation',
    subtitle: 'Tell me about the role or project. Your message opens in WhatsApp or your email app, already formatted.',
    name: 'Name', company: 'Company (optional)', email: 'Email', phone: 'Phone (optional)',
    topic: 'Topic', message: 'Message', country: 'Country',
    phoneError: 'The phone number looks incomplete. Enter the number with the area code (10 to 15 digits in total).',
    consent: 'I agree that my details are used only to reply to this message (LGPD).',
    whatsapp: 'Send via WhatsApp', email_btn: 'Send by email',
    topics: { job: 'Job opportunity', project: 'Project', consulting: 'Consulting', other: 'Other' } as Record<ContactTopic, string>,
    errors: 'Please check: name, valid email, a message with at least 10 characters, and consent.',
    privacy: 'Nothing is stored on this site. The message is sent only when you press a button.',
    sending: 'Sending…',
    sent: 'Message sent. Thank you! I will reply soon.',
    sentWhatsapp: 'WhatsApp opened, and your message was also sent to my email. Thank you!',
    fallback: 'Automatic sending is unavailable right now. Your email app opened with the message ready.',
  },
  pt: {
    title: 'Vamos Conversar',
    subtitle: 'Conte sobre a vaga ou projeto. Sua mensagem abre no WhatsApp ou no seu app de e-mail, já formatada.',
    name: 'Nome', company: 'Empresa (opcional)', email: 'E-mail', phone: 'Telefone (opcional)',
    topic: 'Assunto', message: 'Mensagem', country: 'País',
    phoneError: 'O telefone parece incompleto. Informe o número com DDD (de 10 a 15 dígitos no total).',
    consent: 'Concordo que meus dados sejam usados apenas para responder esta mensagem (LGPD).',
    whatsapp: 'Enviar pelo WhatsApp', email_btn: 'Enviar por e-mail',
    topics: { job: 'Vaga', project: 'Projeto', consulting: 'Consultoria', other: 'Outro' } as Record<ContactTopic, string>,
    errors: 'Confira: nome, e-mail válido, mensagem com pelo menos 10 caracteres e consentimento.',
    privacy: 'Nada é guardado neste site. A mensagem só é enviada quando você clica em um dos botões.',
    sending: 'Enviando…',
    sent: 'Mensagem enviada. Obrigado! Respondo em breve.',
    sentWhatsapp: 'O WhatsApp abriu, e sua mensagem também foi enviada para meu e-mail. Obrigado!',
    fallback: 'O envio automático está indisponível agora. Seu app de e-mail abriu com a mensagem pronta.',
  },
} as const;

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;

type SendState = 'idle' | 'sending' | 'sent' | 'whatsapp' | 'fallback';

const EMPTY: ContactRequest = { name: '', company: '', email: '', phone: '', topic: 'job', message: '', consent: false };

const inputClass =
  'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';

export function ContactPanel({ lang }: { lang: Language }) {
  const t = COPY[lang];
  const [form, setForm] = useState<ContactRequest>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [sendState, setSendState] = useState<SendState>('idle');
  const [captchaToken, setCaptchaToken] = useState('');
  const [widgetKey, setWidgetKey] = useState(0);
  const [phoneCountry, setPhoneCountry] = useState(() => defaultCountryFor(lang, navigator.language));
  const [phoneNumber, setPhoneNumber] = useState('');
  const countryTouched = useRef(false);
  const phone = buildPhone(dialCodeFor(phoneCountry), phoneNumber);
  const request: ContactRequest = { ...form, phone };
  const errors = validateContactRequest(request);

  // Enquanto o visitante não escolher o país, acompanha o idioma (ex.: pt → Brasil).
  useEffect(() => {
    if (!countryTouched.current) setPhoneCountry(defaultCountryFor(lang, navigator.language));
  }, [lang]);
  const valid = Object.keys(errors).length === 0;

  const set = <K extends keyof ContactRequest>(key: K, value: ContactRequest[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  // Envia o contato pelo endpoint (e-mail para o dono). Não lança erro: devolve sucesso.
  // O token do Turnstile vale para um único envio: depois de cada tentativa, o widget é recriado.
  const resetCaptcha = () => {
    setCaptchaToken('');
    setWidgetKey((k) => k + 1);
  };

  const sendToEndpoint = async (): Promise<boolean> => {
    if (!CONTACT_ENDPOINT) return false;
    let ok = false;
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...request, lang, website: '', turnstileToken: captchaToken }),
      });
      ok = res.ok;
    } catch {
      ok = false;
    }
    if (TURNSTILE_SITE_KEY) resetCaptcha();
    return ok;
  };

  // Qualquer botão deve gerar o e-mail para o dono, para não perder o lead.
  // O WhatsApp abre primeiro (ainda dentro do clique, para não ser bloqueado).
  const openWhatsapp = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (!valid) return;
    setSendState('sending');
    window.open(buildWhatsappUrl(PROFILE_LINKS.whatsappUrl, buildWhatsappText(request, lang)), '_blank', 'noopener,noreferrer');
    const ok = await sendToEndpoint();
    setSendState(ok ? 'whatsapp' : 'fallback');
    if (!ok) {
      // Sem endpoint ou com falha: garante o e-mail pelo app do visitante.
      window.location.href = buildMailtoUrl(PROFILE_LINKS.email, request, lang);
    }
  };

  const openMailFallback = () => {
    setSendState('fallback');
    window.location.href = buildMailtoUrl(PROFILE_LINKS.email, request, lang);
  };

  const openEmail = async () => {
    setSubmitted(true);
    if (!valid) return;
    setSendState('sending');
    const ok = await sendToEndpoint();
    if (ok) {
      setSendState('sent');
    } else {
      openMailFallback();
    }
  };

  const showError = (key: keyof typeof errors) => submitted && errors[key];

  return (
    <section id="contact-panel" aria-labelledby="contact-panel-title" className="mx-auto max-w-3xl px-4 py-16">
      <h2 id="contact-panel-title" className="text-2xl font-semibold text-slate-900 dark:text-slate-50">{t.title}</h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>

      <form className="mt-8 grid gap-4 sm:grid-cols-2" onSubmit={openWhatsapp} noValidate>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website ?? ''} onChange={(e) => set('website', e.target.value)} />
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {t.name} *
          <input className={inputClass} autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!showError('name')} />
        </label>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {t.company}
          <input className={inputClass} autoComplete="organization" value={form.company} onChange={(e) => set('company', e.target.value)} />
        </label>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {t.email} *
          <input className={inputClass} type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} aria-invalid={!!showError('email')} />
        </label>
        <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
          <span>{t.phone}</span>
          <div className="mt-1 grid grid-cols-[minmax(0,11rem)_1fr] gap-2">
            <label className="sr-only" htmlFor="contact-country">{t.country}</label>
            <select
              id="contact-country"
              className={`${inputClass} mt-0`}
              value={phoneCountry}
              onChange={(e) => {
                countryTouched.current = true;
                setPhoneCountry(e.target.value);
              }}
            >
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {countryName(c.code, lang)} (+{c.dial})
                </option>
              ))}
            </select>
            <label className="sr-only" htmlFor="contact-phone">{t.phone}</label>
            <input
              id="contact-phone"
              className={`${inputClass} mt-0`}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder={phoneCountry === 'BR' ? '11 91234-5678' : ''}
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              aria-invalid={!!showError('phone')}
            />
          </div>
        </div>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 sm:col-span-2">
          {t.topic}
          <select className={inputClass} value={form.topic} onChange={(e) => set('topic', e.target.value as ContactTopic)}>
            {CONTACT_TOPICS.map((topic) => (
              <option key={topic} value={topic}>{t.topics[topic]}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 sm:col-span-2">
          {t.message} *
          <textarea className={`${inputClass} min-h-[120px]`} value={form.message} onChange={(e) => set('message', e.target.value)} aria-invalid={!!showError('message')} />
        </label>
        <label className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300 sm:col-span-2">
          <input type="checkbox" className="mt-1" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} aria-invalid={!!showError('consent')} />
          <span>{t.consent} *</span>
        </label>

        {submitted && !valid && (
          <p role="alert" className="text-sm text-rose-600 dark:text-rose-400 sm:col-span-2">{t.errors}</p>
        )}
        {submitted && showError('phone') && (
          <p role="alert" className="text-sm text-rose-600 dark:text-rose-400 sm:col-span-2">{t.phoneError}</p>
        )}

        <div className="flex flex-wrap gap-3 sm:col-span-2">
          <button type="submit" className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500">
            <MessageSquare className="h-4 w-4" aria-hidden="true" />{t.whatsapp}
          </button>
          <button type="button" onClick={() => void openEmail()} disabled={sendState === 'sending'} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:border-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:text-slate-100">
            <Mail className="h-4 w-4" aria-hidden="true" />{sendState === 'sending' ? t.sending : t.email_btn}
          </button>
        </div>
        {sendState === 'sent' && (
          <p role="status" className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400 sm:col-span-2"><CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />{t.sent}</p>
        )}
        {sendState === 'whatsapp' && (
          <p role="status" className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400 sm:col-span-2"><CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />{t.sentWhatsapp}</p>
        )}
        {sendState === 'fallback' && (
          <p role="status" className="text-sm text-amber-700 dark:text-amber-400 sm:col-span-2">{t.fallback}</p>
        )}
        {TURNSTILE_SITE_KEY && (
          <div className="sm:col-span-2">
            <TurnstileWidget key={widgetKey} siteKey={TURNSTILE_SITE_KEY} lang={lang} onToken={setCaptchaToken} />
          </div>
        )}
        <p className="text-xs text-slate-500 dark:text-slate-400 sm:col-span-2">{t.privacy}</p>
      </form>
    </section>
  );
}
