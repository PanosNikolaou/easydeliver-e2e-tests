# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\auth.spec.ts >> Authentication (Demo Mode) >> demo login succeeds and redirects to dashboard
- Location: tests\api\auth.spec.ts:4:3

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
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
  3  | test.describe('Authentication (Demo Mode)', () => {
  4  |   test('demo login succeeds and redirects to dashboard', async ({ page, apiBase }) => {
  5  |     await page.goto('/');
  6  | 
  7  |     const loginResp = await page.request.post(`${apiBase}/auth/admin/login`, {
  8  |       data: {
  9  |         identifier: 'admin1@easydeliver.local',
  10 |         pin: '1234',
  11 |       },
  12 |     });
> 13 |     expect(loginResp.ok()).toBeTruthy();
     |                            ^ Error: expect(received).toBeTruthy()
  14 | 
  15 |     const body = await loginResp.json();
  16 |     const token = body.access_token || body.token;
  17 |     expect(token).toBeTruthy();
  18 | 
  19 |     await page.evaluate((t: string) => {
  20 |       localStorage.setItem('easydeliver.token', t);
  21 |     }, token);
  22 |     await page.reload({ waitUntil: 'domcontentloaded' });
  23 | 
  24 |     await expect(page).toHaveURL(/\/dashboard/);
  25 |     await expect(page.locator('h1')).toContainText(/dashboard|overview/i);
  26 |   });
  27 | 
  28 |   test('login page is accessible', async ({ page }) => {
  29 |     await page.goto('/');
  30 |     await expect(page).toHaveTitle(/easydeliver/i);
  31 |     await expect(page.locator('h1')).toContainText(/easydeliver/i);
  32 |   });
  33 | });
  34 | 
  35 | 
```