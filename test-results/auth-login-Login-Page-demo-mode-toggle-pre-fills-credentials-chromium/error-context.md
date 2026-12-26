# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth\login.spec.ts >> Login Page >> demo mode toggle pre-fills credentials
- Location: tests\auth\login.spec.ts:21:3

# Error details

```
TimeoutError: locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for getByLabel(/demo mode/i)
    - locator resolved to <input type="checkbox"/>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    56 × waiting for element to be visible, enabled and stable
       - element is not enabled
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - complementary "Inspirational delivery quotes" [ref=e4]:
    - generic [ref=e5]: EasyDeliver
    - generic [ref=e7]:
      - generic [ref=e8]: Κάθε διαδρομή μετράει
      - blockquote [ref=e9]: Κάθε στάση είναι μια υπόσχεση που φτάνει στον προορισμό της.
      - paragraph [ref=e10]: Η καλύτερη διαδρομή δεν είναι μόνο πιο γρήγορη — είναι πιο αξιόπιστη.
    - generic [ref=e11]:
      - generic [ref=e12]: Έξυπνος προγραμματισμός
      - generic [ref=e13]: Αξιόπιστες παραδόσεις
  - generic [ref=e14]:
    - generic "Demo mode is not enabled on this server" [ref=e16]:
      - checkbox "Demo mode" [disabled] [ref=e17]
      - generic [ref=e18]: Demo mode
    - heading "EasyDeliver Last Mile Delivery Platform" [level=1] [ref=e19]
    - paragraph [ref=e20]: Ασφαλής σύνδεση παραγωγής
    - generic [ref=e21]:
      - generic [ref=e22]: Όνομα χρήστη
      - textbox "Όνομα χρήστη" [required] [ref=e23]:
        - /placeholder: admin
    - generic [ref=e24]:
      - generic [ref=e25]: Κωδικός πρόσβασης
      - textbox "Κωδικός πρόσβασης" [required] [ref=e26]:
        - /placeholder: ••••••••••••
    - button "Σύνδεση" [ref=e27] [cursor=pointer]
    - button "Δεν έχετε λογαριασμό; Εγγραφή" [ref=e28] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '../fixtures/test-fixtures';
  2  | import { LoginPage } from '../../pages/LoginPage';
  3  | 
  4  | test.describe('Login Page', () => {
  5  |   let loginPage: LoginPage;
  6  | 
  7  |   test.beforeEach(async ({ page }) => {
  8  |     loginPage = new LoginPage(page);
  9  |     await loginPage.goto();
  10 |   });
  11 | 
  12 |   test('login page loads with demo mode toggle', async ({ page }) => {
  13 |     await expect(page.locator('h1')).toContainText(/sign in|σύνδεση|easydeliver/i);
  14 |     await expect(loginPage.usernameInput).toBeVisible();
  15 |     await expect(loginPage.passwordInput).toBeVisible();
  16 |     await expect(loginPage.submitButton).toBeVisible();
  17 |     await expect(loginPage.demoToggle).toBeVisible();
  18 |     await expect(loginPage.switchToLoginButton.or(page.getByRole('button', { name: /need an account|δεν έχετε λογαριασμό/i }))).toBeVisible();
  19 |   });
  20 | 
  21 |   test('demo mode toggle pre-fills credentials', async ({ page }) => {
> 22 |     await loginPage.demoToggle.click();
     |                                ^ TimeoutError: locator.click: Timeout 30000ms exceeded.
  23 |     await expect(loginPage.usernameInput).toHaveValue('admin');
  24 |     await expect(loginPage.pinInput).toBeVisible();
  25 |   });
  26 | 
  27 |   test('demo login succeeds and redirects to dashboard', async ({ page, request, apiBase }) => {
  28 |     await loginPage.demoToggle.click();
  29 | 
  30 |     // Verify via API first
  31 |     const loginResp = await request.post(`${apiBase}/auth/admin/login`, {
  32 |       data: { identifier: 'admin1@easydeliver.local', pin: '1234' },
  33 |     });
  34 |     expect(loginResp.ok()).toBeTruthy();
  35 | 
  36 |     // Then UI login
  37 |     await loginPage.loginWithPin('1234');
  38 |     await expect(page).toHaveURL(/\/dashboard/);
  39 |     await expect(page.locator('h1')).toContainText(/dashboard|overview|πίνακας ελέγχου/i);
  40 |   });
  41 | 
  42 |   test('production login with username and password', async ({ page }) => {
  43 |     // Demo mode off by default, should show password field
  44 |     await expect(loginPage.passwordInput).toBeVisible();
  45 |     await expect(loginPage.pinInput).not.toBeVisible();
  46 | 
  47 |     await loginPage.usernameInput.fill('admin');
  48 |     await loginPage.passwordInput.fill('wrongpassword');
  49 |     await loginPage.submitButton.click();
  50 |     // Should show error for invalid credentials
  51 |     await loginPage.expectError();
  52 |   });
  53 | 
  54 |   test('2FA code field appears when required', async ({ page }) => {
  55 |     await loginPage.usernameInput.fill('admin');
  56 |     await loginPage.passwordInput.fill('password123456');
  57 |     await loginPage.submitButton.click();
  58 |     // If 2FA is required, the TOTP field should appear
  59 |     const totpField = page.getByLabel(/2fa code|κωδικός 2FA/i);
  60 |     if (await totpField.isVisible()) {
  61 |       await expect(totpField).toBeVisible();
  62 |     }
  63 |   });
  64 | 
  65 |   test('empty credentials show error', async ({ page }) => {
  66 |     await loginPage.submitButton.click();
  67 |     await loginPage.expectError();
  68 |   });
  69 | 
  70 |   test('empty username shows validation error', async ({ page }) => {
  71 |     await loginPage.passwordInput.fill('password123456');
  72 |     await loginPage.submitButton.click();
  73 |     await loginPage.expectError();
  74 |   });
  75 | 
  76 |   test('empty password shows validation error', async ({ page }) => {
  77 |     await loginPage.usernameInput.fill('admin');
  78 |     await loginPage.submitButton.click();
  79 |     await loginPage.expectError();
  80 |   });
  81 | 
  82 |   test('switch to register from login', async ({ page }) => {
  83 |     const registerBtn = page.getByRole('button', { name: /need an account|δεν έχετε λογαριασμό/i });
  84 |     if (await registerBtn.isVisible()) {
  85 |       await registerBtn.click();
  86 |       await expect(page.locator('h1')).toContainText(/create administrator account|δημιουργία λογαριασμού διαχειριστή/i);
  87 |     }
  88 |   });
  89 | 
  90 |   test('login page has correct branding', async ({ page }) => {
  91 |     await expect(page.locator('img[alt*="EasyDeliver" i], .landing-logo, .login-logo')).toBeVisible();
  92 |     await expect(page.locator('h1')).toContainText(/easydeliver|sign in|σύνδεση/i);
  93 |   });
  94 | });
  95 | 
  96 | 
```