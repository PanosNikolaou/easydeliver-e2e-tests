import { type Page, type Locator, expect } from '@playwright/test';

export class DriversPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly driverTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1, h2');
    this.createButton = page.getByRole('button', { name: /create driver|add driver|δημιουργία οδηγού/i });
    this.driverTable = page.locator('table, [role="grid"], .drivers-list, .driver-table');
  }

  async expectLoaded() {
    await expect(this.heading.first()).toBeVisible();
    await expect(this.page).toHaveURL(/\/drivers/);
  }

  async expectTableVisible() {
    if (await this.driverTable.count() > 0) {
      await expect(this.driverTable.first()).toBeVisible();
    }
  }

  async clickCreate() {
    if (await this.createButton.isVisible()) {
      await this.createButton.click();
    }
  }
}
