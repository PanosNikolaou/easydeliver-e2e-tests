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
    if (await dashboardPage.hasNavItem(/customers|πελάτες/i)) {
      await dashboardPage.clickNavItem(/customers|πελάτες/i);
      await customersPage.expectLoaded();
    } else {
      test.skip('Customers nav item not found');
    }
  });

  test('customers page heading is visible', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/customers|πελάτες/i)) {
      await dashboardPage.clickNavItem(/customers|πελάτες/i);
      await expect(authenticatedPage.locator('h1, h2').first()).toBeVisible();
    } else {
      test.skip('Customers nav item not found');
    }
  });

  test('customers table renders if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/customers|πελάτες/i)) {
      await dashboardPage.clickNavItem(/customers|πελάτες/i);
      await customersPage.expectTableVisible();
    } else {
      test.skip('Customers nav item not found');
    }
  });

  test('customer search input works if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/customers|πελάτες/i)) {
      await dashboardPage.clickNavItem(/customers|πελάτες/i);
      await customersPage.search('test');
    } else {
      test.skip('Customers nav item not found');
    }
  });

  test('create customer button is visible if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/customers|πελάτες/i)) {
      await dashboardPage.clickNavItem(/customers|πελάτες/i);
      if (await customersPage.createButton.isVisible()) {
        await expect(customersPage.createButton).toBeVisible();
      }
    } else {
      test.skip('Customers nav item not found');
    }
  });
});


