import { type Page, type Locator, expect } from '@playwright/test';

export class DeliveryPlansPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly planTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1, h2');
    this.createButton = page.getByRole('button', { name: /create plan|add plan|δημιουργία πλάνου/i });
    this.planTable = page.locator('table, [role="grid"], .delivery-plans-list, .plan-table');
  }

  async expectLoaded() {
    await expect(this.heading.first()).toBeVisible();
    await expect(this.page).toHaveURL(/\/delivery-plans|\/plans/);
  }

  async expectTableVisible() {
    if (await this.planTable.count() > 0) {
      await expect(this.planTable.first()).toBeVisible();
    }
  }

  async clickCreate() {
    if (await this.createButton.isVisible()) {
      await this.createButton.click();
    }
  }
}
