import { test, expect } from '@playwright/test';

test.describe('Playwright responsive layout tests', () => {
  test('desktop viewport displays the homepage heading', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: /Playwright enables reliable web automation for testing, scripting, and AI agents/i })
    ).toBeVisible();
  });

  test('tablet viewport displays the homepage heading', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: /Playwright enables reliable web automation for testing, scripting, and AI agents/i })
    ).toBeVisible();
  });

  test('mobile viewport displays the homepage heading', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: /Playwright enables reliable web automation for testing, scripting, and AI agents/i })
    ).toBeVisible();
  });
});

  test('tablet viewport displays the documentation heading', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/docs/intro');

    await expect(
      page.getByRole('heading', { name: /Installation/i })
    ).toBeVisible();
  });

  test('mobile viewport displays the documentation heading', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/docs/intro');

    await expect(
      page.getByRole('heading', { name: /Installation/i })
    ).toBeVisible();
  });
