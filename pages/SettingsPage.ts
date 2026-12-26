import { type Page, type Locator, expect } from '@playwright/test';

export class SettingsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly categoryTabs: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.categoryTabs = page.locator('.settings-category-tab, [role="tab"]');
  }

  async expectLoaded() {
    await expect(this.heading).toContainText(/settings|ρυθμίσεις/i);
  }

  async clickCategory(name: string) {
    await this.page.getByRole('button', { name: new RegExp(name, 'i') }).click();
  }
}
