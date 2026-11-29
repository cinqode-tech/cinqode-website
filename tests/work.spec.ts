import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('lists case studies and opens one from the main navigation', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work' }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Projects we have shipped');

  await page.locator('.work-card').first().click();
  await expect(page).toHaveURL(/\/work\/retail-support-assistant$/);
  await expect(page.getByRole('heading', { level: 2, name: 'Approach' })).toBeVisible();
  await expect(page.getByText('Sample case study')).toBeVisible();
});

test('returns 404 for a case study that does not exist', async ({ page }) => {
  const response = await page.goto('/work/not-a-real-project');
  expect(response?.status()).toBe(404);
});

test('case study page has no serious or critical accessibility violations', async ({ page }) => {
  await page.goto('/work/retail-support-assistant');
  const results = await new AxeBuilder({ page }).analyze();
  const blocked = results.violations.filter(({ impact }) => impact === 'serious' || impact === 'critical');
  expect(blocked).toEqual([]);
});
