import { test, expect } from '@playwright/test';

test.describe('Playwright documentation search tests', () => {
  test('search panel opens with a visible search field', async ({ page }) => {
    await page.goto('/docs/intro');

    await page.getByRole('button', { name: /Search/i }).click();

    await expect(
      page.getByPlaceholder('Search docs')
    ).toBeVisible();
  });

  test('search returns relevant installation results', async ({ page }) => {
    await page.goto('/docs/intro');

    await page.getByRole('button', { name: /Search/i }).click();
    await page.getByPlaceholder('Search docs').fill('installation');

    const installationResult = page.locator(
      '.DocSearch-Hit a[href="/docs/intro"]'
    );

    await expect(installationResult.first()).toBeVisible();
  });

  test('selecting an installation result opens documentation', async ({ page }) => {
    await page.goto('/docs/intro');

    await page.getByRole('button', { name: /Search/i }).click();
    await page.getByPlaceholder('Search docs').fill('installation');

    const installationResult = page.locator(
      '.DocSearch-Hit a[href="/docs/intro"]'
    );

    await installationResult.first().click();

    await expect(page).toHaveURL(/\/docs\/intro/);
    await expect(
      page.getByRole('heading', { name: /Installation/i })
    ).toBeVisible();
  });
});
