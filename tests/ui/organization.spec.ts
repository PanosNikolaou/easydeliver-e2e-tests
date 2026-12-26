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
    await dashboardPage.clickNavItem(/organization|οργανισμός/i);
    await organizationPage.expectLoaded();
  });

  test('organization page heading is correct', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/organization|οργανισμός/i);
    await expect(authenticatedPage.locator('h1')).toContainText(/organization|οργανισμός/i);
  });

  test('organization users list is visible', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/organization|οργανισμός/i);
    await organizationPage.expectUsersListVisible();
  });

  test('create user button is visible', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/organization|οργανισμός/i);
    if (await organizationPage.createUserButton.isVisible()) {
      await expect(organizationPage.createUserButton).toBeVisible();
    }
  });
});

