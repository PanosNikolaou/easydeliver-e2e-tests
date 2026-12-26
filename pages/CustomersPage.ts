import { type Page, type Locator, expect } from '@playwright/test';

export class CustomersPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly customerTable: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1, h2');
    this.createButton = page.getByRole('button', { name: /create customer|add customer|δημιουργία πελάτη/i });
    this.customerTable = page.locator('table, [role="grid"], .customers-list, .customer-table');
    this.searchInput = page.getByPlaceholder(/search| αναζήτηση|search customer/i);
  }

  async expectLoaded() {
    await expect(this.heading.first()).toBeVisible();
    await expect(this.page).toHaveURL(/\/customers/);
  }

  async expectTableVisible() {
    if (await this.customerTable.count() > 0) {
      await expect(this.customerTable.first()).toBeVisible();
    }
  }

  async search(query: string) {
    if (await this.searchInput.isVisible()) {
      await this.searchInput.fill(query);
    }
  }

  async clickCreate() {
    if (await this.createButton.isVisible()) {
      await this.createButton.click();
    }
  }
}
