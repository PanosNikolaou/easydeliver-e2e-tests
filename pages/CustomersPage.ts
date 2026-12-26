import { type Page, type Locator, expect } from '@playwright/test';

export class CustomersPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly customerTable: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.createButton = page.getByRole('button', { name: /create customer|δημιουργία πελάτη|add customer/i });
    this.customerTable = page.locator('table, [role="grid"]');
    this.searchInput = page.getByPlaceholder(/search| αναζήτηση|search customer/i);
  }

  async expectLoaded() {
    await expect(this.heading).toContainText(/customers|πελάτες/i);
  }

  async expectTableVisible() {
    await expect(this.customerTable).toBeVisible();
  }

  async search(query: string) {
    if (await this.searchInput.isVisible()) {
      await this.searchInput.fill(query);
    }
  }
}
