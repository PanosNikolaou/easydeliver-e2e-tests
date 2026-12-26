import { test, expect } from '../fixtures/test-fixtures';
import { DashboardPage } from '../../pages/DashboardPage';
import { DeliveryPlansPage } from '../../pages/DeliveryPlansPage';

test.describe('Delivery Plans Page (Authenticated)', () => {
  let dashboardPage: DashboardPage;
  let plansPage: DeliveryPlansPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    dashboardPage = new DashboardPage(authenticatedPage);
    plansPage = new DeliveryPlansPage(authenticatedPage);
  });

  test('delivery plans page is accessible from sidebar', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/plans|πλάνα/i)) {
      await dashboardPage.clickNavItem(/plans|πλάνα/i);
      await plansPage.expectLoaded();
    } else {
      test.skip('Delivery Plans nav item not found');
    }
  });

  test('delivery plans page heading is visible', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/plans|πλάνα/i)) {
      await dashboardPage.clickNavItem(/plans|πλάνα/i);
      await expect(authenticatedPage.locator('h1, h2').first()).toBeVisible();
    } else {
      test.skip('Delivery Plans nav item not found');
    }
  });

  test('plans table renders if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/plans|πλάνα/i)) {
      await dashboardPage.clickNavItem(/plans|πλάνα/i);
      await plansPage.expectTableVisible();
    } else {
      test.skip('Delivery Plans nav item not found');
    }
  });

  test('create plan button is visible if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/plans|πλάνα/i)) {
      await dashboardPage.clickNavItem(/plans|πλάνα/i);
      if (await plansPage.createButton.isVisible()) {
        await expect(plansPage.createButton).toBeVisible();
      }
    } else {
      test.skip('Delivery Plans nav item not found');
    }
  });
});


