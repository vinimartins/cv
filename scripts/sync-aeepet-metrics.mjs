// Sincroniza métricas do sistema-aeepet (versão, workers e migrações) para o portfólio.
//
// Fontes, em ordem de preferência:
//   1. Remota (CI): AEEPET_REPO_SLUG (ex.: owner/repo) + AEEPET_READ_TOKEN com leitura
//      no repositório. Usa a API do GitHub, sem clone.
//   2. Local (somente se AEEPET_REPO_PATH for definido explicitamente).
//   3. Nenhuma: mantém o snapshot commitado em src/data/aeepetMetrics.generated.json.
//
// Se AEEPET_REPO_SLUG estiver definido sem token, ou se a leitura remota falhar,
// o script sai com erro para a falha ficar visível no CI.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outFile = join(root, 'src/data/aeepetMetrics.generated.json');

const MIGRATION_RE = /^supabase\/migrations\/[^/]+\.sql$/;
const WORKER_TOML_RE = /^workers\/[^/]+\/wrangler\.toml$/;

async function githubApi(path, token) {
  const response = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
    },
  });
  if (!response.ok) {
    throw new Error(`GitHub API ${path} respondeu ${response.status}`);
  }
  return response.json();
}

async function metricsFromRemote(slug, token) {
  const repo = await githubApi(`/repos/${slug}`, token);
  const branch = repo.default_branch;

  const tree = await githubApi(
    `/repos/${slug}/git/trees/${encodeURIComponent(branch)}?recursive=1`,
    token,
  );
  if (tree.truncated) {
    throw new Error('Árvore do repositório truncada pela API; contagem não confiável.');
  }
  const paths = tree.tree.filter((node) => node.type === 'blob').map((node) => node.path);

  const pkg = await githubApi(
    `/repos/${slug}/contents/package.json?ref=${encodeURIComponent(branch)}`,
    token,
  );
  const version = JSON.parse(Buffer.from(pkg.content, 'base64').toString('utf8')).version;

  return {
    version,
    migrations: paths.filter((p) => MIGRATION_RE.test(p)).length,
    workers: paths.filter((p) => WORKER_TOML_RE.test(p)).length,
  };
}

function metricsFromLocal(repo) {
  const version = JSON.parse(readFileSync(join(repo, 'package.json'), 'utf8')).version;
  const migrations = readdirSync(join(repo, 'supabase/migrations')).filter((f) =>
    f.endsWith('.sql'),
  ).length;
  const workers = readdirSync(join(repo, 'workers'), { withFileTypes: true }).filter(
    (entry) => entry.isDirectory() && existsSync(join(repo, 'workers', entry.name, 'wrangler.toml')),
  ).length;
  return { version, migrations, workers };
}

async function resolveMetrics() {
  const slug = process.env.AEEPET_REPO_SLUG;
  if (slug) {
    const token = process.env.AEEPET_READ_TOKEN;
    if (!token) {
      throw new Error('AEEPET_REPO_SLUG definido sem AEEPET_READ_TOKEN.');
    }
    return { source: `remoto ${slug}`, metrics: await metricsFromRemote(slug, token) };
  }

  // Local só quando pedido explicitamente: um clone desatualizado regrediria os números.
  const localRepo = process.env.AEEPET_REPO_PATH;
  if (localRepo) {
    const repo = resolve(localRepo);
    if (existsSync(join(repo, 'supabase/migrations')) && existsSync(join(repo, 'workers'))) {
      return { source: `local ${repo}`, metrics: metricsFromLocal(repo) };
    }
  }

  console.warn('[aeepet-metrics] Nenhuma fonte disponível; mantendo snapshot atual.');
  return null;
}

const resolved = await resolveMetrics();
if (!resolved) {
  process.exit(0);
}

const { source, metrics: next } = resolved;
if (!/^\d+\.\d+\.\d+$/.test(next.version) || next.migrations < 1 || next.workers < 1) {
  throw new Error(`Métricas inválidas vindas de ${source}: ${JSON.stringify(next)}`);
}

const current = existsSync(outFile) ? JSON.parse(readFileSync(outFile, 'utf8')) : null;
const unchanged =
  current &&
  current.version === next.version &&
  current.migrations === next.migrations &&
  current.workers === next.workers;

if (unchanged) {
  console.log(`[aeepet-metrics] Sem mudanças (${source}: versão=${next.version}, migrations=${next.migrations}, workers=${next.workers}).`);
  process.exit(0);
}

writeFileSync(
  outFile,
  `${JSON.stringify({ ...next, syncedAt: new Date().toISOString().slice(0, 10) }, null, 2)}\n`,
);
console.log(`[aeepet-metrics] ${source}: versão=${next.version}, migrations=${next.migrations}, workers=${next.workers} -> ${outFile}`);
