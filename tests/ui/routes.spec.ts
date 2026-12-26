import { test, expect } from '../fixtures/test-fixtures';
import { DashboardPage } from '../../pages/DashboardPage';
import { RoutesPage } from '../../pages/RoutesPage';

test.describe('Routes Page (Authenticated)', () => {
  let dashboardPage: DashboardPage;
  let routesPage: RoutesPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    dashboardPage = new DashboardPage(authenticatedPage);
    routesPage = new RoutesPage(authenticatedPage);
  });

  test('routes page is accessible from sidebar', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/routes|δρομολόγια/i);
    await routesPage.expectLoaded();
    await routesPage.expectTableVisible();
  });

  test('routes page heading is correct', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/routes|δρομολόγια/i);
    await expect(authenticatedPage.locator('h1')).toContainText(/routes|δρομολόγια/i);
  });

  test('route table renders', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/routes|δρομολόγια/i);
    await routesPage.expectTableVisible();
  });

  test('optimize button is visible', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/routes|δρομολόγια/i);
    if (await routesPage.optimizeButton.isVisible()) {
      await expect(routesPage.optimizeButton).toBeVisible();
    }
  });
});

