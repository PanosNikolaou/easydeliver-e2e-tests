import { type Page, type Locator, expect } from '@playwright/test';

export class DriversPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly driverTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.createButton = page.getByRole('button', { name: /create driver|δημιουργία οδηγού|add driver/i });
    this.driverTable = page.locator('table, [role="grid"]');
  }

  async expectLoaded() {
    await expect(this.heading).toContainText(/drivers|οδηγοί/i);
  }

  async expectTableVisible() {
    await expect(this.driverTable).toBeVisible();
  }
}
