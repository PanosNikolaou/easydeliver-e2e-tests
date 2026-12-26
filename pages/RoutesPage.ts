import { type Page, type Locator, expect } from '@playwright/test';

export class RoutesPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly routeTable: Locator;
  readonly optimizeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.createButton = page.getByRole('button', { name: /create route|δημιουργία δρομολογίου|add route/i });
    this.routeTable = page.locator('table, [role="grid"]');
    this.optimizeButton = page.getByRole('button', { name: /optimize|βελτιστοποίηση/i });
  }

  async expectLoaded() {
    await expect(this.heading).toContainText(/routes|δρομολόγια/i);
  }

  async expectTableVisible() {
    await expect(this.routeTable).toBeVisible();
  }
}
