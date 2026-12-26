import { type Page, type Locator, expect } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly createOrgButton: Locator;
  readonly joinOrgButton: Locator;
  readonly orgNameInput: Locator;
  readonly joinCodeInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly submitButton: Locator;
  readonly switchToLoginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.nameInput = page.getByLabel(/full name|ονοματεπώνυμο/i);
    this.emailInput = page.getByLabel(/email/i);
    this.phoneInput = page.getByLabel(/phone|τηλέφωνο/i);
    this.createOrgButton = page.getByRole('button', { name: /new organization|νέος οργανισμός/i });
    this.joinOrgButton = page.getByRole('button', { name: /join with code|συμμετοχή με κωδικό/i });
    this.orgNameInput = page.getByLabel(/organization name|όνομα οργανισμού/i);
    this.joinCodeInput = page.getByLabel(/organization join code|κωδικός σύνδεσης οργανισμού/i);
    this.passwordInput = page.getByLabel(/password|κωδικός πρόσβασης/i).first();
    this.confirmPasswordInput = page.getByLabel(/confirm password|επιβεβαίωση κωδικού/i);
    this.submitButton = page.getByRole('button', { name: /register|εγγραφή/i });
    this.switchToLoginButton = page.getByRole('button', { name: /already have an account|έχετε ήδη λογαριασμό/i });
    this.errorMessage = page.locator('.login-error, [data-testid="login-error"]');
  }

  async goto() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded', timeout: 60000 });
    const registerBtn = this.page.getByRole('button', { name: /need an account|δεν έχετε λογαριασμό/i });
    if (await registerBtn.isVisible()) {
      await registerBtn.click();
    }
  }

  async expectLoaded() {
    await expect(this.heading).toContainText(/create administrator account|δημιουργία λογαριασμού διαχειριστή/i);
  }

  async selectCreateOrganization() {
    await this.createOrgButton.click();
  }

  async selectJoinOrganization() {
    await this.joinOrgButton.click();
  }

  async fillName(name: string) {
    await this.nameInput.fill(name);
  }

  async fillEmail(email: string) {
    await this.emailInput.fill(email);
  }

  async fillPhone(phone: string) {
    await this.phoneInput.fill(phone);
  }

  async fillOrgName(name: string) {
    await this.orgNameInput.fill(name);
  }

  async fillJoinCode(code: string) {
    await this.joinCodeInput.fill(code);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async fillConfirmPassword(password: string) {
    await this.confirmPasswordInput.fill(password);
  }

  async submit() {
    await this.submitButton.click();
  }

  async expectError() {
    await expect(this.errorMessage).toBeVisible();
  }

  async expectNoError() {
    await expect(this.errorMessage).not.toBeVisible();
  }
}
