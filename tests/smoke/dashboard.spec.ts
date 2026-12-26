import { test, expect } from '../fixtures/test-fixtures';

test.describe('Dashboard UI (Smoke)', () => {
  test('dashboard loads and shows stats', async ({ authenticatedPage }) => {
    const page = authenticatedPage;

    await expect(page).toHaveURL(/\/dashboard/);
    await expect(page.locator('h1')).toContainText(/dashboard|overview/i);

    const statCards = page.locator('[data-testid="stat-card"], .stat-card');
    await expect(statCards.first()).toBeVisible();
  });

  test('navigation sidebar renders all main sections', async ({ authenticatedPage }) => {
    const page = authenticatedPage;

    const navItems = page.locator('nav button, .nav-item');
    await expect(navItems.first()).toBeVisible();

    const expectedSections = ['dashboard', 'customers', 'drivers', 'routes', 'deliveries'];
    for (const section of expectedSections) {
      await expect(page.locator(`[data-nav="${section}"], .nav-item:has-text("${section}")`)).toBeVisible();
    }
  });

  test('customers page is accessible', async ({ authenticatedPage }) => {
    const page = authenticatedPage;

    await page.click('text=Customers, text=Πελάτες');
    await expect(page).toHaveURL(/\/customers/);
    await expect(page.locator('h1')).toContainText(/customers|πελάτες/i);
  });

  test('drivers page is accessible', async ({ authenticatedPage }) => {
    const page = authenticatedPage;

    await page.click('text=Drivers, text=Οδηγοί');
    await expect(page).toHaveURL(/\/drivers/);
    await expect(page.locator('h1')).toContainText(/drivers|οδηγοί/i);
  });
});

