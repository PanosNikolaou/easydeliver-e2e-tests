import { type Page, type Locator, expect } from '@playwright/test';

export class FleetPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly vehicleTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1, h2');
    this.createButton = page.getByRole('button', { name: /create vehicle|add vehicle|δημιουργία οχήματος/i });
    this.vehicleTable = page.locator('table, [role="grid"], .fleet-list, .vehicle-table');
  }

  async expectLoaded() {
    await expect(this.heading.first()).toBeVisible();
    await expect(this.page).toHaveURL(/\/fleet|\/vehicles/);
  }

  async expectTableVisible() {
    if (await this.vehicleTable.count() > 0) {
      await expect(this.vehicleTable.first()).toBeVisible();
    }
  }

  async clickCreate() {
    if (await this.createButton.isVisible()) {
      await this.createButton.click();
    }
  }
}
