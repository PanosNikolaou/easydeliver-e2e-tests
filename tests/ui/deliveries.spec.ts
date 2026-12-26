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
    await dashboardPage.clickNavItem(/deliveries|παραγγελίες/i);
    await deliveriesPage.expectLoaded();
    await deliveriesPage.expectTableVisible();
  });

  test('deliveries page heading is correct', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/deliveries|παραγγελίες/i);
    await expect(authenticatedPage.locator('h1')).toContainText(/deliveries|orders|παραγγελίες/i);
  });

  test('delivery table renders', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/deliveries|παραγγελίες/i);
    await deliveriesPage.expectTableVisible();
  });
});

