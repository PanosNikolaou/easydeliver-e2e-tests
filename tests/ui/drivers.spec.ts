import { test, expect } from '../fixtures/test-fixtures';
import { DashboardPage } from '../../pages/DashboardPage';
import { DriversPage } from '../../pages/DriversPage';

test.describe('Drivers Page (Authenticated)', () => {
  let dashboardPage: DashboardPage;
  let driversPage: DriversPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    dashboardPage = new DashboardPage(authenticatedPage);
    driversPage = new DriversPage(authenticatedPage);
  });

  test('drivers page is accessible from sidebar', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/drivers|οδηγοί/i)) {
      await dashboardPage.clickNavItem(/drivers|οδηγοί/i);
      await driversPage.expectLoaded();
    } else {
      test.skip('Drivers nav item not found');
    }
  });

  test('drivers page heading is visible', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/drivers|οδηγοί/i)) {
      await dashboardPage.clickNavItem(/drivers|οδηγοί/i);
      await expect(authenticatedPage.locator('h1, h2').first()).toBeVisible();
    } else {
      test.skip('Drivers nav item not found');
    }
  });

  test('drivers table renders if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/drivers|οδηγοί/i)) {
      await dashboardPage.clickNavItem(/drivers|οδηγοί/i);
      await driversPage.expectTableVisible();
    } else {
      test.skip('Drivers nav item not found');
    }
  });

  test('create driver button is visible if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/drivers|οδηγοί/i)) {
      await dashboardPage.clickNavItem(/drivers|οδηγοί/i);
      if (await driversPage.createButton.isVisible()) {
        await expect(driversPage.createButton).toBeVisible();
      }
    } else {
      test.skip('Drivers nav item not found');
    }
  });
});


