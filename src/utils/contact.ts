import type { Language } from '../types/portfolio';
import { phoneDigitsValid } from './phone';

export const CONTACT_TOPICS = ['job', 'project', 'consulting', 'other'] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export interface ContactRequest {
  name: string;
  company: string;
  email: string;
  phone: string;
  topic: ContactTopic;
  message: string;
  consent: boolean;
  website?: string;
}

export type ContactErrors = Partial<Record<'name' | 'email' | 'phone' | 'message' | 'consent', true>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactRequest(req: ContactRequest): ContactErrors {
  const errors: ContactErrors = {};
  if (req.name.trim().length < 2) errors.name = true;
  if (!EMAIL_RE.test(req.email.trim())) errors.email = true;
  if (req.message.trim().length < 10) errors.message = true;
  if (req.phone.trim() !== '' && !phoneDigitsValid(req.phone)) errors.phone = true;
  if (!req.consent) errors.consent = true;
  return errors;
}

const TOPIC_LABEL: Record<Language, Record<ContactTopic, string>> = {
  en: { job: 'Job opportunity', project: 'Project', consulting: 'Consulting', other: 'Other' },
  pt: { job: 'Vaga', project: 'Projeto', consulting: 'Consultoria', other: 'Outro' },
};

/** Texto para WhatsApp: *negrito* com asteriscos, quebras de linha reais. */
export function buildWhatsappText(req: ContactRequest, lang: Language): string {
  const t = lang === 'pt'
    ? { head: 'Novo contato pelo portfólio', name: 'Nome', company: 'Empresa', email: 'E-mail', phone: 'Telefone', topic: 'Assunto', message: 'Mensagem', none: 'não informado' }
    : { head: 'New contact from the portfolio', name: 'Name', company: 'Company', email: 'Email', phone: 'Phone', topic: 'Topic', message: 'Message', none: 'not provided' };
  const lines = [
    `*${t.head}*`,
    '',
    `*${t.name}:* ${req.name.trim()}`,
    `*${t.company}:* ${req.company.trim() || t.none}`,
    `*${t.email}:* ${req.email.trim()}`,
    `*${t.phone}:* ${req.phone.trim() || t.none}`,
    `*${t.topic}:* ${TOPIC_LABEL[lang][req.topic]}`,
    '',
    `*${t.message}:*`,
    req.message.trim(),
  ];
  return lines.join('\n');
}

export function buildWhatsappUrl(baseUrl: string, text: string): string {
  return `${baseUrl}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoUrl(recipient: string, req: ContactRequest, lang: Language): string {
  const subject = lang === 'pt'
    ? `Contato pelo portfólio: ${req.name.trim()}`
    : `Portfolio contact: ${req.name.trim()}`;
  const body = buildWhatsappText(req, lang).replace(/\*/g, '');
  const params = new URLSearchParams({ cc: req.email.trim(), subject, body });
  // URLSearchParams usa "+" para espaço; mailto aceita %20.
  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`;
}
