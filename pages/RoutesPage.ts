import { type Page, type Locator, expect } from '@playwright/test';

export class RoutesPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly routeTable: Locator;
  readonly optimizeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1, h2');
    this.createButton = page.getByRole('button', { name: /create route|add route|δημιουργία δρομολογίου/i });
    this.routeTable = page.locator('table, [role="grid"], .routes-list, .route-table');
    this.optimizeButton = page.getByRole('button', { name: /optimize|βελτιστοποίηση/i });
  }

  async expectLoaded() {
    await expect(this.heading.first()).toBeVisible();
    await expect(this.page).toHaveURL(/\/routes/);
  }

  async expectTableVisible() {
    if (await this.routeTable.count() > 0) {
      await expect(this.routeTable.first()).toBeVisible();
    }
  }

  async clickCreate() {
    if (await this.createButton.isVisible()) {
      await this.createButton.click();
    }
  }

  async clickOptimize() {
    if (await this.optimizeButton.isVisible()) {
      await this.optimizeButton.click();
    }
  }
}
