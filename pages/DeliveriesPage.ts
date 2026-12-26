import { type Page, type Locator, expect } from '@playwright/test';

export class DeliveriesPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly deliveryTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.createButton = page.getByRole('button', { name: /create delivery|δημιουργία παραγγελίας|add delivery/i });
    this.deliveryTable = page.locator('table, [role="grid"]');
  }

  async expectLoaded() {
    await expect(this.heading).toContainText(/deliveries|orders|παραγγελίες|παρ.*δ.*ο/i);
  }

  async expectTableVisible() {
    await expect(this.deliveryTable).toBeVisible();
  }
}
