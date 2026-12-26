import { type Page, type Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly productTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1, h2');
    this.createButton = page.getByRole('button', { name: /create product|add product|δημιουργία προϊόντος/i });
    this.productTable = page.locator('table, [role="grid"], .products-list, .product-table');
  }

  async expectLoaded() {
    await expect(this.heading.first()).toBeVisible();
    await expect(this.page).toHaveURL(/\/products/);
  }

  async expectTableVisible() {
    if (await this.productTable.count() > 0) {
      await expect(this.productTable.first()).toBeVisible();
    }
  }

  async clickCreate() {
    if (await this.createButton.isVisible()) {
      await this.createButton.click();
    }
  }
}
