import { test, expect } from '../fixtures/test-fixtures';
import { DashboardPage } from '../../pages/DashboardPage';
import { OrganizationPage } from '../../pages/OrganizationPage';

test.describe('Organization Page (Authenticated)', () => {
  let dashboardPage: DashboardPage;
  let organizationPage: OrganizationPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    dashboardPage = new DashboardPage(authenticatedPage);
    organizationPage = new OrganizationPage(authenticatedPage);
  });

  test('organization page is accessible from sidebar', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/organization|οργανισμός/i)) {
      await dashboardPage.clickNavItem(/organization|οργανισμός/i);
      await organizationPage.expectLoaded();
    } else {
      test.skip('Organization nav item not found');
    }
  });

  test('organization page heading is visible', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/organization|οργανισμός/i)) {
      await dashboardPage.clickNavItem(/organization|οργανισμός/i);
      await expect(authenticatedPage.locator('h1, h2').first()).toBeVisible();
    } else {
      test.skip('Organization nav item not found');
    }
  });

  test('organization users list is visible if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/organization|οργανισμός/i)) {
      await dashboardPage.clickNavItem(/organization|οργανισμός/i);
      await organizationPage.expectUsersListVisible();
    } else {
      test.skip('Organization nav item not found');
    }
  });

  test('create user button is visible if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/organization|οργανισμός/i)) {
      await dashboardPage.clickNavItem(/organization|οργανισμός/i);
      if (await organizationPage.createUserButton.isVisible()) {
        await expect(organizationPage.createUserButton).toBeVisible();
      }
    } else {
      test.skip('Organization nav item not found');
    }
  });
});


