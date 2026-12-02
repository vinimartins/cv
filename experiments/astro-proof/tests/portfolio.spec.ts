import { expect, test } from '@playwright/test';

test('locale pages expose matching canonical and hreflang metadata', async ({ page }) => {
  const origin = 'https://resume.vinimanara.workers.dev';

  for (const locale of [
    { path: 'en', htmlLang: 'en' },
    { path: 'pt', htmlLang: 'pt-BR' },
  ]) {
    await page.goto(`/${locale.path}/`);

    await expect(page.locator('html')).toHaveAttribute('lang', locale.htmlLang);
    if (locale.path === 'en') {
      const portrait = page.getByRole('img', {
        name: 'Profile photo of Vinícius Manara Martins',
      });
      await expect(portrait).toBeVisible();
      await expect.poll(() => portrait.evaluate((image: HTMLImageElement) => image.naturalWidth))
        .toBeGreaterThan(0);
      await expect(page.getByTestId('architecture-diagram')).toBeVisible();
    }
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${origin}/${locale.path}/`,
    );
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
      'href',
      `${origin}/en/`,
    );
    await expect(
      page.locator('link[rel="alternate"][hreflang="pt-BR"]'),
    ).toHaveAttribute('href', `${origin}/pt/`);
    await expect(
      page.locator('link[rel="alternate"][hreflang="x-default"]'),
    ).toHaveAttribute('href', `${origin}/en/`);
  }
});

test('manual language choice persists and Auto clears it', async ({ page }) => {
  await page.goto('/en/');
  await page.getByTestId('language-pt').click();

  await expect(page).toHaveURL(/\/pt\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByTestId('language-pt')).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(async () =>
    page.evaluate(() => document.cookie.includes('portfolio-language=pt')),
  ).toBe(true);

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByTestId('language-pt')).toHaveAttribute('aria-pressed', 'true');

  await page.goto('/en/');
  await expect(page.getByTestId('language-en')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('language-pt')).toHaveAttribute('aria-pressed', 'false');

  await page.getByTestId('language-auto').click();
  await expect(page).toHaveURL('http://127.0.0.1:4321/en/');
  await expect.poll(async () =>
    page.evaluate(() => document.cookie.includes('portfolio-language=')),
  ).toBe(false);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByTestId('language-auto')).toHaveAttribute('aria-pressed', 'true');
});

test('root uses a compatible browser language before country detection', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'pt-BR' });
  const page = await context.newPage();

  try {
    await page.goto('http://127.0.0.1:4321/');
    await expect(page).toHaveURL('http://127.0.0.1:4321/pt/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  } finally {
    await context.close();
  }
});

test('pt-PT browser preference does not match the pt-BR copy', async ({ request }) => {
  const response = await request.get('http://127.0.0.1:4321/', {
    headers: {
      'accept-language': 'pt-PT,pt;q=0.9,en-US;q=0.8',
    },
    maxRedirects: 0,
  });

  expect(response.status()).toBe(302);
  expect(response.headers().location).toBe('http://127.0.0.1:4321/en/');
});

test('featured project cards point to the expected destinations in both languages', async ({ page }) => {
  await page.goto('/en/');
  const englishAEEPETCard = page
    .locator('article')
    .filter({ has: page.getByRole('heading', { name: 'AEEPET Platform' }) });

  await expect(
    englishAEEPETCard.getByRole('link', { name: 'Visit aeepet.com.br' }),
  ).toHaveAttribute('href', 'https://aeepet.com.br');

  const englishGitHubCard = page
    .locator('article')
    .filter({ has: page.getByRole('heading', { name: 'Open-Source & Architectural Experiments' }) });
  await expect(
    englishGitHubCard.getByRole('link', { name: 'Explore github.com/vinimartins' }),
  ).toHaveAttribute(
    'href',
    'https://github.com/vinimartins',
  );

  await page.goto('/pt/');
  const portugueseAEEPETCard = page
    .locator('article')
    .filter({ has: page.getByRole('heading', { name: 'Plataforma AEEPET' }) });

  await expect(
    portugueseAEEPETCard.getByRole('link', { name: 'Acessar aeepet.com.br' }),
  ).toHaveAttribute('href', 'https://aeepet.com.br');

  const portugueseGitHubCard = page
    .locator('article')
    .filter({ has: page.getByRole('heading', { name: 'Open-Source & Experimentos Arquiteturais' }) });
  await expect(
    portugueseGitHubCard.getByRole('link', { name: 'Explorar github.com/vinimartins' }),
  ).toHaveAttribute(
    'href',
    'https://github.com/vinimartins',
  );
});

test('theme toggle changes the page and remains selected after reload', async ({ page }) => {
  await page.goto('/en/');

  const themeToggle = page.getByTestId('theme-toggle');
  await expect(themeToggle).toHaveAttribute('aria-label', 'Switch to light mode');
  await themeToggle.click();
  await expect(themeToggle).toHaveAttribute('aria-label', 'Switch to dark mode');
  await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);

  await page.reload();
  await expect(page.getByTestId('theme-toggle')).toHaveAttribute(
    'aria-label',
    'Switch to dark mode',
  );
  await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);
});

test('SMITH simulator starts and the resume menu downloads a PDF', async ({ page }) => {
  await page.goto('/en/');

  const simulateButton = page.getByTestId('simulate-run-button');
  await simulateButton.click();
  await expect(simulateButton).toBeDisabled();
  await expect(page.getByTestId('smith-terminal-logs')).not.toBeEmpty();

  await page.getByTestId('resume-dropdown-trigger').click();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('menuitem').first().click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/Resume_EN\.pdf$/);
  expect(await download.failure()).toBeNull();
});

test('mobile header fits a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/en/');

  await expect(page.getByTestId('language-auto')).toBeVisible();
  const widths = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));

  expect(widths.document).toBeLessThanOrEqual(widths.viewport);
});

test('sitemap includes only the two public language routes', async ({ page }) => {
  const indexResponse = await page.request.get('/sitemap-index.xml');
  expect(indexResponse.ok()).toBeTruthy();
  const indexXml = await indexResponse.text();
  const sitemapUrls = [...indexXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
    new URL(match[1].replaceAll('&amp;', '&')).pathname,
  );

  const sitemapXml = await Promise.all(
    sitemapUrls.map(async (url) => {
      const response = await page.request.get(url);
      expect(response.ok()).toBeTruthy();
      return response.text();
    }),
  );
  const entries = sitemapXml
    .join('\n')
    .matchAll(/<loc>(.*?)<\/loc>/g);
  const locations = [...entries].map((match) => match[1]);

  expect(locations).toContain(
    'https://resume.vinimanara.workers.dev/en/',
  );
  expect(locations).toContain(
    'https://resume.vinimanara.workers.dev/pt/',
  );
  expect(locations).not.toContain(
    'https://resume.vinimanara.workers.dev/',
  );
});
