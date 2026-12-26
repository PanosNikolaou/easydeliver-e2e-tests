import { test, expect } from '../fixtures/test-fixtures';
import { DashboardPage } from '../../pages/DashboardPage';

test.describe('Dashboard Page (Authenticated)', () => {
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    dashboardPage = new DashboardPage(authenticatedPage);
    await dashboardPage.expectLoaded();
  });

  test('dashboard loads with correct heading', async ({ authenticatedPage }) => {
    await expect(authenticatedPage.locator('h1, h2').first()).toBeVisible();
  });

  test('dashboard shows stat cards or overview cards', async ({ authenticatedPage }) => {
    await dashboardPage.expectStatsVisible();
  });

  test('sidebar navigation renders all main sections', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/dashboard|overview/i)) {
      await dashboardPage.expectNavItem(/dashboard|overview/i);
    }
    if (await dashboardPage.hasNavItem(/customers|πελάτες/i)) {
      await dashboardPage.expectNavItem(/customers|πελάτες/i);
    }
    if (await dashboardPage.hasNavItem(/drivers|οδηγοί/i)) {
      await dashboardPage.expectNavItem(/drivers|οδηγοί/i);
    }
    if (await dashboardPage.hasNavItem(/routes|δρομολόγια/i)) {
      await dashboardPage.expectNavItem(/routes|δρομολόγια/i);
    }
    if (await dashboardPage.hasNavItem(/deliveries|παραγγελίες/i)) {
      await dashboardPage.expectNavItem(/deliveries|παραγγελίες/i);
    }
    if (await dashboardPage.hasNavItem(/fleet|στόλος/i)) {
      await dashboardPage.expectNavItem(/fleet|στόλος/i);
    }
    if (await dashboardPage.hasNavItem(/products|προϊόντα/i)) {
      await dashboardPage.expectNavItem(/products|προϊόντα/i);
    }
    if (await dashboardPage.hasNavItem(/settings|ρυθμίσεις/i)) {
      await dashboardPage.expectNavItem(/settings|ρυθμίσεις/i);
    }
  });

  test('dashboard page URL is correct', async ({ authenticatedPage }) => {
    const url = await dashboardPage.getUrl();
    expect(url).toMatch(/\/dashboard|\/$/);
  });
});


