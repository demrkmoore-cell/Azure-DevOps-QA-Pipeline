import { test, expect } from '@playwright/test';

test.describe('Playwright documentation content tests', () => {
  test('installation page displays its main heading', async ({ page }) => {
    await page.goto('/docs/intro');

    await expect(
      page.getByRole('heading', { name: /Installation/i })
    ).toBeVisible();
  });

  test('documentation page includes the Node.js language option', async ({ page }) => {
    await page.goto('/docs/intro');

    await expect(
      page.getByText('Node.js', { exact: true }).first()
    ).toBeVisible();
  });

  test('introduction explains the Playwright Test framework', async ({ page }) => {
    await page.goto('/docs/intro');

    await expect(
      page.getByText(
        /Playwright Test is an end-to-end test framework for modern web apps/
      )
    ).toBeVisible();
  });
});
