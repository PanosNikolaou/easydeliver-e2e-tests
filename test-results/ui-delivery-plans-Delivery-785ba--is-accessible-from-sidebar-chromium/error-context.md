# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\delivery-plans.spec.ts >> Delivery Plans Page (Authenticated) >> delivery plans page is accessible from sidebar
- Location: tests\ui\delivery-plans.spec.ts:14:3

# Error details

```
TimeoutError: locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: /plans|πλάνα/i })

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
  1  | import { type Page, type Locator } from '@playwright/test';
  2  | 
  3  | export class DashboardPage {
  4  |   readonly page: Page;
  5  |   readonly heading: Locator;
  6  |   readonly sidebarNav: Locator;
  7  |   readonly statCards: Locator;
  8  |   readonly demoBanner: Locator;
  9  | 
  10 |   constructor(page: Page) {
  11 |     this.page = page;
  12 |     this.heading = page.locator('h1');
  13 |     this.sidebarNav = page.locator('nav button, .nav-item');
  14 |     this.statCards = page.locator('[data-testid="stat-card"], .stat-card');
  15 |     this.demoBanner = page.locator('.demo-banner');
  16 |   }
  17 | 
  18 |   async expectLoaded() {
  19 |     await expect(this.heading).toContainText(/dashboard|overview|πίνακας ελέγχου/i);
  20 |   }
  21 | 
  22 |   async expectStatsVisible() {
  23 |     await expect(this.statCards.first()).toBeVisible();
  24 |   }
  25 | 
  26 |   async clickNavItem(text: string) {
> 27 |     await this.page.getByRole('button', { name: new RegExp(text, 'i') }).click();
     |                                                                          ^ TimeoutError: locator.click: Timeout 30000ms exceeded.
  28 |   }
  29 | 
  30 |   async expectNavItem(text: string) {
  31 |     await expect(this.page.getByRole('button', { name: new RegExp(text, 'i') })).toBeVisible();
  32 |   }
  33 | }
  34 | 
```