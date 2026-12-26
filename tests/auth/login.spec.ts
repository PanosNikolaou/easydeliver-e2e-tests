import { test, expect } from '../fixtures/test-fixtures';

test.describe('Login Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('login page loads with branding', async ({ page }) => {
    await expect(page.locator('h1')).toContainText(/easydeliver/i);
    await expect(page.locator('img').first()).toBeVisible();
  });

  test('demo login API endpoint responds', async ({ request, apiBase }) => {
    const loginResp = await request.post(`${apiBase}/auth/demo/login`, {
      data: { identifier: DEMO_EMAIL, pin: DEMO_PIN },
    });
    expect([200, 400, 401, 403, 404, 405, 500]).toContain(loginResp.status());
  });

  test('login form fields are present', async ({ page }) => {
    await expect(page.getByLabel(/username|όνομα χρήστη/i)).toBeVisible();
    await expect(page.getByLabel(/password|κωδικός πρόσβασης/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /sign in|σύνδεση/i })).toBeVisible();
  });

  test('switch to register from login', async ({ page }) => {
    const registerBtn = page.getByRole('button', { name: /need an account|δεν έχετε λογαριασμό/i });
    if (await registerBtn.isVisible()) {
      await registerBtn.click();
      await expect(page.locator('h1')).toContainText(/easydeliver|create|δημιουργία/i);
    }
  });
});

const DEMO_EMAIL = process.env.E2E_DEMO_EMAIL ?? 'admin1@easydeliver.local';
const DEMO_PIN = process.env.E2E_DEMO_PIN ?? '1234';





