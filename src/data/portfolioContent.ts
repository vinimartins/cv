import { Language, PortfolioCopy } from '../types/portfolio';
import aeepetMetrics from './aeepetMetrics.generated.json';

export const PROFILE_LINKS = {
  email: 'vinimanara@hotmail.com',
  phoneDisplay: '+55 (11) 97191-9069',
  whatsappUrl: 'https://wa.me/5511971919069',
  githubUrl: 'https://github.com/vinimartins',
  githubLabel: 'github.com/vinimartins',
  linkedinUrl: 'https://linkedin.com/in/vinimanara',
  linkedinLabel: 'linkedin.com/in/vinimanara',
  aeepetUrl: 'https://aeepet.com.br',
  aeepetLabel: 'aeepet.com.br',
};

export const PORTFOLIO_CONTENT: Record<Language, PortfolioCopy> = {
  en: {
    langLabel: 'EN',
    nav: {
      experience: 'Experience',
      projects: 'Projects',
      stack: 'Stack',
      contact: 'Contact',
      cta: "Let's Talk",
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
    },
    hero: {
      availability: 'Available for Remote Full-Stack & AI Engineering Roles',
      headlinePrefix: 'Building Production Software with',
      headlineAccentA: 'AI-First Engineering',
      headlineConnector: '&',
      headlineAccentB: 'Multi-Agent Orchestration.',
      subheadline:
        'I build AI agent systems that route tasks between model providers, fall back automatically when one fails, and ask for human approval before sensitive changes. At AEEPET, a live platform with scheduling, payments and online courses, this runs in a monorepo of six applications. Today I also run a dog hotel and an online and in-person dog training platform — the same operation the software serves every day.',
      primaryCta: 'See How I Can Help',
      resumeButton: 'Download Resume',
      resumeEnglish: 'English PDF',
      resumePortuguese: 'Português PDF',
      githubLabel: 'GitHub',
      aeepetLabel: 'AEEPET live',
      hexatriageLabel: 'HexaTriage',
      linkedinLabel: 'LinkedIn',
      visualCaptionTitle: 'Hexagonal Systems & Agent Mesh',
      visualCaptionSubtitle: 'Ports & Adapters · Multi-LLM Routing · Human-in-the-Loop',
      stats: [
        { value: '7+ Years', label: 'in Software & Systems Engineering' },
        { value: 'Multi-LLM', label: 'Routing (Anthropic Claude + OpenAI Codex)' },
        { value: '100% Typed', label: 'Hexagonal Monorepo Architecture' },
      ],
    },
    projects: {
      sectionTitle: 'Featured Projects & Case Studies',
      sectionSubtitle:
        'Production systems architected with clean boundaries, strict TypeScript contracts, and autonomous agent workflows.',
      items: [
        {
          id: 'aeepet',
          title: 'AEEPET — Production Platform',
          role: 'Founder & Full-Stack Engineer',
          period: 'Sep 2023 – Present',
          summary:
            'A live platform at aeepet.com.br with six applications in one monorepo: a dog hotel, online and in-person dog training, online courses, family management, a central API and an architecture portal. AI agents route tasks between model providers, fall back automatically when one fails, and ask for human approval before sensitive changes.',
          architectureNote:
            `Version ${aeepetMetrics.version}. pnpm/Turborepo monorepo with hexagonal architecture: a pure domain, with boundaries enforced by dependency-cruiser in lint. The Hono API Gateway runs on Cloudflare Workers (${aeepetMetrics.workers} workers in total), and the database is Supabase/PostgreSQL with ${aeepetMetrics.migrations} versioned migrations, RLS and LGPD controls.`,
          tags: [
            'React 19',
            'TypeScript',
            'Hono',
            'Cloudflare Workers',
            'Supabase',
            'PostgreSQL RLS',
            'Mercado Pago',
            'Turborepo',
            'Vitest',
            'Playwright',
          ],
          linkLabel: 'Visit aeepet.com.br',
          href: 'https://aeepet.com.br',
        },
        {
          id: 'hexatriage',
          title: 'HexaTriage — Sentry Incident Triage with Draft PRs',
          role: 'Creator',
          period: 'Public MVP · pilot stage',
          summary:
            'Self-hosted incident triage in two parts: the web service receives Sentry webhooks (HMAC verified, redacted and deduplicated into an incident queue), and the CLI processes that queue — diagnosing root cause with a bring-your-own-key model, validating a patch in a hardened sandbox and opening a draft Pull Request for human review, never auto-merged.',
          architectureNote:
            'Hexagonal TypeScript with BYOK providers (Anthropic, OpenAI, DeepSeek, Ollama), encrypted key vault, cost caps and 269 passing tests. Public synthetic demo and 5-minute install guide in the repo; real-world pilot gates are published honestly.',
          tags: [
            'TypeScript',
            'Node.js',
            'Cloudflare Workers',
            'Sentry Webhooks',
            'BYOK LLMs',
            'Docker Sandbox',
          ],
          linkLabel: 'View repository on GitHub',
          href: 'https://github.com/vinimartins/hexatriage',
        },
        {
          id: 'nasa-project',
          title: 'Near-Earth Asteroids Tracker',
          role: 'Creator',
          period: 'Open source',
          summary:
            'Interactive 3D/4D tracker of asteroids passing near Earth in a 7-day window, integrating NASA NeoWs and JPL orbital data with smart caching.',
          architectureNote: 'React + Three.js front end; 12h cache, request deduplication and exponential backoff keep the NASA API from blocking.',
          tags: ['React', 'Three.js', 'NASA NeoWs', 'JPL CNEOS'],
          linkLabel: 'View project demo',
          href: 'https://vinimartins.github.io/cv/nasa-demo.html',
        },
        {
          id: 'organization-repo-manager',
          title: 'PersonalRepo — GitHub Explorer',
          role: 'Creator',
          period: '2021 · modernized in 2026',
          summary:
            'Explorer for the vinimanara organization repositories on GitHub, with instant search, sorting and cache. Created in 2021 and modernized without rewriting the idea — maintenance and evolution of an older product, not just a new project.',
          architectureNote:
            'React 19 + TypeScript + Vite; debounced search, 6h cache, request deduplication and backoff respecting Retry-After on GitHub API limits, covered by Vitest tests. Source: github.com/vinimartins/PersonalRepo.',
          tags: ['React 19', 'TypeScript', 'Vite', 'GitHub API', 'Vitest'],
          linkLabel: 'View live demo',
          href: 'https://vinimartins.github.io/PersonalRepo/',
        },
      ],
    },
    experience: {
      sectionTitle: 'Experience Timeline',
      sectionSubtitle:
        'Seven+ years spanning enterprise SaaS frontends, API integration engineering, and founder-led AI-First production systems.',
      expandLabel: 'View Architecture & Impact',
      collapseLabel: 'Hide Details',
      items: [
        {
          id: 'aeepet-exp',
          role: 'Founder & Full-Stack Developer',
          company: 'AEEPET',
          period: 'Sep 2023 – Present',
          location: 'São Paulo, Brazil · Remote',
          summary:
            'Architected and shipped the complete AEEPET platform and SMITH/AEEComando multi-agent orchestration workflow from zero to production.',
          highlights: [
            'Designed SMITH/AEEComando agent orchestration with multi-LLM routing (Claude & OpenAI Codex) and automatic provider fallback.',
            'Built a 100% typed Hexagonal TypeScript monorepo separating pure domain rules from infrastructure adapters.',
            'Implemented React + Hono on Cloudflare Workers backed by Supabase/PostgreSQL with strict Row-Level Security (RLS) policies.',
            'Automated CI validation using Vitest suites, strict TypeScript checks, and human-in-the-loop checkpoints for database migrations.',
          ],
        },
        {
          id: 'olos-exp',
          role: 'Frontend / Full-Stack Developer',
          company: 'Olos Tecnologia',
          period: 'Jun 2019 – Sep 2023',
          location: 'São Paulo, Brazil',
          summary:
            'Engineered enterprise web interfaces in React, JavaScript, and TypeScript integrated with high-volume backend REST APIs.',
          highlights: [
            'Delivered modular React and TypeScript interfaces for omnichannel contact center and enterprise operational dashboards.',
            'Integrated complex REST API contracts with resilient error handling, state synchronization, and responsive layouts.',
            'Collaborated closely with backend and QA teams to standardize frontend architecture and maintainability across product releases.',
          ],
        },
        {
          id: 'jadlog-exp',
          role: 'Systems Analyst',
          company: 'DPD Jadlog',
          period: 'Jun 2018 – Mar 2019',
          location: 'São Paulo, Brazil',
          summary:
            'Led e-commerce logistics integrations with the Jadlog REST API, workflow mapping, and technical partner enablement.',
          highlights: [
            'Supported e-commerce engineering teams integrating shipping quote, label generation, and tracking endpoints via Jadlog REST API.',
            'Mapped end-to-end integration workflows and authored structured technical documentation and developer FAQs.',
            'Represented technical partner support directly on-site at Fórum E-commerce Brasil.',
          ],
        },
        {
          id: 'interadapt-exp',
          role: 'Mid-Level Technical Support Analyst',
          company: 'Interadapt-Econocom',
          period: 'Apr 2017 – Mar 2018',
          location: 'São Paulo, Brazil',
          summary:
            'Provided mission-critical CRM, SAP Portal, and VPN support for enterprise banking and insurance accounts (Banco do Brasil & Mapfre).',
          highlights: [
            'Diagnosed and resolved production incidents across CRM workflows, SAP Portal environments, and enterprise VPN access.',
            'Ranked #2 out of 35 analysts in incident resolution productivity while maintaining strict SLA compliance.',
          ],
        },
      ],
    },
    stack: {
      sectionTitle: 'Technical Stack Matrix',
      sectionSubtitle:
        'Pragmatic tooling chosen for type safety, clear domain boundaries, edge performance, and reliable AI orchestration.',
      categories: [
        {
          id: 'ai-agents',
          title: 'AI & Agent Engineering',
          subtitle: 'Multi-provider orchestration and deterministic guardrails',
          items: [
            'Claude (Anthropic)',
            'OpenAI / Codex',
            'OpenCode',
            'LLM APIs',
            'Agent Orchestration',
            'Model Routing & Fallback',
            'Human-in-the-Loop Workflows',
          ],
        },
        {
          id: 'frontend',
          title: 'Frontend',
          subtitle: 'Accessible, responsive, strongly typed client systems',
          items: [
            'React',
            'React Query',
            'Next.js',
            'TypeScript',
            'JavaScript (ES6+)',
            'Tailwind CSS',
          ],
        },
        {
          id: 'backend-edge',
          title: 'Backend & Edge',
          subtitle: 'Clean architecture and low-latency edge APIs',
          items: [
            'Node.js',
            'Hono',
            'Cloudflare Workers',
            'REST APIs',
            'Hexagonal Architecture (Ports & Adapters)',
            'Dependency Injection',
          ],
        },
        {
          id: 'data-devops',
          title: 'Data, DevOps & QA',
          subtitle: 'Row-level security, automated testing, and monorepo tooling',
          items: [
            'PostgreSQL',
            'Supabase (RLS)',
            'SQL',
            'Docker',
            'Git',
            'CI/CD',
            'Vitest',
            'pnpm',
            'Turborepo',
          ],
        },
      ],
    },
    footer: {
      sectionTitle: 'Education, Credentials & Direct Contact',
      sectionSubtitle:
        'Available for remote full-stack engineering, AI systems architecture, and technical leadership roles worldwide.',
      educationTitle: 'Education & Academic Foundation',
      languagesTitle: 'Languages',
      languagesList: [
        { name: 'Portuguese', level: 'Native' },
        { name: 'English', level: 'Advanced' },
      ],
      educationItems: [
        {
          id: 'uninove-ai',
          degree: 'Artificial Intelligence and Machine Learning',
          institution: 'UNINOVE',
          period: 'Nov 2026 – Nov 2027 · in progress',
          focus: 'Skills: Artificial Intelligence, Computer Vision & Machine Learning',
        },
        {
          id: 'fiap',
          degree: 'MBA in Mobile Development: Apps, IoT, Chatbots & Virtual Assistants',
          institution: 'FIAP',
          focus: 'Applied conversational interfaces, mobile systems, and connected architectures',
        },
        {
          id: 'uninove',
          degree: 'Technology Degree in Systems Analysis and Development',
          institution: 'UNINOVE',
          focus: 'Software engineering foundations, relational databases, and systems design',
        },
      ],
      contactTitle: 'Start a Conversation',
      contactSubtitle:
        'Reach out directly for engineering roles, architecture consulting, or technical collaboration.',
      emailLabel: 'Email',
      copyEmailButton: 'Copy Email',
      copiedToast: 'Email copied to clipboard: vinimanara@hotmail.com',
      whatsappLabel: 'WhatsApp / Phone',
      whatsappCta: 'Message on WhatsApp',
      resumeTitle: 'Resume PDF',
      copyright: '© 2026 Vinícius Manara Martins. Built with TypeScript, React & Tailwind CSS.',
    },
  },
  pt: {
    langLabel: 'PT',
    nav: {
      experience: 'Experiência',
      projects: 'Projetos',
      stack: 'Stack',
      contact: 'Contato',
      cta: 'Vamos Conversar',
      menuOpen: 'Abrir menu de navegação',
      menuClose: 'Fechar menu de navegação',
      switchToLight: 'Ativar modo claro',
      switchToDark: 'Ativar modo escuro',
    },
    hero: {
      availability: 'Disponível para posições Full-Stack & Engenharia de IA',
      headlinePrefix: 'Construindo Software em Produção com',
      headlineAccentA: 'Engenharia AI-First',
      headlineConnector: '&',
      headlineAccentB: 'Orquestração Multi-Agente.',
      subheadline:
        'Construo sistemas de agentes de IA que roteiam tarefas entre provedores de modelo, fazem fallback quando um falha e pedem aprovação humana antes de mudanças sensíveis. No AEEPET, uma plataforma real com agendamentos, pagamentos e cursos online, isso roda num monorepo de seis aplicações. Hoje também tenho um hotel para cães e uma plataforma de adestramento online e presencial — a mesma operação que o software atende todos os dias.',
      primaryCta: 'Veja como posso ajudar',
      resumeButton: 'Baixar Currículo',
      resumeEnglish: 'English PDF',
      resumePortuguese: 'Português PDF',
      githubLabel: 'GitHub',
      aeepetLabel: 'AEEPET ao vivo',
      hexatriageLabel: 'HexaTriage',
      linkedinLabel: 'LinkedIn',
      visualCaptionTitle: 'Sistemas Hexagonais & Malha de Agentes',
      visualCaptionSubtitle: 'Portas e adaptadores · Roteamento Multi-LLM · Aprovação humana',
      stats: [
        { value: '7+ Anos', label: 'em Engenharia de Software & Sistemas' },
        { value: 'Multi-LLM', label: 'Roteamento (Anthropic Claude + OpenAI Codex)' },
        { value: '100% Tipado', label: 'Arquitetura Monorepo Hexagonal' },
      ],
    },
    projects: {
      sectionTitle: 'Projetos & Estudos de Caso',
      sectionSubtitle:
        'Sistemas em produção projetados com limites arquiteturais claros, contratos TypeScript estritos e fluxos autônomos de agentes.',
      items: [
        {
          id: 'aeepet',
          title: 'AEEPET — Plataforma em Produção',
          role: 'Fundador & Engenheiro Full-Stack',
          period: 'Set 2023 – Atual',
          summary:
            'Plataforma real em aeepet.com.br com seis aplicações em um único monorepo: hotel para cães, adestramento online e presencial, cursos online, gestão familiar, uma API central e um portal de arquitetura. Agentes de IA roteiam tarefas entre provedores de modelo, fazem fallback quando um falha e pedem aprovação humana antes de mudanças sensíveis.',
          architectureNote:
            `Versão ${aeepetMetrics.version}. Monorepo pnpm/Turborepo com arquitetura hexagonal: o domínio é puro e as fronteiras são verificadas por dependency-cruiser no lint. A API Gateway em Hono roda em Cloudflare Workers, com ${aeepetMetrics.workers} workers no total, e o banco é Supabase/PostgreSQL com ${aeepetMetrics.migrations} migrações versionadas, RLS e LGPD.`,
          tags: [
            'React 19',
            'TypeScript',
            'Hono',
            'Cloudflare Workers',
            'Supabase',
            'PostgreSQL RLS',
            'Mercado Pago',
            'Turborepo',
            'Vitest',
            'Playwright',
          ],
          linkLabel: 'Acessar aeepet.com.br',
          href: 'https://aeepet.com.br',
        },
        {
          id: 'hexatriage',
          title: 'HexaTriage — Triagem de Incidentes Sentry com PR em Rascunho',
          role: 'Criador',
          period: 'MVP público · etapa de piloto',
          summary:
            'Triagem self-hosted de incidentes em duas partes: o serviço web recebe webhooks do Sentry (HMAC verificado, redação e dedupe numa fila de incidentes) e a CLI processa essa fila — diagnostica a causa raiz com modelo BYOK (chave do próprio usuário), valida o patch em sandbox endurecida e abre Pull Request em rascunho para revisão humana, nunca com merge automático.',
          architectureNote:
            'TypeScript hexagonal com provedores BYOK (Anthropic, OpenAI, DeepSeek, Ollama), cofre de chaves criptografado, teto de custo e 269 testes passando. Demo pública sintética e instalação em 5 minutos no repositório; gates do piloto real publicados com honestidade.',
          tags: [
            'TypeScript',
            'Node.js',
            'Cloudflare Workers',
            'Sentry Webhooks',
            'LLMs BYOK',
            'Sandbox Docker',
          ],
          linkLabel: 'Ver repositório no GitHub',
          href: 'https://github.com/vinimartins/hexatriage',
        },
        {
          id: 'nasa-project',
          title: 'Near-Earth Asteroids Tracker',
          role: 'Criador',
          period: 'Código aberto',
          summary:
            'Tracker interativo 3D/4D de asteroides que passam perto da Terra numa janela de 7 dias, integrando NASA NeoWs e dados orbitais do JPL com cache inteligente.',
          architectureNote: 'Front end React + Three.js; cache de 12h, dedupe de requisições e backoff exponencial evitam bloqueio da API da NASA.',
          tags: ['React', 'Three.js', 'NASA NeoWs', 'JPL CNEOS'],
          linkLabel: 'Ver demonstração do projeto',
          href: 'https://vinimartins.github.io/cv/nasa-demo.html',
        },
        {
          id: 'organization-repo-manager',
          title: 'PersonalRepo — GitHub Explorer',
          role: 'Criador',
          period: '2021 · modernizado em 2026',
          summary:
            'Explorador dos repositórios da organização vinimanara no GitHub, com busca instantânea, ordenação e cache. Criado em 2021 e modernizado sem reescrever a ideia — manutenção e evolução de produto antigo, não só projeto novo.',
          architectureNote:
            'React 19 + TypeScript + Vite; busca com debounce, cache de 6h, dedupe de requisições e backoff respeitando Retry-After nos limites da API do GitHub, com testes Vitest. Código: github.com/vinimartins/PersonalRepo.',
          tags: ['React 19', 'TypeScript', 'Vite', 'GitHub API', 'Vitest'],
          linkLabel: 'Ver demo ao vivo',
          href: 'https://vinimartins.github.io/PersonalRepo/',
        },
      ],
    },
    experience: {
      sectionTitle: 'Trajetória Profissional',
      sectionSubtitle:
        'Mais de 7 anos atuando entre frontends corporativos de alta escala, integrações de APIs e sistemas AI-First em produção.',
      expandLabel: 'Ver Arquitetura & Impacto',
      collapseLabel: 'Ocultar Detalhes',
      items: [
        {
          id: 'aeepet-exp',
          role: 'Fundador & Desenvolvedor Full-Stack',
          company: 'AEEPET',
          period: 'Set 2023 – Atual',
          location: 'São Paulo, Brasil · Remoto',
          summary:
            'Projetou e colocou em produção a plataforma completa AEEPET e o fluxo de orquestração multi-agente SMITH/AEEComando do zero.',
          highlights: [
            'Desenvolveu a orquestração de agentes SMITH/AEEComando com roteamento multi-LLM (Claude & OpenAI Codex) e fallback automático.',
            'Estruturou monorepo Hexagonal 100% tipado em TypeScript separando regras puras de domínio dos adaptadores de infraestrutura.',
            'Implementou React + Hono em Cloudflare Workers com banco Supabase/PostgreSQL protegido por políticas estritas de Row-Level Security (RLS).',
            'Automatizou validação em CI com suítes Vitest, type-checking estrito e checkpoints de aprovação humana para migrações de banco.',
          ],
        },
        {
          id: 'olos-exp',
          role: 'Desenvolvedor Frontend / Full-Stack',
          company: 'Olos Tecnologia',
          period: 'Jun 2019 – Set 2023',
          location: 'São Paulo, Brasil',
          summary:
            'Desenvolveu interfaces web corporativas em React, JavaScript e TypeScript integradas a APIs REST de backend de alto volume.',
          highlights: [
            'Entregou interfaces modulares em React e TypeScript para plataformas omnichannel e painéis operacionais corporativos.',
            'Integrou contratos complexos de APIs REST com tratamento resiliente de erros, sincronização de estado e layouts responsivos.',
            'Atuou junto aos times de backend e QA para padronizar arquitetura frontend e manutenibilidade entre releases.',
          ],
        },
        {
          id: 'jadlog-exp',
          role: 'Analista de Sistemas',
          company: 'DPD Jadlog',
          period: 'Jun 2018 – Mar 2019',
          location: 'São Paulo, Brasil',
          summary:
            'Liderou integrações de e-commerce com a API REST Jadlog, mapeamento de fluxos e habilitação técnica de parceiros.',
          highlights: [
            'Apoiou times de engenharia de e-commerce na integração de cotação de frete, geração de etiquetas e rastreamento via API REST Jadlog.',
            'Mapeou fluxos completos de integração e elaborou documentação técnica e FAQs para desenvolvedores.',
            'Representou o suporte técnico a parceiros presencialmente no Fórum E-commerce Brasil.',
          ],
        },
        {
          id: 'interadapt-exp',
          role: 'Analista de Suporte Técnico Pleno',
          company: 'Interadapt-Econocom',
          period: 'Abr 2017 – Mar 2018',
          location: 'São Paulo, Brasil',
          summary:
            'Atuação em suporte crítico de CRM, Portal SAP e VPN para grandes contas financeiras e seguradoras (Banco do Brasil & Mapfre).',
          highlights: [
            'Diagnosticou e resolveu incidentes em produção envolvendo fluxos de CRM, ambientes Portal SAP e acessos VPN corporativos.',
            'Alcançou o 2º lugar entre 35 analistas em produtividade na resolução de incidentes cumprindo SLAs rigorosos.',
          ],
        },
      ],
    },
    stack: {
      sectionTitle: 'Matriz Tecnológica',
      sectionSubtitle:
        'Ferramentas escolhidas pela segurança de tipos, fronteiras limpas de domínio, performance na edge e confiabilidade na orquestração de IA.',
      categories: [
        {
          id: 'ai-agents',
          title: 'Engenharia de IA & Agentes',
          subtitle: 'Orquestração multi-provedor e guardrails determinísticos',
          items: [
            'Claude (Anthropic)',
            'OpenAI / Codex',
            'OpenCode',
            'LLM APIs',
            'Orquestração de Agentes',
            'Roteamento e fallback de modelos',
            'Fluxos com aprovação humana',
          ],
        },
        {
          id: 'frontend',
          title: 'Frontend',
          subtitle: 'Interfaces acessíveis, responsivas e fortemente tipadas',
          items: [
            'React',
            'React Query',
            'Next.js',
            'TypeScript',
            'JavaScript (ES6+)',
            'Tailwind CSS',
          ],
        },
        {
          id: 'backend-edge',
          title: 'Backend & Edge',
          subtitle: 'Arquitetura limpa e APIs de baixa latência na edge',
          items: [
            'Node.js',
            'Hono',
            'Cloudflare Workers',
            'APIs REST',
            'Arquitetura hexagonal (portas e adaptadores)',
            'Injeção de Dependência',
          ],
        },
        {
          id: 'data-devops',
          title: 'Dados, DevOps & QA',
          subtitle: 'Segurança em nível de linha, testes automatizados e monorepos',
          items: [
            'PostgreSQL',
            'Supabase (RLS)',
            'SQL',
            'Docker',
            'Git',
            'CI/CD',
            'Vitest',
            'pnpm',
            'Turborepo',
          ],
        },
      ],
    },
    footer: {
      sectionTitle: 'Formação, Credenciais & Contato Direto',
      sectionSubtitle:
        'Disponível para posições remotas de engenharia full-stack, arquitetura de sistemas de IA e liderança técnica.',
      educationTitle: 'Formação Acadêmica',
      languagesTitle: 'Idiomas',
      languagesList: [
        { name: 'Português', level: 'Nativo' },
        { name: 'Inglês', level: 'Avançado' },
      ],
      educationItems: [
        {
          id: 'uninove-ai',
          degree: 'Inteligência Artificial e Aprendizagem de Máquina',
          institution: 'UNINOVE',
          period: 'nov. de 2026 – nov. de 2027 · em andamento',
          focus: 'Competências: Inteligência Artificial, Visão Computacional e Aprendizagem de Máquina',
        },
        {
          id: 'fiap',
          degree: 'MBA em Desenvolvimento Mobile: Apps, IoT, Chatbots & Assistentes Virtuais',
          institution: 'FIAP',
          focus: 'Interfaces conversacionais aplicadas, sistemas móveis e arquiteturas conectadas',
        },
        {
          id: 'uninove',
          degree: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
          institution: 'UNINOVE',
          focus: 'Fundamentos de engenharia de software, bancos relacionais e projeto de sistemas',
        },
      ],
      contactTitle: 'Contato direto',
      contactSubtitle:
        'Entre em contato diretamente para vagas de engenharia, consultoria de arquitetura ou colaborações técnicas.',
      emailLabel: 'E-mail',
      copyEmailButton: 'Copiar E-mail',
      copiedToast: 'E-mail copiado para a área de transferência: vinimanara@hotmail.com',
      whatsappLabel: 'WhatsApp / Telefone',
      whatsappCta: 'Conversar no WhatsApp',
      resumeTitle: 'Currículo PDF',
      copyright: '© 2026 Vinícius Manara Martins. Construído com TypeScript, React & Tailwind CSS.',
    },
  },
};
