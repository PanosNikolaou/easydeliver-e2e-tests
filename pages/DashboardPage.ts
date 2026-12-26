import { type Page, type Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly sidebarNav: Locator;
  readonly statCards: Locator;
  readonly demoBanner: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.sidebarNav = page.locator('nav button, .nav-item');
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
    await this.page.getByRole('button', { name: new RegExp(text, 'i') }).click();
  }

  async expectNavItem(text: string) {
    await expect(this.page.getByRole('button', { name: new RegExp(text, 'i') })).toBeVisible();
  }
}
