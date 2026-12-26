import { type Page, type Locator } from '@playwright/test';

export class LandingPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly signInButton: Locator;
  readonly learnMoreButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.signInButton = page.getByRole('button', { name: /sign in|σύνδεση/i });
    this.learnMoreButton = page.getByRole('button', { name: /learn more|μάθετε περισσότερα/i });
  }

  async goto() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async expectLoaded() {
    await expect(this.heading).toContainText(/easydeliver/i);
    await expect(this.signInButton).toBeVisible();
  }
}
