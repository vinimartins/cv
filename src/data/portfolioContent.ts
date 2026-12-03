import { Language, PortfolioCopy } from '../types/portfolio';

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
      architecture: 'Architecture',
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
        'Full-Stack Developer & Founder of AEEPET. I architect TypeScript/React/PostgreSQL systems powered by autonomous agent pipelines (Claude & OpenAI), hexagonal architecture, and human-in-the-loop safety.',
      primaryCta: 'Explore SMITH Architecture',
      resumeButton: 'Download Resume',
      resumeEnglish: 'English PDF',
      resumePortuguese: 'Português PDF',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      visualCaptionTitle: 'Hexagonal Systems & Agent Mesh',
      visualCaptionSubtitle: 'Ports & Adapters · Multi-LLM Routing · Human-in-the-Loop',
      stats: [
        { value: '7+ Years', label: 'in Software & Systems Engineering' },
        { value: 'Multi-LLM', label: 'Routing (Anthropic Claude + OpenAI Codex)' },
        { value: '100% Typed', label: 'Hexagonal Monorepo Architecture' },
      ],
    },
    orchestrator: {
      sectionTitle: 'AI-First Workflow & SMITH Orchestrator',
      sectionSubtitle:
        'Interactive architecture of SMITH / AEEComando — the queue-based multi-agent orchestration engine coordinating specialized engineering agents in production at AEEPET.',
      scenarioLabel: 'Task Scenario',
      simulateButton: 'Simulate Task Run',
      runningButton: 'Running Pipeline...',
      resetButton: 'Reset',
      terminalTitle: 'SMITH Execution Log',
      stageLabel: 'Stage',
      riskLabel: 'Risk Profile',
      providerLabel: 'Primary LLM',
      fallbackLabel: 'Fallback',
      gateWaitingTitle: 'Human Approval Required',
      gateWaitingDesc:
        'Critical security, auth, or PostgreSQL RLS migration detected. Execution paused until engineer sign-off.',
      approveGateButton: 'Approve & Deploy Gate',
      gateApprovedLabel: 'Gate Approved by Engineer',
      stages: [
        {
          id: 'routing',
          stepNumber: '01',
          title: 'Task Routing & Risk Analysis',
          shortLabel: 'Routing & Risk',
          summary:
            'Classifies task type, complexity, and risk; routes dynamically between Claude (Anthropic) and Codex (OpenAI) with automatic provider fallback.',
          detail:
            'Parses incoming engineering tickets into domain scope, assigns risk tier, and dispatches to the optimal LLM worker with latency and quota failover.',
          accent: 'cyan',
          metricsLabel: 'Dynamic Provider Failover',
        },
        {
          id: 'hexagonal',
          stepNumber: '02',
          title: 'Hexagonal Domain Execution',
          shortLabel: 'Hexagonal Execution',
          summary:
            'Enforces Ports & Adapters in a TypeScript monorepo with dependency injection at the gateway.',
          detail:
            'Isolates pure domain entities and use cases from Hono edge adapters, Cloudflare Workers bindings, and Supabase repositories.',
          accent: 'violet',
          metricsLabel: 'Ports & Adapters Isolation',
        },
        {
          id: 'quality',
          stepNumber: '03',
          title: 'Automated Quality Gates',
          shortLabel: 'Quality Gates',
          summary:
            'Runs Vitest suites, strict TypeScript type-checking, and smoke tests.',
          detail:
            'Validates contract schemas, unit assertions, and worker route smoke checks before any branch can reach staging.',
          accent: 'cyan',
          metricsLabel: 'Vitest + Strict TSC',
        },
        {
          id: 'hitl',
          stepNumber: '04',
          title: 'Human-in-the-Loop Gate',
          shortLabel: 'Human Gate',
          summary:
            'Mandatory human approval checkpoint for critical security, auth, and PostgreSQL/RLS database migrations.',
          detail:
            'Surfaces exact SQL policy diffs and blast-radius verification so sensitive production boundaries never ship unreviewed.',
          accent: 'violet',
          metricsLabel: 'Zero Unreviewed Migrations',
        },
      ],
      scenarios: [
        {
          id: 'rls-migration',
          label: 'PostgreSQL RLS Policy Migration',
          taskTitle: 'Add tenant isolation RLS policy on bookings & training_sessions',
          riskLevel: 'HIGH',
          primaryProvider: 'Claude Sonnet (Anthropic)',
          fallbackProvider: 'OpenAI Codex',
          requiresHumanGate: true,
          logsByStage: {
            routing: [
              {
                timestamp: '00:00.12',
                level: 'INFO',
                actor: 'smith-router',
                message: 'Queued job #482: "Add tenant isolation RLS policy on bookings"',
              },
              {
                timestamp: '00:00.28',
                level: 'ROUTE',
                actor: 'risk-analyzer',
                message: 'Blast radius: auth + PostgreSQL schema -> Risk classified as HIGH.',
              },
              {
                timestamp: '00:00.41',
                level: 'ROUTE',
                actor: 'llm-gateway',
                message: 'Assigned primary: Anthropic Claude · Fallback armed: OpenAI Codex.',
              },
            ],
            hexagonal: [
              {
                timestamp: '00:01.05',
                level: 'INFO',
                actor: 'arch-agent',
                message: 'Injected BookingRepository port into packages/domain/src/bookings.',
              },
              {
                timestamp: '00:01.64',
                level: 'INFO',
                actor: 'db-adapter',
                message: 'Generated Supabase migration 20261201_rls_bookings_owner_scope.sql.',
              },
              {
                timestamp: '00:02.10',
                level: 'PASS',
                actor: 'boundary-lint',
                message: 'Hexagonal boundary check passed: 0 infrastructure imports in domain.',
              },
            ],
            quality: [
              {
                timestamp: '00:02.75',
                level: 'INFO',
                actor: 'qa-runner',
                message: 'Running tsc --noEmit across 4 monorepo workspaces...',
              },
              {
                timestamp: '00:03.40',
                level: 'PASS',
                actor: 'vitest',
                message: '42/42 unit & RLS policy contract tests passed (312ms).',
              },
              {
                timestamp: '00:03.92',
                level: 'PASS',
                actor: 'smoke-worker',
                message: 'Hono Cloudflare Worker smoke routes verified (200 OK / 403 RLS denied).',
              },
            ],
            hitl: [
              {
                timestamp: '00:04.15',
                level: 'GATE',
                actor: 'hitl-guard',
                message: 'Paused at Human-in-the-Loop Gate: SQL RLS migration requires sign-off.',
              },
              {
                timestamp: '00:04.18',
                level: 'GATE',
                actor: 'diff-summary',
                message: 'Policy: auth.uid() = owner_id enforced on SELECT, INSERT, UPDATE.',
              },
            ],
          },
          approvalLog: {
            timestamp: '00:05.00',
            level: 'DONE',
            actor: 'vinicius.martins',
            message: 'Approved migration #482. Applied safely to production PostgreSQL.',
          },
        },
        {
          id: 'booking-flow',
          label: 'React Scheduling & Boarding Flow',
          taskTitle: 'Implement multi-pet boarding date range validation & React Query cache sync',
          riskLevel: 'MEDIUM',
          primaryProvider: 'OpenAI Codex',
          fallbackProvider: 'Claude Sonnet (Anthropic)',
          requiresHumanGate: false,
          logsByStage: {
            routing: [
              {
                timestamp: '00:00.10',
                level: 'INFO',
                actor: 'smith-router',
                message: 'Queued job #489: "Multi-pet boarding date validation & cache sync"',
              },
              {
                timestamp: '00:00.24',
                level: 'ROUTE',
                actor: 'risk-analyzer',
                message: 'Scope: frontend UI + shared Zod contracts -> Risk classified as MEDIUM.',
              },
              {
                timestamp: '00:00.39',
                level: 'ROUTE',
                actor: 'llm-gateway',
                message: 'Assigned primary: OpenAI Codex · Fallback armed: Anthropic Claude.',
              },
            ],
            hexagonal: [
              {
                timestamp: '00:01.02',
                level: 'INFO',
                actor: 'domain-agent',
                message: 'Added calculateBoardingSlots() pure rule in packages/domain/scheduling.',
              },
              {
                timestamp: '00:01.58',
                level: 'INFO',
                actor: 'ui-agent',
                message: 'Wired React Query optimistic mutation in apps/web/src/features/booking.',
              },
              {
                timestamp: '00:02.04',
                level: 'PASS',
                actor: 'di-gateway',
                message: 'Gateway adapter typed against shared Hono RPC contract.',
              },
            ],
            quality: [
              {
                timestamp: '00:02.68',
                level: 'INFO',
                actor: 'qa-runner',
                message: 'Executing pnpm --filter @aeepet/web typecheck && test...',
              },
              {
                timestamp: '00:03.22',
                level: 'PASS',
                actor: 'vitest',
                message: '29/29 scheduling & overlap edge-case tests passed (184ms).',
              },
              {
                timestamp: '00:03.70',
                level: 'PASS',
                actor: 'smoke-ui',
                message: 'Booking form validation & optimistic rollback verified.',
              },
            ],
            hitl: [
              {
                timestamp: '00:04.05',
                level: 'PASS',
                actor: 'hitl-guard',
                message: 'No auth or schema mutations detected. Audit snapshot archived.',
              },
              {
                timestamp: '00:04.22',
                level: 'DONE',
                actor: 'smith-release',
                message: 'PR #118 auto-verified and ready for merge to main.',
              },
            ],
          },
          approvalLog: {
            timestamp: '00:04.40',
            level: 'DONE',
            actor: 'vinicius.martins',
            message: 'Confirmed release sign-off for PR #118.',
          },
        },
        {
          id: 'edge-webhook',
          label: 'Cloudflare Worker Webhook Guard',
          taskTitle: 'Hono edge endpoint HMAC signature verification with provider fallback',
          riskLevel: 'HIGH',
          primaryProvider: 'Claude Sonnet (Anthropic)',
          fallbackProvider: 'OpenAI Codex',
          requiresHumanGate: true,
          logsByStage: {
            routing: [
              {
                timestamp: '00:00.14',
                level: 'INFO',
                actor: 'smith-router',
                message: 'Queued job #494: "Hono edge HMAC verification with fallback test"',
              },
              {
                timestamp: '00:00.31',
                level: 'ROUTE',
                actor: 'risk-analyzer',
                message: 'Scope: edge auth + webhook ingestion -> Risk classified as HIGH.',
              },
              {
                timestamp: '00:00.52',
                level: 'ROUTE',
                actor: 'llm-gateway',
                message: 'Primary provider rate-limited (429) -> Switched cleanly to fallback Codex.',
              },
            ],
            hexagonal: [
              {
                timestamp: '00:01.18',
                level: 'INFO',
                actor: 'edge-agent',
                message: 'Defined SignatureVerifierPort in packages/core/ports/security.ts.',
              },
              {
                timestamp: '00:01.72',
                level: 'INFO',
                actor: 'worker-adapter',
                message: 'Implemented WebCrypto subtle timing-safe adapter for Cloudflare Workers.',
              },
              {
                timestamp: '00:02.15',
                level: 'PASS',
                actor: 'boundary-lint',
                message: 'DI container verified: zero Node-only crypto imports in Worker bundle.',
              },
            ],
            quality: [
              {
                timestamp: '00:02.79',
                level: 'INFO',
                actor: 'qa-runner',
                message: 'Running Worker bundle check & Vitest cryptographic edge suite...',
              },
              {
                timestamp: '00:03.35',
                level: 'PASS',
                actor: 'vitest',
                message: '18/18 HMAC replay & invalid-signature tests passed (96ms).',
              },
              {
                timestamp: '00:03.85',
                level: 'PASS',
                actor: 'smoke-worker',
                message: 'Edge middleware latency benchmark: 1.8ms median verification.',
              },
            ],
            hitl: [
              {
                timestamp: '00:04.10',
                level: 'GATE',
                actor: 'hitl-guard',
                message: 'Paused at Human-in-the-Loop Gate: Edge security middleware change.',
              },
              {
                timestamp: '00:04.14',
                level: 'GATE',
                actor: 'diff-summary',
                message: 'Review required for webhook secret rotation & replay window (300s).',
              },
            ],
          },
          approvalLog: {
            timestamp: '00:05.05',
            level: 'DONE',
            actor: 'vinicius.martins',
            message: 'Approved edge HMAC guard. Deployed to Cloudflare Workers production.',
          },
        },
      ],
    },
    projects: {
      sectionTitle: 'Featured Projects & Case Studies',
      sectionSubtitle:
        'Production systems architected with clean boundaries, strict TypeScript contracts, and autonomous agent workflows.',
      items: [
        {
          id: 'smith',
          title: 'SMITH / AEEComando — AI Agent Orchestrator',
          role: 'Creator & Architect',
          period: '2024 – Present',
          summary:
            'Queue-based multi-agent orchestration engine coordinating specialized agents for architecture, frontend, code review, and testing with step logging and provider fallback.',
          architectureNote:
            'Routes work dynamically across Anthropic Claude and OpenAI Codex with deterministic quality gates and mandatory human sign-off for high-risk migrations.',
          tags: [
            'Claude API',
            'OpenAI Codex',
            'OpenCode',
            'TypeScript',
            'Task Queues',
            'Human-in-the-Loop',
          ],
          linkLabel: 'Inspect Orchestrator Above',
          href: '#architecture',
        },
        {
          id: 'aeepet',
          title: 'AEEPET Platform',
          role: 'Founder & Full-Stack Engineer',
          period: 'Sep 2023 – Present',
          summary:
            'End-to-end pet boarding, scheduling, and behavioral dog training platform. Built with hexagonal architecture, edge REST APIs on Cloudflare Workers, and strict Row-Level Security (RLS) on Supabase/PostgreSQL.',
          architectureNote:
            'Monorepo structured around Ports & Adapters with Hono edge endpoints, React Query client caching, and Vitest CI validation.',
          tags: [
            'React',
            'TypeScript',
            'Hono',
            'Cloudflare Workers',
            'Supabase',
            'PostgreSQL RLS',
            'Vitest',
          ],
          linkLabel: 'Visit aeepet.com.br',
          href: 'https://aeepet.com.br',
        },
        {
          id: 'hexatriage',
          title: 'HexaTriage — Inbox de Incidentes Sentry (self-hosted)',
          role: 'Criador',
          period: 'Em desenvolvimento & validação',
          summary:
            'Inbox self-hosted que recebe alertas do Sentry, verifica a assinatura HMAC sobre o corpo bruto da requisição, minimiza e deduplica os incidentes e os exibe em uma interface protegida por token. Armazena em JSONL local ou em D1 no Cloudflare Workers.',
          architectureNote:
            'Diagnóstico automático de causa raiz, geração de patches e abertura de Pull Requests ainda estão em desenvolvimento; a fase atual valida o fluxo de ingestão e triagem.',
          tags: [
            'TypeScript',
            'Node.js',
            'Cloudflare Workers',
            'D1',
            'Sentry Webhooks',
            'HMAC',
          ],
          linkLabel: 'Ver repositório no GitHub',
          href: 'https://github.com/vinimartins/hexatriage',
        },
        {
          id: 'github',
          title: 'Outros Projetos no GitHub',
          role: 'Criador',
          period: 'Repositórios de Engenharia',
          summary:
            'Hexa-Flow, um sistema de arquitetura como código para checar fronteiras hexagonais e duplicação de regras, e o AI-Bridge-Control, uma ponte de controle para agentes de IA. Ambos são repositórios privados.',
          architectureNote:
            'Ferramentas de governança arquitetural e de integração com agentes, usadas para manter o código alinhado aos contratos do sistema.',
          tags: ['TypeScript', 'Arquitetura como Código', 'Hexagonal', 'AI Tooling'],
          linkLabel: 'Explorar github.com/vinimartins',
          href: 'https://github.com/vinimartins',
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
          period: 'Nov 2026 – Nov 2027',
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
      architecture: 'Arquitetura',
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
        'Desenvolvedor Full Stack e Fundador da AEEPET. Projeto sistemas em TypeScript, React e PostgreSQL potencializados por pipelines de agentes autônomos (Claude & OpenAI), arquitetura hexagonal e aprovação humana.',
      primaryCta: 'Explorar Arquitetura SMITH',
      resumeButton: 'Baixar Currículo',
      resumeEnglish: 'English PDF',
      resumePortuguese: 'Português PDF',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      visualCaptionTitle: 'Sistemas Hexagonais & Malha de Agentes',
      visualCaptionSubtitle: 'Ports & Adapters · Roteamento Multi-LLM · Human-in-the-Loop',
      stats: [
        { value: '7+ Anos', label: 'em Engenharia de Software & Sistemas' },
        { value: 'Multi-LLM', label: 'Roteamento (Anthropic Claude + OpenAI Codex)' },
        { value: '100% Tipado', label: 'Arquitetura Monorepo Hexagonal' },
      ],
    },
    orchestrator: {
      sectionTitle: 'Fluxo AI-First & Orquestrador SMITH',
      sectionSubtitle:
        'Arquitetura interativa do SMITH / AEEComando — o motor de orquestração multi-agente baseado em filas que coordena agentes especializados em produção na AEEPET.',
      scenarioLabel: 'Cenário de Tarefa',
      simulateButton: 'Simular Execução',
      runningButton: 'Executando Pipeline...',
      resetButton: 'Reiniciar',
      terminalTitle: 'Log de Execução SMITH',
      stageLabel: 'Etapa',
      riskLabel: 'Perfil de Risco',
      providerLabel: 'LLM Primário',
      fallbackLabel: 'Fallback',
      gateWaitingTitle: 'Aprovação Humana Necessária',
      gateWaitingDesc:
        'Detectada alteração crítica de segurança, autenticação ou migração PostgreSQL RLS. Execução pausada até aprovação do engenheiro.',
      approveGateButton: 'Aprovar & Liberar Gate',
      gateApprovedLabel: 'Gate Aprovado pelo Engenheiro',
      stages: [
        {
          id: 'routing',
          stepNumber: '01',
          title: 'Roteamento & Análise de Risco',
          shortLabel: 'Roteamento & Risco',
          summary:
            'Classifica tipo, complexidade e risco da tarefa; roteia dinamicamente entre Claude (Anthropic) e Codex (OpenAI) com fallback automático de provedor.',
          detail:
            'Analisa tickets de engenharia por escopo de domínio, atribui nível de risco e despacha para o worker LLM ideal com failover de latência e cota.',
          accent: 'cyan',
          metricsLabel: 'Failover Dinâmico de Provedor',
        },
        {
          id: 'hexagonal',
          stepNumber: '02',
          title: 'Execução de Domínio Hexagonal',
          shortLabel: 'Execução Hexagonal',
          summary:
            'Aplica Ports & Adapters em um monorepo TypeScript com injeção de dependência no gateway.',
          detail:
            'Isola entidades de domínio puras e casos de uso de adaptadores Hono na edge, bindings do Cloudflare Workers e repositórios Supabase.',
          accent: 'violet',
          metricsLabel: 'Isolamento Ports & Adapters',
        },
        {
          id: 'quality',
          stepNumber: '03',
          title: 'Quality Gates Automatizados',
          shortLabel: 'Quality Gates',
          summary:
            'Executa suítes Vitest, verificação estrita de tipos TypeScript e smoke tests.',
          detail:
            'Valida contratos de schema, asserções unitárias e smoke checks das rotas no worker antes de qualquer branch chegar a staging.',
          accent: 'cyan',
          metricsLabel: 'Vitest + TSC Estrito',
        },
        {
          id: 'hitl',
          stepNumber: '04',
          title: 'Checkpoint Human-in-the-Loop',
          shortLabel: 'Aprovação Humana',
          summary:
            'Checkpoint obrigatório de aprovação humana para segurança crítica, autenticação e migrações PostgreSQL/RLS.',
          detail:
            'Exibe exatamente o diff das políticas SQL e o raio de impacto para que limites críticos em produção nunca sejam alterados sem revisão.',
          accent: 'violet',
          metricsLabel: 'Zero Migrações Sem Revisão',
        },
      ],
      scenarios: [
        {
          id: 'rls-migration',
          label: 'Migração de Política RLS PostgreSQL',
          taskTitle: 'Adicionar política RLS de isolamento por tenant em bookings & training_sessions',
          riskLevel: 'HIGH',
          primaryProvider: 'Claude Sonnet (Anthropic)',
          fallbackProvider: 'OpenAI Codex',
          requiresHumanGate: true,
          logsByStage: {
            routing: [
              {
                timestamp: '00:00.12',
                level: 'INFO',
                actor: 'smith-router',
                message: 'Job #482 na fila: "Política RLS de isolamento por tenant em bookings"',
              },
              {
                timestamp: '00:00.28',
                level: 'ROUTE',
                actor: 'risk-analyzer',
                message: 'Raio de impacto: auth + schema PostgreSQL -> Risco classificado como HIGH.',
              },
              {
                timestamp: '00:00.41',
                level: 'ROUTE',
                actor: 'llm-gateway',
                message: 'Primário: Anthropic Claude · Fallback armado: OpenAI Codex.',
              },
            ],
            hexagonal: [
              {
                timestamp: '00:01.05',
                level: 'INFO',
                actor: 'arch-agent',
                message: 'Porta BookingRepository injetada em packages/domain/src/bookings.',
              },
              {
                timestamp: '00:01.64',
                level: 'INFO',
                actor: 'db-adapter',
                message: 'Migração Supabase gerada: 20261201_rls_bookings_owner_scope.sql.',
              },
              {
                timestamp: '00:02.10',
                level: 'PASS',
                actor: 'boundary-lint',
                message: 'Validação hexagonal aprovada: 0 imports de infraestrutura no domínio.',
              },
            ],
            quality: [
              {
                timestamp: '00:02.75',
                level: 'INFO',
                actor: 'qa-runner',
                message: 'Executando tsc --noEmit nos 4 workspaces do monorepo...',
              },
              {
                timestamp: '00:03.40',
                level: 'PASS',
                actor: 'vitest',
                message: '42/42 testes unitários e de contrato RLS aprovados (312ms).',
              },
              {
                timestamp: '00:03.92',
                level: 'PASS',
                actor: 'smoke-worker',
                message: 'Rotas smoke no Cloudflare Worker Hono verificadas (200 OK / 403 RLS).',
              },
            ],
            hitl: [
              {
                timestamp: '00:04.15',
                level: 'GATE',
                actor: 'hitl-guard',
                message: 'Pausado no Gate Humano: migração SQL RLS aguarda aprovação.',
              },
              {
                timestamp: '00:04.18',
                level: 'GATE',
                actor: 'diff-summary',
                message: 'Política: auth.uid() = owner_id aplicada em SELECT, INSERT, UPDATE.',
              },
            ],
          },
          approvalLog: {
            timestamp: '00:05.00',
            level: 'DONE',
            actor: 'vinicius.martins',
            message: 'Migração #482 aprovada. Aplicada com segurança no PostgreSQL de produção.',
          },
        },
        {
          id: 'booking-flow',
          label: 'Fluxo de Agendamento & Hospedagem React',
          taskTitle: 'Implementar validação de datas multi-pet e sincronização de cache React Query',
          riskLevel: 'MEDIUM',
          primaryProvider: 'OpenAI Codex',
          fallbackProvider: 'Claude Sonnet (Anthropic)',
          requiresHumanGate: false,
          logsByStage: {
            routing: [
              {
                timestamp: '00:00.10',
                level: 'INFO',
                actor: 'smith-router',
                message: 'Job #489 na fila: "Validação de datas multi-pet e sync de cache"',
              },
              {
                timestamp: '00:00.24',
                level: 'ROUTE',
                actor: 'risk-analyzer',
                message: 'Escopo: UI frontend + contratos Zod -> Risco classificado como MEDIUM.',
              },
              {
                timestamp: '00:00.39',
                level: 'ROUTE',
                actor: 'llm-gateway',
                message: 'Primário: OpenAI Codex · Fallback armado: Anthropic Claude.',
              },
            ],
            hexagonal: [
              {
                timestamp: '00:01.02',
                level: 'INFO',
                actor: 'domain-agent',
                message: 'Regra pura calculateBoardingSlots() adicionada em packages/domain/scheduling.',
              },
              {
                timestamp: '00:01.58',
                level: 'INFO',
                actor: 'ui-agent',
                message: 'Mutação otimista React Query conectada em apps/web/src/features/booking.',
              },
              {
                timestamp: '00:02.04',
                level: 'PASS',
                actor: 'di-gateway',
                message: 'Adaptador do gateway tipado contra contrato compartilhado Hono RPC.',
              },
            ],
            quality: [
              {
                timestamp: '00:02.68',
                level: 'INFO',
                actor: 'qa-runner',
                message: 'Executando pnpm --filter @aeepet/web typecheck && test...',
              },
              {
                timestamp: '00:03.22',
                level: 'PASS',
                actor: 'vitest',
                message: '29/29 testes de agendamento e sobreposição aprovados (184ms).',
              },
              {
                timestamp: '00:03.70',
                level: 'PASS',
                actor: 'smoke-ui',
                message: 'Validação do formulário e rollback otimista verificados.',
              },
            ],
            hitl: [
              {
                timestamp: '00:04.05',
                level: 'PASS',
                actor: 'hitl-guard',
                message: 'Sem alterações de auth ou schema. Snapshot de auditoria arquivado.',
              },
              {
                timestamp: '00:04.22',
                level: 'DONE',
                actor: 'smith-release',
                message: 'PR #118 auto-verificado e pronto para merge na main.',
              },
            ],
          },
          approvalLog: {
            timestamp: '00:04.40',
            level: 'DONE',
            actor: 'vinicius.martins',
            message: 'Sign-off de release confirmado para PR #118.',
          },
        },
        {
          id: 'edge-webhook',
          label: 'Guarda HMAC em Cloudflare Worker',
          taskTitle: 'Endpoint edge Hono com verificação HMAC e fallback entre provedores',
          riskLevel: 'HIGH',
          primaryProvider: 'Claude Sonnet (Anthropic)',
          fallbackProvider: 'OpenAI Codex',
          requiresHumanGate: true,
          logsByStage: {
            routing: [
              {
                timestamp: '00:00.14',
                level: 'INFO',
                actor: 'smith-router',
                message: 'Job #494 na fila: "Verificação HMAC edge Hono com teste de fallback"',
              },
              {
                timestamp: '00:00.31',
                level: 'ROUTE',
                actor: 'risk-analyzer',
                message: 'Escopo: segurança edge + webhooks -> Risco classificado como HIGH.',
              },
              {
                timestamp: '00:00.52',
                level: 'ROUTE',
                actor: 'llm-gateway',
                message: 'Rate limit no primário (429) -> Troca automática para fallback Codex.',
              },
            ],
            hexagonal: [
              {
                timestamp: '00:01.18',
                level: 'INFO',
                actor: 'edge-agent',
                message: 'Porta SignatureVerifierPort definida em packages/core/ports/security.ts.',
              },
              {
                timestamp: '00:01.72',
                level: 'INFO',
                actor: 'worker-adapter',
                message: 'Adaptador WebCrypto timing-safe implementado para Cloudflare Workers.',
              },
              {
                timestamp: '00:02.15',
                level: 'PASS',
                actor: 'boundary-lint',
                message: 'Container DI validado: zero imports Node-only no bundle do Worker.',
              },
            ],
            quality: [
              {
                timestamp: '00:02.79',
                level: 'INFO',
                actor: 'qa-runner',
                message: 'Executando validação de bundle Worker e suíte criptográfica Vitest...',
              },
              {
                timestamp: '00:03.35',
                level: 'PASS',
                actor: 'vitest',
                message: '18/18 testes de replay HMAC e assinatura inválida aprovados (96ms).',
              },
              {
                timestamp: '00:03.85',
                level: 'PASS',
                actor: 'smoke-worker',
                message: 'Latência mediana de verificação no middleware edge: 1.8ms.',
              },
            ],
            hitl: [
              {
                timestamp: '00:04.10',
                level: 'GATE',
                actor: 'hitl-guard',
                message: 'Pausado no Gate Humano: alteração em middleware de segurança edge.',
              },
              {
                timestamp: '00:04.14',
                level: 'GATE',
                actor: 'diff-summary',
                message: 'Revisão necessária para rotação de segredo e janela anti-replay (300s).',
              },
            ],
          },
          approvalLog: {
            timestamp: '00:05.05',
            level: 'DONE',
            actor: 'vinicius.martins',
            message: 'Guarda HMAC aprovada. Deploy realizado em produção no Cloudflare Workers.',
          },
        },
      ],
    },
    projects: {
      sectionTitle: 'Projetos & Estudos de Caso',
      sectionSubtitle:
        'Sistemas em produção projetados com limites arquiteturais claros, contratos TypeScript estritos e fluxos autônomos de agentes.',
      items: [
        {
          id: 'smith',
          title: 'SMITH / AEEComando — Orquestrador de Agentes de IA',
          role: 'Criador & Arquiteto',
          period: '2024 – Atual',
          summary:
            'Motor de orquestração multi-agente baseado em filas que coordena agentes especializados para arquitetura, frontend, code review e testes com logs por etapa e fallback de provedor.',
          architectureNote:
            'Roteia tarefas dinamicamente entre Anthropic Claude e OpenAI Codex com quality gates determinísticos e aprovação humana obrigatória para migrações de alto risco.',
          tags: [
            'Claude API',
            'OpenAI Codex',
            'OpenCode',
            'TypeScript',
            'Filas de Tarefas',
            'Human-in-the-Loop',
          ],
          linkLabel: 'Explorar Orquestrador Acima',
          href: '#architecture',
        },
        {
          id: 'aeepet',
          title: 'Plataforma AEEPET',
          role: 'Fundador & Engenheiro Full-Stack',
          period: 'Set 2023 – Atual',
          summary:
            'Plataforma ponta a ponta de hospedagem pet, agendamento e adestramento comportamental. Construída com arquitetura hexagonal, APIs REST na edge em Cloudflare Workers e Row-Level Security (RLS) estrita no Supabase/PostgreSQL.',
          architectureNote:
            'Monorepo estruturado em Ports & Adapters com endpoints Hono na edge, cache com React Query e validação contínua com Vitest.',
          tags: [
            'React',
            'TypeScript',
            'Hono',
            'Cloudflare Workers',
            'Supabase',
            'PostgreSQL RLS',
            'Vitest',
          ],
          linkLabel: 'Acessar aeepet.com.br',
          href: 'https://aeepet.com.br',
        },
        {
          id: 'hexatriage',
          title: 'HexaTriage — Inbox de Incidentes Sentry (self-hosted)',
          role: 'Criador',
          period: 'Em desenvolvimento & validação',
          summary:
            'Inbox self-hosted que recebe alertas do Sentry, verifica a assinatura HMAC sobre o corpo bruto da requisição, minimiza e deduplica os incidentes e os exibe em uma interface protegida por token. Armazena em JSONL local ou em D1 no Cloudflare Workers.',
          architectureNote:
            'Diagnóstico automático de causa raiz, geração de patches e abertura de Pull Requests ainda estão em desenvolvimento; a fase atual valida o fluxo de ingestão e triagem.',
          tags: [
            'TypeScript',
            'Node.js',
            'Cloudflare Workers',
            'D1',
            'Sentry Webhooks',
            'HMAC',
          ],
          linkLabel: 'Ver repositório no GitHub',
          href: 'https://github.com/vinimartins/hexatriage',
        },
        {
          id: 'github',
          title: 'Outros Projetos no GitHub',
          role: 'Criador',
          period: 'Repositórios de Engenharia',
          summary:
            'Hexa-Flow, um sistema de arquitetura como código para checar fronteiras hexagonais e duplicação de regras, e o AI-Bridge-Control, uma ponte de controle para agentes de IA. Ambos são repositórios privados.',
          architectureNote:
            'Ferramentas de governança arquitetural e de integração com agentes, usadas para manter o código alinhado aos contratos do sistema.',
          tags: ['TypeScript', 'Arquitetura como Código', 'Hexagonal', 'AI Tooling'],
          linkLabel: 'Explorar github.com/vinimartins',
          href: 'https://github.com/vinimartins',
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
            'Automatizou validação em CI com suítes Vitest, type-checking estrito e checkpoints human-in-the-loop para migrações de banco.',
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
            'Roteamento & Fallback de Modelos',
            'Fluxos Human-in-the-Loop',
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
            'Arquitetura Hexagonal (Ports & Adapters)',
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
          period: 'nov. de 2026 – nov. de 2027',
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
      contactTitle: 'Iniciar uma Conversa',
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
