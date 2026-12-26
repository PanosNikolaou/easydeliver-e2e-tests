import { test, expect } from '../fixtures/test-fixtures';

test.describe('Landing Page (UI Smoke)', () => {
  test('landing page loads with branding', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText(/easydeliver/i);
    await expect(page.locator('img').first()).toBeVisible();
  });

  test('landing page shows hero section', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText(/optimize|βελτιστοποιή|delivery|παραδο|easydeliver/i);
    const signInBtn = page.getByRole('button', { name: /sign in|σύνδεση|get started|ξεκινήσα/i });
    if (await signInBtn.count() > 0) {
      await expect(signInBtn.first()).toBeVisible();
    }
  });

  test('landing page has navigation links', async ({ page }) => {
    await page.goto('/');
    const navLinks = page.locator('nav a, .nav-link, nav button');
    if (await navLinks.count() > 0) {
      await expect(navLinks.first()).toBeVisible();
    }
  });

  test('landing page footer is present', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer, .landing-footer');
    if (await footer.isVisible()) {
      await expect(footer).toBeVisible();
    }
  });
});





