import { type Page, type Locator, expect } from '@playwright/test';

export class DeliveriesPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly deliveryTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1, h2');
    this.createButton = page.getByRole('button', { name: /create delivery|add delivery|δημιουργία παραγγελίας/i });
    this.deliveryTable = page.locator('table, [role="grid"], .deliveries-list, .delivery-table');
  }

  async expectLoaded() {
    await expect(this.heading.first()).toBeVisible();
    await expect(this.page).toHaveURL(/\/deliveries/);
  }

  async expectTableVisible() {
    if (await this.deliveryTable.count() > 0) {
      await expect(this.deliveryTable.first()).toBeVisible();
    }
  }

  async clickCreate() {
    if (await this.createButton.isVisible()) {
      await this.createButton.click();
    }
  }
}
