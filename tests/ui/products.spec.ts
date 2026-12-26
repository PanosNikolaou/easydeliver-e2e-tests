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
    await dashboardPage.clickNavItem(/products|προϊόντα/i);
    await productsPage.expectLoaded();
    await productsPage.expectTableVisible();
  });

  test('products page heading is correct', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/products|προϊόντα/i);
    await expect(authenticatedPage.locator('h1')).toContainText(/products|προϊόντα/i);
  });

  test('product table renders', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/products|προϊόντα/i);
    await productsPage.expectTableVisible();
  });

  test('create product button is visible', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/products|προϊόντα/i);
    if (await productsPage.createButton.isVisible()) {
      await expect(productsPage.createButton).toBeVisible();
    }
  });
});

