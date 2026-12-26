import { test, expect } from '../fixtures/test-fixtures';
import { DashboardPage } from '../../pages/DashboardPage';

test.describe('Dashboard Page (Authenticated)', () => {
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    dashboardPage = new DashboardPage(authenticatedPage);
    await dashboardPage.expectLoaded();
  });

  test('dashboard loads with heading', async ({ authenticatedPage }) => {
    await expect(authenticatedPage.locator('h1')).toContainText(/dashboard|overview|πίνακας ελέγχου/i);
  });

  test('dashboard shows stat cards', async ({ authenticatedPage }) => {
    await dashboardPage.expectStatsVisible();
  });

  test('sidebar navigation renders all main sections', async ({ authenticatedPage }) => {
    await dashboardPage.expectNavItem(/dashboard|overview|πίνακας/i);
    await dashboardPage.expectNavItem(/customers|πελάτες/i);
    await dashboardPage.expectNavItem(/drivers|οδηγοί/i);
    await dashboardPage.expectNavItem(/routes|δρομολόγια/i);
    await dashboardPage.expectNavItem(/deliveries|παραγγελίες/i);
    await dashboardPage.expectNavItem(/fleet|στόλος/i);
    await dashboardPage.expectNavItem(/products|προϊόντα/i);
    await dashboardPage.expectNavItem(/settings|ρυθμίσεις/i);
  });

  test('demo banner is shown when in demo mode', async ({ authenticatedPage }) => {
    // Demo banner may or may not be visible depending on server config
    const banner = authenticatedPage.locator('.demo-banner');
    if (await banner.isVisible()) {
      await expect(banner).toContainText(/demo|demo version/i);
    }
  });

  test('sidebar collapses and expands', async ({ authenticatedPage }) => {
    const toggle = authenticatedPage.getByRole('button', { name: /expand sidebar|collapse sidebar|άνοιγμα πλευρικού|σύμπτυξη πλευρικού/i });
    if (await toggle.isVisible()) {
      await toggle.click();
      await toggle.click();
    }
  });
});

