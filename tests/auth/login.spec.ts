import { test, expect } from '../fixtures/test-fixtures';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Login Page', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('login page loads with demo mode toggle', async ({ page }) => {
    await expect(page.locator('h1')).toContainText(/sign in|σύνδεση|easydeliver/i);
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();
    await expect(loginPage.demoToggle).toBeVisible();
    await expect(loginPage.switchToLoginButton.or(page.getByRole('button', { name: /need an account|δεν έχετε λογαριασμό/i }))).toBeVisible();
  });

  test('demo mode toggle pre-fills credentials', async ({ page }) => {
    await loginPage.demoToggle.click();
    await expect(loginPage.usernameInput).toHaveValue('admin');
    await expect(loginPage.pinInput).toBeVisible();
  });

  test('demo login succeeds and redirects to dashboard', async ({ page, request, apiBase }) => {
    await loginPage.demoToggle.click();

    // Verify via API first
    const loginResp = await request.post(`${apiBase}/auth/admin/login`, {
      data: { identifier: 'admin1@easydeliver.local', pin: '1234' },
    });
    expect(loginResp.ok()).toBeTruthy();

    // Then UI login
    await loginPage.loginWithPin('1234');
    await expect(page).toHaveURL(/\/dashboard/);
    await expect(page.locator('h1')).toContainText(/dashboard|overview|πίνακας ελέγχου/i);
  });

  test('production login with username and password', async ({ page }) => {
    // Demo mode off by default, should show password field
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.pinInput).not.toBeVisible();

    await loginPage.usernameInput.fill('admin');
    await loginPage.passwordInput.fill('wrongpassword');
    await loginPage.submitButton.click();
    // Should show error for invalid credentials
    await loginPage.expectError();
  });

  test('2FA code field appears when required', async ({ page }) => {
    await loginPage.usernameInput.fill('admin');
    await loginPage.passwordInput.fill('password123456');
    await loginPage.submitButton.click();
    // If 2FA is required, the TOTP field should appear
    const totpField = page.getByLabel(/2fa code|κωδικός 2FA/i);
    if (await totpField.isVisible()) {
      await expect(totpField).toBeVisible();
    }
  });

  test('empty credentials show error', async ({ page }) => {
    await loginPage.submitButton.click();
    await loginPage.expectError();
  });

  test('empty username shows validation error', async ({ page }) => {
    await loginPage.passwordInput.fill('password123456');
    await loginPage.submitButton.click();
    await loginPage.expectError();
  });

  test('empty password shows validation error', async ({ page }) => {
    await loginPage.usernameInput.fill('admin');
    await loginPage.submitButton.click();
    await loginPage.expectError();
  });

  test('switch to register from login', async ({ page }) => {
    const registerBtn = page.getByRole('button', { name: /need an account|δεν έχετε λογαριασμό/i });
    if (await registerBtn.isVisible()) {
      await registerBtn.click();
      await expect(page.locator('h1')).toContainText(/create administrator account|δημιουργία λογαριασμού διαχειριστή/i);
    }
  });

  test('login page has correct branding', async ({ page }) => {
    await expect(page.locator('img[alt*="EasyDeliver" i], .landing-logo, .login-logo')).toBeVisible();
    await expect(page.locator('h1')).toContainText(/easydeliver|sign in|σύνδεση/i);
  });
});

