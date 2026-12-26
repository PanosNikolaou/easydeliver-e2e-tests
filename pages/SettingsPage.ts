import { type Page, type Locator, expect } from '@playwright/test';

export class SettingsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly categoryTabs: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1, h2');
    this.categoryTabs = page.locator('.settings-category-tab, [role="tab"], button[role="tab"]');
  }

  async expectLoaded() {
    await expect(this.heading.first()).toBeVisible();
    await expect(this.page).toHaveURL(/\/settings/);
  }

  async clickCategory(name: string) {
    await this.page.getByRole('button', { name: new RegExp(name, 'i') }).click();
  }

  async expectCategoryVisible(name: string) {
    await expect(this.page.getByRole('button', { name: new RegExp(name, 'i') })).toBeVisible();
  }

  async getCategories() {
    return this.categoryTabs.allTextContents();
  }
}
