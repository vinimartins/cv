// Verificação pós-deploy: confere se o site publicado responde e se todos os
// arquivos que ele referencia (inclusive os carregados sob demanda) existem.
// Uso: node scripts/smoke-test.mjs [url]

const DEFAULT_URL = 'https://vinimartins.github.io/cv/';

/** Extrai os caminhos de scripts e CSS referenciados pelo HTML. */
export function extractAssetPaths(html) {
  const paths = [];
  for (const m of html.matchAll(/<script[^>]+src="([^"]+)"/g)) paths.push(m[1]);
  for (const m of html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)) paths.push(m[1]);
  return paths.filter((p) => !p.startsWith('http'));
}

/** Extrai os nomes de chunks que o bundle carrega com import() dinâmico. */
export function extractChunkNames(js) {
  const names = new Set();
  for (const m of js.matchAll(/import\(`\.\/([^`]+\.js)`\)/g)) names.add(m[1]);
  return [...names];
}

/** Tenta buscar a URL algumas vezes, porque o CDN pode levar alguns minutos para atualizar. */
export async function fetchWithRetry(url, { attempts = 6, delayMs = 10000, fetchImpl = fetch, sleep = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  let last;
  for (let i = 1; i <= attempts; i++) {
    try {
      const res = await fetchImpl(url, { cache: 'no-store' });
      if (res.ok) return await res.text();
      last = `HTTP ${res.status}`;
    } catch (e) {
      last = e.message;
    }
    if (i < attempts) await sleep(delayMs);
  }
  throw new Error(`${url}: ${last}`);
}

/** Roda a verificação completa e devolve a lista de problemas (vazia = ok). */
export async function runSmokeTest(baseUrl, options = {}) {
  const problems = [];
  const base = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const html = await fetchWithRetry(base, options);
  if (!html.includes('id="root"')) problems.push('HTML sem #root');

  const assets = extractAssetPaths(html);
  const mainScript = assets.find((p) => p.endsWith('.js'));
  if (!mainScript) return [...problems, 'nenhum script principal no HTML'];

  const mainUrl = new URL(mainScript, base).href;
  const js = await fetchWithRetry(mainUrl, options);
  const toCheck = [...assets.map((p) => new URL(p, base).href), ...extractChunkNames(js).map((n) => new URL(n, mainUrl).href)];

  for (const url of toCheck) {
    try {
      await fetchWithRetry(url, { ...options, attempts: 2 });
    } catch (e) {
      problems.push(e.message);
    }
  }
  return problems;
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  const url = process.argv[2] || DEFAULT_URL;
  const problems = await runSmokeTest(url);
  if (problems.length) {
    console.error('Verificação pós-deploy falhou:\n- ' + problems.join('\n- '));
    process.exit(1);
  }
  console.log(`Verificação pós-deploy ok: ${url}`);
}
