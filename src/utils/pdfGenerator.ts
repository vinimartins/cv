import { Language } from '../types/portfolio';

function toAsciiSafe(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\x20-\x7E]/g, '-');
}

function escapePdfString(text: string): string {
  return toAsciiSafe(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

interface PdfLine {
  text: string;
  size: number;
  bold?: boolean;
  spacingAfter?: number;
}

export function getResumeLines(lang: Language): PdfLine[] {
  if (lang === 'pt') {
    return [
      { text: 'VINICIUS MANARA MARTINS', size: 16, bold: true, spacingAfter: 4 },
      {
        text: 'Desenvolvedor Full-Stack | Engenharia AI-First & Orquestracao Multi-Agente',
        size: 10.5,
        bold: true,
        spacingAfter: 4,
      },
      {
        text: 'vinimanara@hotmail.com | +55 (11) 97191-9069 | Sao Paulo, Brasil (Remoto)',
        size: 9,
        spacingAfter: 2,
      },
      {
        text: 'github.com/vinimartins | linkedin.com/in/vinimanara | aeepet.com.br',
        size: 9,
        spacingAfter: 10,
      },
      { text: 'RESUMO EXECUTIVO', size: 11, bold: true, spacingAfter: 4 },
      {
        text: 'Desenvolvedor Full-Stack com 7+ anos de experiencia em engenharia de software e sistemas.',
        size: 9.2,
        spacingAfter: 2,
      },
      {
        text: 'Fundador da AEEPET e criador do orquestrador SMITH/AEEComando, combinando TypeScript,',
        size: 9.2,
        spacingAfter: 2,
      },
      {
        text: 'React, PostgreSQL, arquitetura hexagonal e pipelines multi-LLM (Claude e OpenAI Codex).',
        size: 9.2,
        spacingAfter: 10,
      },
      { text: 'EXPERIENCIA PROFISSIONAL', size: 11, bold: true, spacingAfter: 4 },
      {
        text: 'Fundador & Desenvolvedor Full-Stack | AEEPET (Set 2023 - Atual)',
        size: 9.5,
        bold: true,
        spacingAfter: 2,
      },
      {
        text: '- Criou o orquestrador multi-agente SMITH/AEEComando com roteamento Claude/Codex e fallback.',
        size: 9,
        spacingAfter: 2,
      },
      {
        text: '- Projetou monorepo Hexagonal em TypeScript com React, Hono, Cloudflare Workers e Supabase RLS.',
        size: 9,
        spacingAfter: 6,
      },
      {
        text: 'Desenvolvedor Frontend / Full-Stack | Olos Tecnologia (Jun 2019 - Set 2023)',
        size: 9.5,
        bold: true,
        spacingAfter: 2,
      },
      {
        text: '- Desenvolveu interfaces web em React, JavaScript e TypeScript integradas a APIs REST corporativas.',
        size: 9,
        spacingAfter: 6,
      },
      {
        text: 'Analista de Sistemas | DPD Jadlog (Jun 2018 - Mar 2019)',
        size: 9.5,
        bold: true,
        spacingAfter: 2,
      },
      {
        text: '- Liderou integracoes e-commerce via API REST Jadlog, mapeamento de fluxos e FAQ tecnico.',
        size: 9,
        spacingAfter: 6,
      },
      {
        text: 'Analista de Suporte Tecnico Pleno | Interadapt-Econocom (Abr 2017 - Mar 2018)',
        size: 9.5,
        bold: true,
        spacingAfter: 2,
      },
      {
        text: '- Suporte a CRM, Portal SAP e VPN (Banco do Brasil e Mapfre); #2 de 35 analistas em produtividade.',
        size: 9,
        spacingAfter: 10,
      },
      { text: 'COMPETENCIAS TECNICAS', size: 11, bold: true, spacingAfter: 4 },
      {
        text: 'IA & Agentes: Claude (Anthropic), OpenAI/Codex, OpenCode, Roteamento Multi-LLM, Human-in-the-Loop',
        size: 9,
        spacingAfter: 2,
      },
      {
        text: 'Frontend: React, React Query, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS',
        size: 9,
        spacingAfter: 2,
      },
      {
        text: 'Backend & Dados: Node.js, Hono, Cloudflare Workers, PostgreSQL, Supabase (RLS), Vitest, Docker',
        size: 9,
        spacingAfter: 10,
      },
      { text: 'FORMACAO & IDIOMAS', size: 11, bold: true, spacingAfter: 4 },
      {
        text: 'Inteligencia Artificial e Aprendizagem de Maquina - UNINOVE (nov. 2026 - nov. 2027)',
        size: 9,
        spacingAfter: 2,
      },
      {
        text: 'MBA em Desenvolvimento Mobile: Apps, IoT, Chatbots & Assistentes Virtuais - FIAP',
        size: 9,
        spacingAfter: 2,
      },
      {
        text: 'Tecnologo em Analise e Desenvolvimento de Sistemas - UNINOVE',
        size: 9,
        spacingAfter: 2,
      },
      {
        text: 'Idiomas: Portugues (Nativo) | Ingles (Avancado)',
        size: 9,
        spacingAfter: 2,
      },
    ];
  }

  return [
    { text: 'VINICIUS MANARA MARTINS', size: 16, bold: true, spacingAfter: 4 },
    {
      text: 'Full-Stack Developer | AI-First Software Engineering & Multi-Agent Orchestration',
      size: 10.5,
      bold: true,
      spacingAfter: 4,
    },
    {
      text: 'vinimanara@hotmail.com | +55 (11) 97191-9069 | Sao Paulo, Brazil (Remote)',
      size: 9,
      spacingAfter: 2,
    },
    {
      text: 'github.com/vinimartins | linkedin.com/in/vinimanara | aeepet.com.br',
      size: 9,
      spacingAfter: 10,
    },
    { text: 'EXECUTIVE SUMMARY', size: 11, bold: true, spacingAfter: 4 },
    {
      text: 'Full-Stack Developer with 7+ years of experience in software and systems engineering.',
      size: 9.2,
      spacingAfter: 2,
    },
    {
      text: 'Founder of AEEPET and architect of the SMITH/AEEComando multi-agent orchestration engine,',
      size: 9.2,
      spacingAfter: 2,
    },
    {
      text: 'combining TypeScript, React, PostgreSQL RLS, hexagonal architecture, and Claude/OpenAI pipelines.',
      size: 9.2,
      spacingAfter: 10,
    },
    { text: 'PROFESSIONAL EXPERIENCE', size: 11, bold: true, spacingAfter: 4 },
    {
      text: 'Founder & Full-Stack Developer | AEEPET (Sep 2023 - Present)',
      size: 9.5,
      bold: true,
      spacingAfter: 2,
    },
    {
      text: '- Architected SMITH/AEEComando agent orchestration with Claude & Codex routing and fallback.',
      size: 9,
      spacingAfter: 2,
    },
    {
      text: '- Built 100% typed Hexagonal TypeScript monorepo with React, Hono, Cloudflare Workers & Supabase RLS.',
      size: 9,
      spacingAfter: 6,
    },
    {
      text: 'Frontend / Full-Stack Developer | Olos Tecnologia (Jun 2019 - Sep 2023)',
      size: 9.5,
      bold: true,
      spacingAfter: 2,
    },
    {
      text: '- Engineered web interfaces in React, JavaScript, and TypeScript integrated with enterprise REST APIs.',
      size: 9,
      spacingAfter: 6,
    },
    {
      text: 'Systems Analyst | DPD Jadlog (Jun 2018 - Mar 2019)',
      size: 9.5,
      bold: true,
      spacingAfter: 2,
    },
    {
      text: '- Led e-commerce integrations with Jadlog REST API, workflow mapping, and technical partner FAQs.',
      size: 9,
      spacingAfter: 6,
    },
    {
      text: 'Mid-Level Technical Support Analyst | Interadapt-Econocom (Apr 2017 - Mar 2018)',
      size: 9.5,
      bold: true,
      spacingAfter: 2,
    },
    {
      text: '- Supported CRM, SAP Portal, and VPN (Banco do Brasil & Mapfre); ranked #2 out of 35 analysts.',
      size: 9,
      spacingAfter: 10,
    },
    { text: 'TECHNICAL STACK', size: 11, bold: true, spacingAfter: 4 },
    {
      text: 'AI & Agents: Claude (Anthropic), OpenAI/Codex, OpenCode, Agent Orchestration, Human-in-the-Loop',
      size: 9,
      spacingAfter: 2,
    },
    {
      text: 'Frontend: React, React Query, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS',
      size: 9,
      spacingAfter: 2,
    },
    {
      text: 'Backend & Data: Node.js, Hono, Cloudflare Workers, PostgreSQL, Supabase (RLS), Vitest, Docker',
      size: 9,
      spacingAfter: 10,
    },
    { text: 'EDUCATION & LANGUAGES', size: 11, bold: true, spacingAfter: 4 },
    {
      text: 'Artificial Intelligence and Machine Learning - UNINOVE (Nov 2026 - Nov 2027)',
      size: 9,
      spacingAfter: 2,
    },
    {
      text: 'MBA in Mobile Development: Apps, IoT, Chatbots & Virtual Assistants - FIAP',
      size: 9,
      spacingAfter: 2,
    },
    {
      text: 'Technology Degree in Systems Analysis and Development - UNINOVE',
      size: 9,
      spacingAfter: 2,
    },
    {
      text: 'Languages: Portuguese (Native) | English (Advanced)',
      size: 9,
      spacingAfter: 2,
    },
  ];
}

export function buildResumePdfBytes(lang: Language): Uint8Array {
  const lines = getResumeLines(lang);
  const commands: string[] = ['BT'];
  let y = 760;

  for (const line of lines) {
    const fontName = line.bold ? '/F2' : '/F1';
    commands.push(`${fontName} ${line.size} Tf`);
    commands.push(`1 0 0 1 48 ${y} Tm`);
    commands.push(`(${escapePdfString(line.text)}) Tj`);
    y -= line.size + (line.spacingAfter ?? 4) + 3;
  }

  commands.push('ET');
  const streamContent = commands.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new TextEncoder().encode(pdf);
}

export function getResumeFilename(lang: Language): string {
  return lang === 'pt'
    ? 'Vinicius_Manara_Martins_Curriculo_PT.pdf'
    : 'Vinicius_Manara_Martins_Resume_EN.pdf';
}

export function triggerResumeDownload(lang: Language): void {
  const bytes = buildResumePdfBytes(lang);
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  const blob = new Blob([buffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = getResumeFilename(lang);
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
