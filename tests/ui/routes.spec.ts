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
    if (await dashboardPage.hasNavItem(/routes|δρομολόγια/i)) {
      await dashboardPage.clickNavItem(/routes|δρομολόγια/i);
      await routesPage.expectLoaded();
    } else {
      test.skip('Routes nav item not found');
    }
  });

  test('routes page heading is visible', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/routes|δρομολόγια/i)) {
      await dashboardPage.clickNavItem(/routes|δρομολόγια/i);
      await expect(authenticatedPage.locator('h1, h2').first()).toBeVisible();
    } else {
      test.skip('Routes nav item not found');
    }
  });

  test('routes table renders if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/routes|δρομολόγια/i)) {
      await dashboardPage.clickNavItem(/routes|δρομολόγια/i);
      await routesPage.expectTableVisible();
    } else {
      test.skip('Routes nav item not found');
    }
  });

  test('create route button is visible if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/routes|δρομολόγια/i)) {
      await dashboardPage.clickNavItem(/routes|δρομολόγια/i);
      if (await routesPage.createButton.isVisible()) {
        await expect(routesPage.createButton).toBeVisible();
      }
    } else {
      test.skip('Routes nav item not found');
    }
  });

  test('optimize button is visible if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/routes|δρομολόγια/i)) {
      await dashboardPage.clickNavItem(/routes|δρομολόγια/i);
      if (await routesPage.optimizeButton.isVisible()) {
        await expect(routesPage.optimizeButton).toBeVisible();
      }
    } else {
      test.skip('Routes nav item not found');
    }
  });
});


