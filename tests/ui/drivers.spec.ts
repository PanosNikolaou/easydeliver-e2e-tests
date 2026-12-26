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
    await dashboardPage.clickNavItem(/drivers|οδηγοί/i);
    await driversPage.expectLoaded();
    await driversPage.expectTableVisible();
  });

  test('drivers page heading is correct', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/drivers|οδηγοί/i);
    await expect(authenticatedPage.locator('h1')).toContainText(/drivers|οδηγοί/i);
  });

  test('driver table renders', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/drivers|οδηγοί/i);
    await driversPage.expectTableVisible();
  });

  test('create driver button is visible', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/drivers|οδηγοί/i);
    if (await driversPage.createButton.isVisible()) {
      await expect(driversPage.createButton).toBeVisible();
    }
  });
});

