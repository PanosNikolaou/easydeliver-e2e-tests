import { type Page, type Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly statCards: Locator;
  readonly demoBanner: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.statCards = page.locator('[data-testid="stat-card"], .stat-card');
    this.demoBanner = page.locator('.demo-banner');
  }

  async expectLoaded() {
    await expect(this.heading).toContainText(/dashboard|overview|πίνακας ελέγχου/i);
  }

  async expectStatsVisible() {
    await expect(this.statCards.first()).toBeVisible();
  }

  async clickNavItem(text: string) {
    const btn = this.page.locator('button').filter({ hasText: new RegExp(text, 'i') }).first();
    await btn.click();
  }

  async expectNavItem(text: string) {
    await expect(this.page.locator('button').filter({ hasText: new RegExp(text, 'i') }).first()).toBeVisible();
  }
}
