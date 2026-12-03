// Sincroniza métricas do sistema-aeepet (migrações e workers) para o portfólio.
//
// Fonte: AEEPET_REPO_PATH (padrão: ../sistema-aeepet ao lado deste repositório).
// Se o repositório não estiver disponível (ex.: build em CI), mantém o último
// snapshot commitado em src/data/aeepetMetrics.generated.json.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outFile = join(root, 'src/data/aeepetMetrics.generated.json');
const repo = resolve(process.env.AEEPET_REPO_PATH ?? join(root, '..', 'sistema-aeepet'));

if (!existsSync(join(repo, 'supabase/migrations')) || !existsSync(join(repo, 'workers'))) {
  console.warn(`[aeepet-metrics] Repositório não encontrado em ${repo}; mantendo snapshot atual.`);
  process.exit(0);
}

const migrations = readdirSync(join(repo, 'supabase/migrations')).filter((f) =>
  f.endsWith('.sql'),
).length;

const workers = readdirSync(join(repo, 'workers'), { withFileTypes: true }).filter(
  (entry) => entry.isDirectory() && existsSync(join(repo, 'workers', entry.name, 'wrangler.toml')),
).length;

const version = JSON.parse(readFileSync(join(repo, 'package.json'), 'utf8')).version;

const next = { version, migrations, workers };

const current = existsSync(outFile) ? JSON.parse(readFileSync(outFile, 'utf8')) : null;
const unchanged =
  current &&
  current.version === next.version &&
  current.migrations === next.migrations &&
  current.workers === next.workers;

if (unchanged) {
  console.log(`[aeepet-metrics] Sem mudanças (versão=${version}, migrations=${migrations}, workers=${workers}).`);
  process.exit(0);
}

writeFileSync(
  outFile,
  `${JSON.stringify({ ...next, syncedAt: new Date().toISOString().slice(0, 10) }, null, 2)}\n`,
);
console.log(`[aeepet-metrics] versão=${version}, migrations=${migrations}, workers=${workers} -> ${outFile}`);
