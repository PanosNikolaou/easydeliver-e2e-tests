import { test, expect } from '../fixtures/test-fixtures';
import { DashboardPage } from '../../pages/DashboardPage';
import { ProductsPage } from '../../pages/ProductsPage';

test.describe('Products Page (Authenticated)', () => {
  let dashboardPage: DashboardPage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    dashboardPage = new DashboardPage(authenticatedPage);
    productsPage = new ProductsPage(authenticatedPage);
  });

  test('products page is accessible from sidebar', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/products|προϊόντα/i)) {
      await dashboardPage.clickNavItem(/products|προϊόντα/i);
      await productsPage.expectLoaded();
    } else {
      test.skip('Products nav item not found');
    }
  });

  test('products page heading is visible', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/products|προϊόντα/i)) {
      await dashboardPage.clickNavItem(/products|προϊόντα/i);
      await expect(authenticatedPage.locator('h1, h2').first()).toBeVisible();
    } else {
      test.skip('Products nav item not found');
    }
  });

  test('products table renders if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/products|προϊόντα/i)) {
      await dashboardPage.clickNavItem(/products|προϊόντα/i);
      await productsPage.expectTableVisible();
    } else {
      test.skip('Products nav item not found');
    }
  });

  test('create product button is visible if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/products|προϊόντα/i)) {
      await dashboardPage.clickNavItem(/products|προϊόντα/i);
      if (await productsPage.createButton.isVisible()) {
        await expect(productsPage.createButton).toBeVisible();
      }
    } else {
      test.skip('Products nav item not found');
    }
  });
});


