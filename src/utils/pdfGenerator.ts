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
      { text: 'Desenvolvedor de Software - Frontend e Solucoes de IA', size: 10.5, bold: true, spacingAfter: 4 },
      { text: 'Sao Paulo, SP | vinimanara@hotmail.com | (11) 97191-9069', size: 9, spacingAfter: 2 },
      { text: 'vinimartins.github.io/cv | linkedin.com/in/vinimanara | aeepet.com.br', size: 9, spacingAfter: 10 },
      { text: 'RESUMO PROFISSIONAL', size: 11, bold: true, spacingAfter: 4 },
      { text: 'Desenvolvedor especializado em frontend e IA, aplicacoes web responsivas e integracoes', size: 9.2, spacingAfter: 2 },
      { text: 'escalaveis em JavaScript (React, React Native e Node.js). Fundador da AeePet, hotel para', size: 9.2, spacingAfter: 2 },
      { text: 'caes com plataforma de adestramento online e presencial, otimizando a operacao com dados.', size: 9.2, spacingAfter: 10 },
      { text: 'COMPETENCIAS TECNICAS', size: 11, bold: true, spacingAfter: 4 },
      { text: 'Frontend: React, React Native, TypeScript, JavaScript (ES6+), HTML5, CSS3, responsivo', size: 9, spacingAfter: 2 },
      { text: 'Backend e IA: Node.js, Hono, APIs RESTful, Supabase/PostgreSQL, Cloudflare Workers,', size: 9, spacingAfter: 2 },
      { text: 'IA conversacional, chatbots, orquestracao multi-agente, arquitetura de sistemas', size: 9, spacingAfter: 2 },
      { text: 'Ferramentas: Git, GitHub, metodologias ageis, CI/CD', size: 9, spacingAfter: 10 },
      { text: 'EXPERIENCIA PROFISSIONAL', size: 11, bold: true, spacingAfter: 4 },
      { text: 'Fundador e Desenvolvedor de Software | AeePet (set/2023 - atual)', size: 9.5, bold: true, spacingAfter: 2 },
      { text: '- Hotel para caes integrado a plataforma de adestramento online e presencial.', size: 9, spacingAfter: 2 },
      { text: '- Plataforma completa com React, TypeScript, Hono, Supabase e Cloudflare.', size: 9, spacingAfter: 2 },
      { text: '- Solucoes de IA multi-agente aplicadas a operacao e ao atendimento.', size: 9, spacingAfter: 6 },
      { text: 'Programador | Olos (jun/2019 - set/2023)', size: 9.5, bold: true, spacingAfter: 2 },
      { text: '- Aplicacoes web responsivas e integracoes com React, React Native e Node.js.', size: 9, spacingAfter: 6 },
      { text: 'Analista de Sistemas | DPD Jadlog (jun/2018 - mar/2019)', size: 9.5, bold: true, spacingAfter: 2 },
      { text: '- Analise e desenvolvimento de sistemas, integracoes e aplicacoes web.', size: 9, spacingAfter: 6 },
      { text: 'Interadapt-Econocom (abr/2017 - mar/2018)', size: 9.5, bold: true, spacingAfter: 10 },
      { text: 'PROJETOS', size: 11, bold: true, spacingAfter: 4 },
      { text: '- AEEPET - Adestramento inteligente e hotel para caes: aeepet.com.br', size: 9, spacingAfter: 2 },
      { text: '- HexaTriage - Triagem com IA.', size: 9, spacingAfter: 2 },
      { text: '- Near-Earth Asteroids Tracker - React + API da NASA: github.com/vinimartins/NasaProject', size: 9, spacingAfter: 2 },
      { text: '- Organization Repo Manager - React + API do GitHub: github.com/vinimartins/PersonalRepo', size: 9, spacingAfter: 10 },
      { text: 'FORMACAO ACADEMICA', size: 11, bold: true, spacingAfter: 4 },
      { text: 'MBA em Desenvolvimento Mobile: Apps, IoT, Chatbots e Assistentes Virtuais - FIAP', size: 9, spacingAfter: 2 },
      { text: 'Tecnologo em Analise e Desenvolvimento de Sistemas - UNINOVE', size: 9, spacingAfter: 2 },
      { text: 'Idiomas: Portugues (nativo) | Ingles (avancado)', size: 9, spacingAfter: 2 },
    ];
  }

  return [
      { text: 'VINICIUS MANARA MARTINS', size: 16, bold: true, spacingAfter: 4 },
      { text: 'Software Developer - Frontend & AI Solutions', size: 10.5, bold: true, spacingAfter: 4 },
      { text: 'Sao Paulo, Brazil (remote) | vinimanara@hotmail.com | +55 11 97191-9069', size: 9, spacingAfter: 2 },
      { text: 'vinimartins.github.io/cv | linkedin.com/in/vinimanara | github.com/vinimartins | aeepet.com.br', size: 8.5, spacingAfter: 10 },
      { text: 'SUMMARY', size: 11, bold: true, spacingAfter: 4 },
      { text: 'Software developer specializing in frontend and AI, responsive web applications and', size: 9.2, spacingAfter: 2 },
      { text: 'scalable integrations in JavaScript (React, React Native, Node.js). Founder of AeePet,', size: 9.2, spacingAfter: 2 },
      { text: 'a dog hotel with online and in-person training platform, built end to end with AI workflows.', size: 9.2, spacingAfter: 10 },
      { text: 'CORE SKILLS', size: 11, bold: true, spacingAfter: 4 },
      { text: 'Frontend: React, React Native, TypeScript, JavaScript (ES6+), HTML5, CSS3, responsive', size: 9, spacingAfter: 2 },
      { text: 'Backend & AI: Node.js, Hono, RESTful APIs, Supabase/PostgreSQL, Cloudflare Workers,', size: 9, spacingAfter: 2 },
      { text: 'conversational AI, chatbots, multi-agent systems, RAG, MCP', size: 9, spacingAfter: 2 },
      { text: 'Tools & Practices: Git, GitHub, CI/CD, Agile, system architecture, automated testing', size: 9, spacingAfter: 10 },
      { text: 'EXPERIENCE', size: 11, bold: true, spacingAfter: 4 },
      { text: 'Founder & Software Developer | AeePet (Sep 2023 - Present)', size: 9.5, bold: true, spacingAfter: 2 },
      { text: '- Founded and run a dog hotel plus online and in-person dog training platform.', size: 9, spacingAfter: 2 },
      { text: '- Built platform end to end: React 19, TypeScript, Hono on Cloudflare, Supabase/PostgreSQL.', size: 9, spacingAfter: 2 },
      { text: '- Multi-agent AI workflows (SMITH), RAG and MCP coordination; quality gates and tests.', size: 9, spacingAfter: 6 },
      { text: 'Programmer | Olos Tecnologia (Jun 2019 - Sep 2023)', size: 9.5, bold: true, spacingAfter: 2 },
      { text: '- Software development role held for over four years before founding AeePet.', size: 9, spacingAfter: 6 },
      { text: 'Systems Analyst | DPD Jadlog (Jun 2018 - Mar 2019)', size: 9.5, bold: true, spacingAfter: 2 },
      { text: '- Systems analysis role in the logistics sector.', size: 9, spacingAfter: 6 },
      { text: 'Interadapt-Econocom (Apr 2017 - Mar 2018)', size: 9.5, bold: true, spacingAfter: 2 },
      { text: '- Technology role at an IT services company.', size: 9, spacingAfter: 10 },
      { text: 'PROJECTS', size: 11, bold: true, spacingAfter: 4 },
      { text: '- AEEPET - Dog hotel and training platform in production: aeepet.com.br', size: 9, spacingAfter: 2 },
      { text: '- HexaTriage - Open-source AI-assisted triage for GitHub issues, hexagonal architecture.', size: 9, spacingAfter: 2 },
      { text: '- Near-Earth Asteroids Tracker - React + NASA API: github.com/vinimartins/NasaProject', size: 9, spacingAfter: 2 },
      { text: '- Organization Repo Manager - React + GitHub API: github.com/vinimartins/PersonalRepo', size: 9, spacingAfter: 10 },
      { text: 'EDUCATION', size: 11, bold: true, spacingAfter: 4 },
      { text: 'Postgraduate MBA in Mobile Development: Apps, IoT, Chatbots & Virtual Assistants - FIAP', size: 9, spacingAfter: 2 },
      { text: 'Technologist Degree in Analysis and Systems Development - UNINOVE', size: 9, spacingAfter: 2 },
      { text: 'Languages: Portuguese (native) | English (advanced)', size: 9, spacingAfter: 2 },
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
