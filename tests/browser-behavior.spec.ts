import { test, expect } from '@playwright/test';

test.describe('Playwright browser behavior tests', () => {
  test('page reload preserves the documentation URL', async ({ page }) => {
    await page.goto('/docs/intro');
    await page.reload();

    await expect(page).toHaveURL(/\/docs\/intro/);
    await expect(
      page.getByRole('heading', { name: /Installation/i })
    ).toBeVisible();
  });

  test('browser back returns to the previous page', async ({ page }) => {
    await page.goto('/');
    await page.goto('/docs/intro');

    await page.goBack();

    await expect(page).toHaveURL('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('browser forward returns to the documentation page', async ({ page }) => {
    await page.goto('/');
    await page.goto('/docs/intro');
    await page.goBack();
    await page.goForward();

    await expect(page).toHaveURL(/\/docs\/intro/);
    await expect(
      page.getByRole('heading', { name: /Installation/i })
    ).toBeVisible();
  });
});
