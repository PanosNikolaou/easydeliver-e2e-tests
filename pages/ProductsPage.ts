import { type Page, type Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly productTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.createButton = page.getByRole('button', { name: /create product|δημιουργία προϊόντος|add product/i });
    this.productTable = page.locator('table, [role="grid"]');
  }

  async expectLoaded() {
    await expect(this.heading).toContainText(/products|προϊόντα/i);
  }

  async expectTableVisible() {
    await expect(this.productTable).toBeVisible();
  }
}
