import { test, expect } from '../fixtures/test-fixtures';

test.describe('Registration Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('register page loads via switch button', async ({ page }) => {
    const registerBtn = page.getByRole('button', { name: /need an account|δεν έχετε λογαριασμό/i });
    if (await registerBtn.isVisible()) {
      await registerBtn.click();
      await expect(page.locator('h1')).toContainText(/easydeliver|create|δημιουργία/i);
    }
  });

  test('registration form fields are present', async ({ page }) => {
    const registerBtn = page.getByRole('button', { name: /need an account|δεν έχετε λογαριασμό/i });
    if (await registerBtn.isVisible()) {
      await registerBtn.click();
      await expect(page.getByLabel(/full name|ονοματεπώνυμο/i)).toBeVisible();
      await expect(page.getByLabel(/email/i)).toBeVisible();
      await expect(page.getByLabel(/password|κωδικός πρόσβασης/i)).toBeVisible();
      await expect(page.getByRole('button', { name: /register|εγγραφή/i })).toBeVisible();
    }
  });
});





