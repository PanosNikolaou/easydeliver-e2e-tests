import { type Page, type Locator, expect } from '@playwright/test';

export class DeliveryPlansPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly planTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.createButton = page.getByRole('button', { name: /create plan|δημιουργία πλάνου|add plan/i });
    this.planTable = page.locator('table, [role="grid"]');
  }

  async expectLoaded() {
    await expect(this.heading).toContainText(/delivery plans|πλάνα|πλάνο|delivery plan/i);
  }

  async expectTableVisible() {
    await expect(this.planTable).toBeVisible();
  }
}
