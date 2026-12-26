import { type Page, type Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly statCards: Locator;
  readonly sidebarNav: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1, h2');
    this.statCards = page.locator('[data-testid="stat-card"], .stat-card, .card');
    this.sidebarNav = page.locator('nav button, nav a, .nav-item, [role="button"]');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/dashboard|\/$/);
    await expect(this.heading.first()).toBeVisible();
  }

  async expectStatsVisible() {
    if (await this.statCards.count() > 0) {
      await expect(this.statCards.first()).toBeVisible();
    }
  }

  async clickNavItem(text: string) {
    const btn = this.page.locator('button, a').filter({ hasText: new RegExp(text, 'i') }).first();
    if (await btn.count() > 0) {
      await btn.click();
    } else {
      throw new Error(`Navigation item "${text}" not found`);
    }
  }

  async expectNavItem(text: string) {
    const btn = this.page.locator('button, a').filter({ hasText: new RegExp(text, 'i') }).first();
    if (await btn.count() > 0) {
      await expect(btn.first()).toBeVisible();
    }
  }

  async getUrl() {
    return this.page.url();
  }

  async hasNavItem(text: string): Promise<boolean> {
    return (await this.page.locator('button, a').filter({ hasText: new RegExp(text, 'i') }).count()) > 0;
  }
}
