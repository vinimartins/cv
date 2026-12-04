import type { Language } from '../types/portfolio';

export interface GlossaryEntry {
  /** Termos que disparam o tooltip (regex sem fronteiras; a fronteira é aplicada depois). */
  pattern: string;
  en: string;
  pt: string;
}

export const GLOSSARY: GlossaryEntry[] = [
  { pattern: 'RLS|Row-Level Security', en: 'Row-Level Security: a database rule that limits each row to the users allowed to see it.', pt: 'Row-Level Security: regra do banco que limita cada linha aos usuários autorizados a vê-la.' },
  { pattern: 'LGPD', en: 'Brazil’s general data protection law, similar to GDPR.', pt: 'Lei Geral de Proteção de Dados: lei brasileira de privacidade de dados.' },
  { pattern: 'HMAC', en: 'A signature that proves a message came from a trusted sender and was not altered.', pt: 'Assinatura que prova que a mensagem veio de um remetente confiável e não foi alterada.' },
  { pattern: 'webhooks?', en: 'An automatic message one service sends to another when something happens.', pt: 'Mensagem automática que um serviço envia a outro quando algo acontece.' },
  { pattern: 'hexagonal architecture|arquitetura hexagonal', en: 'A code structure where business rules do not depend on databases, APIs or frameworks.', pt: 'Estrutura de código em que as regras de negócio não dependem de banco, APIs ou frameworks.' },
  { pattern: 'monorepo', en: 'One repository that holds several related projects.', pt: 'Um único repositório que reúne vários projetos relacionados.' },
  { pattern: 'Turborepo', en: 'A build tool that speeds up tasks in a monorepo.', pt: 'Ferramenta que acelera as tarefas de build em um monorepo.' },
  { pattern: 'multi-agent|multi-agente|multiagente', en: 'Several AI agents, each with a role, working together on a task.', pt: 'Vários agentes de IA, cada um com um papel, trabalhando juntos em uma tarefa.' },
  { pattern: 'orchestration|orquestração|orquestrador', en: 'Coordinating several steps or AI agents toward one goal.', pt: 'Coordenação de várias etapas ou agentes de IA para atingir um objetivo.' },
  { pattern: 'guardrails?', en: 'Rules that limit what an AI system can do or output.', pt: 'Regras que limitam o que um sistema de IA pode fazer ou devolver.' },
  { pattern: 'human-in-the-loop', en: 'A person reviews or approves key decisions made by the automation.', pt: 'Uma pessoa revisa ou aprova as decisões importantes tomadas pela automação.' },
  { pattern: 'edge', en: 'Servers placed close to users, which reduces response time.', pt: 'Servidores próximos ao usuário, que reduzem o tempo de resposta.' },
  { pattern: 'deduplica\\w*|dedupe', en: 'Removes repeated alerts so the same incident appears only once.', pt: 'Remove alertas repetidos para que o mesmo incidente apareça uma só vez.' },
  { pattern: 'triagem|triage', en: 'Sorting incoming items by urgency and type.', pt: 'Organização dos itens recebidos por urgência e tipo.' },
  { pattern: 'migrations?|migrações', en: 'Versioned scripts that change the database structure in a controlled way.', pt: 'Scripts versionados que alteram a estrutura do banco de forma controlada.' },
  { pattern: 'Cloudflare Workers|Workers', en: 'Serverless code that runs on Cloudflare’s global network.', pt: 'Código sem servidor que roda na rede global da Cloudflare.' },
  { pattern: 'Supabase', en: 'A hosted platform with a PostgreSQL database and authentication.', pt: 'Plataforma hospedada com banco PostgreSQL e autenticação.' },
  { pattern: 'PostgreSQL', en: 'An open-source relational database.', pt: 'Banco de dados relacional de código aberto.' },
  { pattern: 'SLA', en: 'Service level agreement: the agreed response or resolution time.', pt: 'Acordo de nível de serviço: o prazo combinado de resposta ou solução.' },
  { pattern: 'CRM', en: 'Customer relationship management software.', pt: 'Software de gestão de relacionamento com clientes.' },
  { pattern: 'VPN', en: 'Virtual private network: an encrypted connection to a corporate network.', pt: 'Rede privada virtual: conexão criptografada com a rede corporativa.' },
  { pattern: 'CI', en: 'Continuous integration: automatic checks (lint, tests, build) on every change.', pt: 'Integração contínua: verificações automáticas (lint, testes, build) em cada mudança.' },
  { pattern: 'PIX', en: 'Brazil’s instant payment system.', pt: 'Sistema brasileiro de pagamento instantâneo.' },
  { pattern: 'lint', en: 'An automatic checker for code style and common errors.', pt: 'Verificador automático de estilo e erros comuns no código.' },
  { pattern: 'JSONL', en: 'A file format with one JSON record per line.', pt: 'Formato de arquivo com um registro JSON por linha.' },
  { pattern: 'LLMs?', en: 'Large language model, such as Claude or GPT.', pt: 'Modelo de linguagem de grande porte, como Claude ou GPT.' },
  { pattern: 'fallback', en: 'A backup option used when the main one fails.', pt: 'Opção de reserva usada quando a principal falha.' },
  { pattern: 'Sentry', en: 'A service that monitors applications and reports failures.', pt: 'Serviço que monitora aplicações e reporta falhas.' },
];

export function glossaryFor(lang: Language): (entry: GlossaryEntry) => string {
  return (entry) => (lang === 'pt' ? entry.pt : entry.en);
}
