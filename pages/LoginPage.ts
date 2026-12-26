import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly pinInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;
  readonly demoToggle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByLabel(/username|όνομα χρήστη/i);
    this.passwordInput = page.getByLabel(/password|κωδικός πρόσβασης/i);
    this.pinInput = page.getByLabel(/pin/i);
    this.submitButton = page.getByRole('button', { name: /sign in|σύνδεση/i });
    this.errorMessage = page.locator('.login-error, [data-testid="login-error"]');
    this.demoToggle = page.getByLabel(/demo mode/i);
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async loginWithPin(pin: string) {
    await this.pinInput.fill(pin);
    await this.submitButton.click();
  }

  async expectError() {
    await expect(this.errorMessage).toBeVisible();
  }
}
