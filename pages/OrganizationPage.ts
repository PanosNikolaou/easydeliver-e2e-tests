import { type Page, type Locator, expect } from '@playwright/test';

export class OrganizationPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly orgNameDisplay: Locator;
  readonly joinCodeDisplay: Locator;
  readonly usersList: Locator;
  readonly createUserButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.orgNameDisplay = page.locator('[data-testid="org-name"], .organization-name');
    this.joinCodeDisplay = page.locator('[data-testid="join-code"], .join-code-value');
    this.usersList = page.locator('[data-testid="users-list"], .organization-users-list');
    this.createUserButton = page.getByRole('button', { name: /create user|δημιουργία χρήστη|add user/i });
  }

  async expectLoaded() {
    await expect(this.heading).toContainText(/organization|οργανισμός/i);
  }

  async expectUsersListVisible() {
    await expect(this.usersList).toBeVisible();
  }
}
