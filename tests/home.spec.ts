import { expect, test } from '@playwright/test';

test('renders the Cinqode homepage landmark and value proposition', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Cinqode/);
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Five crafts');
});

test('offers a skip link and exposes a labelled main navigation', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
});

test('marks the current page in the main navigation', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  await page.goto('/services/erp');
  await expect(nav.getByRole('link', { name: 'Services' })).toHaveAttribute('aria-current', 'page');
});

test('collapses the header into a floating pill after scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const header = page.locator('.site-header');
  await expect(header).not.toHaveClass(/is-stuck/);
  await expect(header).toHaveCSS('border-bottom-width', '0px');

  // Wait for hydration (the particle hero only starts client-side) so the scroll listener is attached.
  await expect(page.getByTestId('hero-ring')).toHaveClass(/is-ready/, { timeout: 10_000 });
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
  await expect(header).toHaveClass(/is-stuck/);
  const inner = page.locator('.header-inner');
  await expect(inner).toHaveCSS('max-width', '1040px');
  await expect.poll(() => inner.evaluate((el) => el.getBoundingClientRect().width), { timeout: 5_000 }).toBeLessThanOrEqual(1041);
  await expect(inner).toHaveCSS('border-top-left-radius', '99px');

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(header).not.toHaveClass(/is-stuck/);
});

test('header call to action goes to the contact page', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.header-actions').getByRole('link', { name: "Let's talk" })).toHaveAttribute('href', '/contact');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const mobileNavigation = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(mobileNavigation.getByRole('link', { name: "Let's talk" })).toHaveAttribute('href', '/contact');
});

test('switches between light and dark themes and remembers the choice', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const html = page.locator('html');
  await page.getByRole('button', { name: 'Switch colour theme' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('.brand-mark-dark').first()).toBeVisible();

  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch colour theme' }).click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('.brand-mark-light').first()).toBeVisible();
});

test('keeps the mobile menu region available to its disclosure button', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Open menu' });
  const mobileNavigation = page.locator('#mobile-navigation');
  await expect(mobileNavigation).toHaveCount(1);
  await expect(mobileNavigation).toBeHidden();
  await expect(menu).toHaveAttribute('aria-controls', 'mobile-navigation');
  await menu.click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
});

test('opens and closes the mobile navigation with a named button', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
});

test('uses the supplied Cinqode wordmark in the site branding', async ({ page }) => {
  await page.goto('/');
  const homeLinks = page.getByRole('link', { name: 'Cinqode home' });
  await expect(homeLinks).toHaveCount(2);
  await expect(homeLinks.first().getByRole('img', { name: 'Cinqode' })).toHaveAttribute('src', /cinqode-wordmark/);
  await expect(homeLinks.last().getByRole('img', { name: 'Cinqode' })).toHaveAttribute('src', /cinqode-wordmark/);
});

test('uses the supplied Cinqode icon as the browser favicon', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('head link[rel="icon"]')).toHaveAttribute('href', /\/icon\.png(?:\?|$)/);
});

test('hero CTAs point to services and the contact page', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Explore services' })).toHaveAttribute('href', '#services');
  await expect(page.getByRole('link', { name: 'Start a project' })).toHaveAttribute('href', '/contact');
});

test('hero particles start on the logo, then spell each discipline in turn', async ({ page }) => {
  await page.goto('/');
  const hero = page.getByTestId('hero-ring');
  await expect(hero).toHaveClass(/is-ready/, { timeout: 10_000 });
  await expect(hero.locator('.ring-title')).toHaveText('Five crafts, one team');
  // Logo hold + scatter is about 3.5 s before the first word forms.
  await expect(hero.locator('.ring-title')).toHaveText('AI', { timeout: 8_000 });
  await expect(hero.getByRole('button', { name: 'AI' })).toHaveAttribute('aria-pressed', 'true');
});

test('hero chips jump the particles to a discipline', async ({ page }) => {
  await page.goto('/');
  const hero = page.getByTestId('hero-ring');
  await expect(hero).toHaveClass(/is-ready/, { timeout: 10_000 });
  await hero.getByRole('button', { name: 'Cloud & Server' }).click();
  await expect(hero.locator('.ring-title')).toHaveText('Cloud & Server', { timeout: 4_000 });
  await expect(hero.getByRole('button', { name: 'Cloud & Server' })).toHaveAttribute('aria-pressed', 'true');
});

test('expands service rows and shows stats and the closing call to action', async ({ page }) => {
  await page.goto('/');
  const details = page.getByTestId('service-detail');
  await expect(details).toHaveCount(1);
  await expect(details).toHaveAttribute('data-service', 'AI Chatbot');

  await page.getByRole('button', { name: /Mobile App/ }).click();
  await expect(page.getByRole('button', { name: /Mobile App/ })).toHaveAttribute('aria-expanded', 'true');
  // The previous panel animates closed, so wait for it to leave before checking the open one.
  await expect(details).toHaveCount(1);
  await expect(details).toHaveAttribute('data-service', 'Mobile App');
  await expect(details.getByText(/Useful mobile products/)).toBeVisible();

  await expect(page.locator('.ledger')).toContainText('98%');
  await expect(page.getByText('Client satisfaction')).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Ready to build something?' })).toBeVisible();
});

test('keeps the page free of horizontal scrolling from desktop to narrow phones', async ({ page }) => {
  for (const width of [1920, 1024, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  }
});
