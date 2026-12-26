import { test, expect } from '../fixtures/test-fixtures';
import { DashboardPage } from '../../pages/DashboardPage';
import { CustomersPage } from '../../pages/CustomersPage';

test.describe('Customers Page (Authenticated)', () => {
  let dashboardPage: DashboardPage;
  let customersPage: CustomersPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    dashboardPage = new DashboardPage(authenticatedPage);
    customersPage = new CustomersPage(authenticatedPage);
  });

  test('customers page is accessible from sidebar', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/customers|πελάτες/i);
    await customersPage.expectLoaded();
    await customersPage.expectTableVisible();
  });

  test('customers page heading is correct', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/customers|πελάτες/i);
    await expect(authenticatedPage.locator('h1')).toContainText(/customers|πελάτες/i);
  });

  test('customer table renders', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/customers|πελάτες/i);
    await customersPage.expectTableVisible();
  });

  test('customer search works', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/customers|πελάτες/i);
    await customersPage.search('test');
  });
});

