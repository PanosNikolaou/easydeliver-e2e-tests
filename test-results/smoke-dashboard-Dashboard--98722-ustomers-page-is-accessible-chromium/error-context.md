# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke\dashboard.spec.ts >> Dashboard UI (Smoke) >> customers page is accessible
- Location: tests\smoke\dashboard.spec.ts:26:3

# Error details

```
TimeoutError: page.click: Timeout 30000ms exceeded.
Call log:
  - waiting for locator('text=Customers, text=Πελάτες')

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
  18 |     await expect(navItems.first()).toBeVisible();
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
> 29 |     await page.click('text=Customers, text=Πελάτες');
     |                ^ TimeoutError: page.click: Timeout 30000ms exceeded.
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