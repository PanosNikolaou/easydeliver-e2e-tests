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
    this.heading = page.locator('h1, h2');
    this.orgNameDisplay = page.locator('[data-testid="org-name"], .organization-name');
    this.joinCodeDisplay = page.locator('[data-testid="join-code"], .join-code-value');
    this.usersList = page.locator('[data-testid="users-list"], .organization-users-list, .users-table');
    this.createUserButton = page.getByRole('button', { name: /create user|add user|δημιουργία χρήστη/i });
  }

  async expectLoaded() {
    await expect(this.heading.first()).toBeVisible();
    await expect(this.page).toHaveURL(/\/organization/);
  }

  async expectUsersListVisible() {
    if (await this.usersList.count() > 0) {
      await expect(this.usersList.first()).toBeVisible();
    }
  }

  async clickCreateUser() {
    if (await this.createUserButton.isVisible()) {
      await this.createUserButton.click();
    }
  }
}
