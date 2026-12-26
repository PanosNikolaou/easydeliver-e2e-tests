# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke\dashboard.spec.ts >> Dashboard UI (Smoke) >> navigation sidebar renders all main sections
- Location: tests\smoke\dashboard.spec.ts:14:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('nav button, .nav-item').first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('nav button, .nav-item').first() with timeout 15000ms
  - waiting for locator('nav button, .nav-item').first()

```

```yaml
- complementary "Inspirational delivery quotes":
  - text: EasyDeliver Κάθε διαδρομή μετράει
  - blockquote: Κάθε στάση είναι μια υπόσχεση που φτάνει στον προορισμό της.
  - paragraph: Η καλύτερη διαδρομή δεν είναι μόνο πιο γρήγορη — είναι πιο αξιόπιστη.
  - text: Έξυπνος προγραμματισμός Αξιόπιστες παραδόσεις
- checkbox "Demo mode" [disabled]
- text: Demo mode
- heading "EasyDeliver Last Mile Delivery Platform" [level=1]
- paragraph: Ασφαλής σύνδεση παραγωγής
- text: Όνομα χρήστη
- textbox "Όνομα χρήστη" [required]:
  - /placeholder: admin
- text: Κωδικός πρόσβασης
- textbox "Κωδικός πρόσβασης" [required]:
  - /placeholder: ••••••••••••
- button "Σύνδεση"
- button "Δεν έχετε λογαριασμό; Εγγραφή"
```

# Test source

```ts
  1  | import { test, expect } from '../fixtures/test-fixtures';
  2  | 
  3  | test.describe('Dashboard UI (Smoke)', () => {
  4  |   test('dashboard loads and shows stats', async ({ authenticatedPage }) => {
  5  |     const page = authenticatedPage;
  6  | 
  7  |     await expect(page).toHaveURL(/\/dashboard/);
  8  |     await expect(page.locator('h1')).toContainText(/dashboard|overview/i);
  9  | 
  10 |     const statCards = page.locator('[data-testid="stat-card"], .stat-card');
  11 |     await expect(statCards.first()).toBeVisible();
  12 |   });
  13 | 
  14 |   test('navigation sidebar renders all main sections', async ({ authenticatedPage }) => {
  15 |     const page = authenticatedPage;
  16 | 
  17 |     const navItems = page.locator('nav button, .nav-item');
> 18 |     await expect(navItems.first()).toBeVisible();
     |                                    ^ Error: expect(locator).toBeVisible() failed
  19 | 
  20 |     const expectedSections = ['dashboard', 'customers', 'drivers', 'routes', 'deliveries'];
  21 |     for (const section of expectedSections) {
  22 |       await expect(page.locator(`[data-nav="${section}"], .nav-item:has-text("${section}")`)).toBeVisible();
  23 |     }
  24 |   });
  25 | 
  26 |   test('customers page is accessible', async ({ authenticatedPage }) => {
  27 |     const page = authenticatedPage;
  28 | 
  29 |     await page.click('text=Customers, text=Πελάτες');
  30 |     await expect(page).toHaveURL(/\/customers/);
  31 |     await expect(page.locator('h1')).toContainText(/customers|πελάτες/i);
  32 |   });
  33 | 
  34 |   test('drivers page is accessible', async ({ authenticatedPage }) => {
  35 |     const page = authenticatedPage;
  36 | 
  37 |     await page.click('text=Drivers, text=Οδηγοί');
  38 |     await expect(page).toHaveURL(/\/drivers/);
  39 |     await expect(page.locator('h1')).toContainText(/drivers|οδηγοί/i);
  40 |   });
  41 | });
  42 | 
  43 | 
```