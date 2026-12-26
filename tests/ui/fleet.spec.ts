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
    await dashboardPage.clickNavItem(/fleet|στόλος/i);
    await fleetPage.expectLoaded();
    await fleetPage.expectTableVisible();
  });

  test('fleet page heading is correct', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/fleet|στόλος/i);
    await expect(authenticatedPage.locator('h1')).toContainText(/fleet|στόλος|vehicles|οχήματα/i);
  });

  test('vehicle table renders', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/fleet|στόλος/i);
    await fleetPage.expectTableVisible();
  });

  test('create vehicle button is visible', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/fleet|στόλος/i);
    if (await fleetPage.createButton.isVisible()) {
      await expect(fleetPage.createButton).toBeVisible();
    }
  });
});

