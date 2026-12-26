import { type Page, type Locator, expect } from '@playwright/test';

export class FleetPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly vehicleTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.createButton = page.getByRole('button', { name: /create vehicle|δημιουργία οχήματος|add vehicle/i });
    this.vehicleTable = page.locator('table, [role="grid"]');
  }

  async expectLoaded() {
    await expect(this.heading).toContainText(/fleet|στόλος|vehicles|οχήματα/i);
  }

  async expectTableVisible() {
    await expect(this.vehicleTable).toBeVisible();
  }
}
