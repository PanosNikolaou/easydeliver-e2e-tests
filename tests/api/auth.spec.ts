import { test, expect } from '../fixtures/test-fixtures';

test.describe('Authentication (Demo Mode)', () => {
  test('demo login succeeds and redirects to dashboard', async ({ page, apiBase }) => {
    await page.goto('/');

    const loginResp = await page.request.post(`${apiBase}/auth/admin/login`, {
      data: {
        identifier: 'admin1@easydeliver.local',
        pin: '1234',
      },
    });
    expect(loginResp.ok()).toBeTruthy();

    const body = await loginResp.json();
    const token = body.access_token || body.token;
    expect(token).toBeTruthy();

    await page.evaluate((t: string) => {
      localStorage.setItem('easydeliver.token', t);
    }, token);
    await page.reload({ waitUntil: 'domcontentloaded' });

    await expect(page).toHaveURL(/\/dashboard/);
    await expect(page.locator('h1')).toContainText(/dashboard|overview/i);
  });

  test('login page is accessible', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/easydeliver/i);
    await expect(page.locator('h1')).toContainText(/easydeliver/i);
  });
});

