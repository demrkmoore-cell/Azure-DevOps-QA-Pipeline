import { test, expect } from '@playwright/test';

test.describe('Playwright website navigation tests', () => {
  test('Docs navigation opens the documentation page', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Docs', exact: true }).click();

    await expect(page).toHaveURL(/\/docs\//);
    await expect(
      page.getByRole('heading', { name: /Installation/i })
    ).toBeVisible();
  });

  test('API navigation link is available', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('link', { name: 'API', exact: true })
    ).toBeVisible();
  });

  test('Discord community link has the expected destination', async ({ page }) => {
    await page.goto('/');

    const discordLink = page.locator('a:visible').filter({ hasText: /^Discord$/ });

    await expect(discordLink).toBeVisible();
    await expect(discordLink).toHaveAttribute(
      'href',
      'https://aka.ms/playwright/discord'
    );
  });
});
