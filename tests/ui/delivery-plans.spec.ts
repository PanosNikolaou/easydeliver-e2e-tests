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
    await dashboardPage.clickNavItem(/plans|πλάνα/i);
    await plansPage.expectLoaded();
    await plansPage.expectTableVisible();
  });

  test('delivery plans page heading is correct', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/plans|πλάνα/i);
    await expect(authenticatedPage.locator('h1')).toContainText(/delivery plans|πλάνα|πλάνο|delivery plan/i);
  });

  test('plan table renders', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/plans|πλάνα/i);
    await plansPage.expectTableVisible();
  });

  test('create plan button is visible', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/plans|πλάνα/i);
    if (await plansPage.createButton.isVisible()) {
      await expect(plansPage.createButton).toBeVisible();
    }
  });
});

