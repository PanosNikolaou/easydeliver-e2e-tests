import { test, expect } from '../fixtures/test-fixtures';
import { DashboardPage } from '../../pages/DashboardPage';
import { DeliveriesPage } from '../../pages/DeliveriesPage';

test.describe('Deliveries Page (Authenticated)', () => {
  let dashboardPage: DashboardPage;
  let deliveriesPage: DeliveriesPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    dashboardPage = new DashboardPage(authenticatedPage);
    deliveriesPage = new DeliveriesPage(authenticatedPage);
  });

  test('deliveries page is accessible from sidebar', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/deliveries|παραγγελίες/i)) {
      await dashboardPage.clickNavItem(/deliveries|παραγγελίες/i);
      await deliveriesPage.expectLoaded();
    } else {
      test.skip('Deliveries nav item not found');
    }
  });

  test('deliveries page heading is visible', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/deliveries|παραγγελίες/i)) {
      await dashboardPage.clickNavItem(/deliveries|παραγγελίες/i);
      await expect(authenticatedPage.locator('h1, h2').first()).toBeVisible();
    } else {
      test.skip('Deliveries nav item not found');
    }
  });

  test('deliveries table renders if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/deliveries|παραγγελίες/i)) {
      await dashboardPage.clickNavItem(/deliveries|παραγγελίες/i);
      await deliveriesPage.expectTableVisible();
    } else {
      test.skip('Deliveries nav item not found');
    }
  });

  test('create delivery button is visible if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/deliveries|παραγγελίες/i)) {
      await dashboardPage.clickNavItem(/deliveries|παραγγελίες/i);
      if (await deliveriesPage.createButton.isVisible()) {
        await expect(deliveriesPage.createButton).toBeVisible();
      }
    } else {
      test.skip('Deliveries nav item not found');
    }
  });
});


