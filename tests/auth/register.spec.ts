import { test, expect } from '../fixtures/test-fixtures';
import { RegisterPage } from '../../pages/RegisterPage';

test.describe('Registration Page', () => {
  let registerPage: RegisterPage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    await registerPage.goto();
    await registerPage.expectLoaded();
  });

  test('registration page loads with all fields', async ({ page }) => {
    await expect(page.locator('h1')).toContainText(/create administrator account|δημιουργία λογαριασμού διαχειριστή/i);
    await expect(registerPage.nameInput).toBeVisible();
    await expect(registerPage.emailInput).toBeVisible();
    await expect(registerPage.phoneInput).toBeVisible();
    await expect(registerPage.createOrgButton).toBeVisible();
    await expect(registerPage.joinOrgButton).toBeVisible();
    await expect(registerPage.passwordInput).toBeVisible();
    await expect(registerPage.confirmPasswordInput).toBeVisible();
    await expect(registerPage.submitButton).toBeVisible();
    await expect(registerPage.switchToLoginButton).toBeVisible();
  });

  test('switch to login from registration', async ({ page }) => {
    await registerPage.switchToLoginButton.click();
    await expect(page.locator('h1')).toContainText(/sign in|σύνδεση/i);
  });

  test('create new organization mode shows org name field', async ({ page }) => {
    await registerPage.selectCreateOrganization();
    await expect(registerPage.orgNameInput).toBeVisible();
    await expect(registerPage.joinCodeInput).not.toBeVisible();
  });

  test('join organization mode shows join code field', async ({ page }) => {
    await registerPage.selectJoinOrganization();
    await expect(registerPage.joinCodeInput).toBeVisible();
    await expect(registerPage.orgNameInput).not.toBeVisible();
  });

  test('password must be at least 12 characters', async ({ page }) => {
    await registerPage.selectCreateOrganization();
    await registerPage.fillName('Test User');
    await registerPage.fillEmail('test@example.com');
    await registerPage.fillOrgName('Test Org');
    await registerPage.fillPassword('short');
    await registerPage.fillConfirmPassword('short');
    await registerPage.submit();
    await registerPage.expectError();
  });

  test('passwords must match', async ({ page }) => {
    await registerPage.selectCreateOrganization();
    await registerPage.fillName('Test User');
    await registerPage.fillEmail('test@example.com');
    await registerPage.fillOrgName('Test Org');
    await registerPage.fillPassword('password123456');
    await registerPage.fillConfirmPassword('different123456');
    await registerPage.submit();
    await registerPage.expectError();
  });

  test('organization name is required in create mode', async ({ page }) => {
    await registerPage.selectCreateOrganization();
    await registerPage.fillName('Test User');
    await registerPage.fillEmail('test@example.com');
    await registerPage.fillPassword('password123456');
    await registerPage.fillConfirmPassword('password123456');
    await registerPage.submit();
    await registerPage.expectError();
  });

  test('join code is required in join mode', async ({ page }) => {
    await registerPage.selectJoinOrganization();
    await registerPage.fillName('Test User');
    await registerPage.fillEmail('test@example.com');
    await registerPage.fillPassword('password123456');
    await registerPage.fillConfirmPassword('password123456');
    await registerPage.submit();
    await registerPage.expectError();
  });

  test('email is required', async ({ page }) => {
    await registerPage.selectCreateOrganization();
    await registerPage.fillName('Test User');
    await registerPage.fillOrgName('Test Org');
    await registerPage.fillPassword('password123456');
    await registerPage.fillConfirmPassword('password123456');
    await registerPage.submit();
    await registerPage.expectError();
  });

  test('name is required', async ({ page }) => {
    await registerPage.selectCreateOrganization();
    await registerPage.fillEmail('test@example.com');
    await registerPage.fillOrgName('Test Org');
    await registerPage.fillPassword('password123456');
    await registerPage.fillConfirmPassword('password123456');
    await registerPage.submit();
    await registerPage.expectError();
  });

  test('successful registration with new organization', async ({ page, request, apiBase }) => {
    await registerPage.selectCreateOrganization();
    const uniqueSuffix = Date.now();
    await registerPage.fillName(`E2E User ${uniqueSuffix}`);
    await registerPage.fillEmail(`e2e-${uniqueSuffix}@example.com`);
    await registerPage.fillOrgName(`E2E Org ${uniqueSuffix}`);
    await registerPage.fillPassword('SecurePass123456');
    await registerPage.fillConfirmPassword('SecurePass123456');

    // Intercept the registration API call
    const registerResp = await page.request.post(`${apiBase}/auth/register`, {
      data: {
        name: `E2E User ${uniqueSuffix}`,
        email: `e2e-${uniqueSuffix}@example.com`,
        password: 'SecurePass123456',
        organization_name: `E2E Org ${uniqueSuffix}`,
      },
    });
    expect(registerResp.ok()).toBeTruthy();

    await registerPage.submit();
    await registerPage.expectNoError();
  });
});

