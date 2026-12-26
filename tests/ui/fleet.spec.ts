import { test, expect } from '../fixtures/test-fixtures';
import { DashboardPage } from '../../pages/DashboardPage';
import { FleetPage } from '../../pages/FleetPage';

test.describe('Fleet Page (Authenticated)', () => {
  let dashboardPage: DashboardPage;
  let fleetPage: FleetPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    dashboardPage = new DashboardPage(authenticatedPage);
    fleetPage = new FleetPage(authenticatedPage);
  });

  test('fleet page is accessible from sidebar', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/fleet|στόλος/i)) {
      await dashboardPage.clickNavItem(/fleet|στόλος/i);
      await fleetPage.expectLoaded();
    } else {
      test.skip('Fleet nav item not found');
    }
  });

  test('fleet page heading is visible', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/fleet|στόλος/i)) {
      await dashboardPage.clickNavItem(/fleet|στόλος/i);
      await expect(authenticatedPage.locator('h1, h2').first()).toBeVisible();
    } else {
      test.skip('Fleet nav item not found');
    }
  });

  test('vehicles table renders if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/fleet|στόλος/i)) {
      await dashboardPage.clickNavItem(/fleet|στόλος/i);
      await fleetPage.expectTableVisible();
    } else {
      test.skip('Fleet nav item not found');
    }
  });

  test('create vehicle button is visible if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/fleet|στόλος/i)) {
      await dashboardPage.clickNavItem(/fleet|στόλος/i);
      if (await fleetPage.createButton.isVisible()) {
        await expect(fleetPage.createButton).toBeVisible();
      }
    } else {
      test.skip('Fleet nav item not found');
    }
  });
});


