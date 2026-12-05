import type { Language } from '../types/portfolio';
import { PROFILE_LINKS } from '../data/portfolioContent';

const COPY = {
  en: {
    eyebrow: 'How I can help',
    title: 'I build software that people use every day',
    subtitle:
      'I turn an idea or a slow, manual process into a working system: a website, an app, a booking or payment flow, or automation with artificial intelligence. You always get a clear plan and someone to talk to.',
    servicesTitle: 'What I do',
    services: [
      { title: 'Websites and systems', text: 'From a simple site to a full system with a login area, a control panel and reports for your team.' },
      { title: 'Bookings and payments', text: 'Online scheduling and payments by card or instant transfer, with automatic confirmation to customers.' },
      { title: 'Automation with AI', text: 'Tasks that used to take hours, done by software. A person reviews the important decisions before anything goes out.' },
      { title: 'Security and privacy', text: 'Each customer sees only their own data, and the system follows Brazil’s data protection law (LGPD).' },
    ],
    forCompaniesTitle: 'For companies',
    forCompanies: [
      'Start a project from scratch, or take over and improve an existing one.',
      'Bring automation and AI into your operation without losing control.',
      'Get a clear scope and timeline before any work starts.',
    ],
    forVisitorsTitle: 'For recruiters and visitors',
    forVisitors: [
      'Hiring a full-stack developer or an AI engineer? See the work below and get in touch.',
      'Need a consultant for a project? I can start with a short conversation.',
    ],
    liveTitle: 'See a live example',
    liveText: 'AEEPET is a platform in production, with scheduling, payments and courses, built by me.',
    liveCta: 'Open AEEPET',
    contactCta: 'Start a conversation',
    stepsTitle: 'How it works',
    steps: [
      { title: 'Talk', text: 'You tell me the goal and the problem. No technical language needed.' },
      { title: 'Plan', text: 'I send a short plan with scope, steps and an estimate.' },
      { title: 'Deliver', text: 'Work in small deliveries, and you see progress as it happens.' },
    ],
  },
  pt: {
    eyebrow: 'Como posso ajudar',
    title: 'Eu crio sistemas que as pessoas usam todos os dias',
    subtitle:
      'Transformo uma ideia ou um processo manual e lento em um sistema que funciona: um site, um app, um fluxo de agendamento e pagamento, ou automações com inteligência artificial. Você sempre tem um plano claro e uma pessoa para conversar.',
    servicesTitle: 'O que eu faço',
    services: [
      { title: 'Sites e sistemas', text: 'De um site simples a um sistema completo, com área de login, painel de controle e relatórios para sua equipe.' },
      { title: 'Agendamentos e pagamentos', text: 'Agenda online e pagamentos por cartão ou PIX, com confirmação automática para o cliente.' },
      { title: 'Automação com IA', text: 'Tarefas que levavam horas, feitas por software. Uma pessoa revisa as decisões importantes antes de qualquer envio.' },
      { title: 'Segurança e privacidade', text: 'Cada cliente vê apenas os próprios dados, e o sistema segue a Lei Geral de Proteção de Dados (LGPD).' },
    ],
    forCompaniesTitle: 'Para empresas',
    forCompanies: [
      'Iniciar um projeto do zero, ou assumir e melhorar um sistema que já existe.',
      'Levar automação e IA para a sua operação sem perder o controle.',
      'Ter escopo e prazo claros antes de qualquer trabalho começar.',
    ],
    forVisitorsTitle: 'Para recrutadores e visitantes',
    forVisitors: [
      'Procurando um desenvolvedor full-stack ou um engenheiro de IA? Veja os trabalhos abaixo e fale comigo.',
      'Precisa de um consultor para um projeto? Podemos começar com uma conversa curta.',
    ],
    liveTitle: 'Veja um exemplo no ar',
    liveText: 'O AEEPET é uma plataforma em produção, com agendamentos, pagamentos e cursos, desenvolvida por mim.',
    liveCta: 'Abrir o AEEPET',
    contactCta: 'Iniciar uma conversa',
    stepsTitle: 'Como funciona',
    steps: [
      { title: 'Conversamos', text: 'Você me conta o objetivo e o problema. Não precisa de linguagem técnica.' },
      { title: 'Planejo', text: 'Envio um plano curto com escopo, etapas e uma estimativa.' },
      { title: 'Entrego', text: 'Trabalho em entregas pequenas, e você acompanha o progresso a cada uma.' },
    ],
  },
} as const;

export function HowIHelpSection({ lang }: { lang: Language }) {
  const t = COPY[lang];
  return (
    <section id="how-i-help" aria-labelledby="how-i-help-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400">{t.eyebrow}</p>
      <h2 id="how-i-help-title" className="mt-2 text-3xl font-semibold text-slate-900 dark:text-slate-50">{t.title}</h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">{t.subtitle}</p>

      <h3 className="mt-12 text-lg font-semibold text-slate-900 dark:text-slate-100">{t.servicesTitle}</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {t.services.map((service) => (
          <div key={service.title} className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">{service.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{service.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t.forCompaniesTitle}</h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {t.forCompanies.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-cyan-600 dark:text-cyan-400">•</span><span>{item}</span></li>)}
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t.forVisitorsTitle}</h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {t.forVisitors.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-cyan-600 dark:text-cyan-400">•</span><span>{item}</span></li>)}
          </ul>
        </div>
      </div>

      <div className="mt-12 rounded-xl border border-cyan-600/30 bg-cyan-50/50 p-6 dark:border-cyan-500/30 dark:bg-cyan-500/5">
        <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t.liveTitle}</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.liveText}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={PROFILE_LINKS.aeepetUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-700 dark:bg-cyan-500 dark:text-slate-950">
            {t.liveCta}
          </a>
          <a href="#contact-panel" className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:border-cyan-600 dark:border-slate-700 dark:text-slate-100">
            {t.contactCta}
          </a>
        </div>
      </div>

      <h3 className="mt-12 text-lg font-semibold text-slate-900 dark:text-slate-100">{t.stepsTitle}</h3>
      <ol className="mt-4 grid gap-4 md:grid-cols-3">
        {t.steps.map((step, i) => (
          <li key={step.title} className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
            <span className="font-mono text-xs text-cyan-700 dark:text-cyan-400">0{i + 1}</span>
            <h4 className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{step.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
