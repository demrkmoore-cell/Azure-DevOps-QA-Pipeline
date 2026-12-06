import { test, expect } from '@playwright/test';

test.describe('Playwright website smoke tests', () => {
  test('homepage loads successfully', async ({ page }) => {
    const response = await page.goto('/');

    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('documentation navigation is available', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('link', { name: 'Docs' }).first()
    ).toBeVisible();
  });

  test('getting started documentation is accessible', async ({ page }) => {
    await page.goto('/docs/intro');

    await expect(
      page.getByRole('heading', { name: /Installation/i })
    ).toBeVisible();
  });
});
