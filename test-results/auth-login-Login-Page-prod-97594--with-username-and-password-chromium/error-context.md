# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth\login.spec.ts >> Login Page >> production login with username and password
- Location: tests\auth\login.spec.ts:42:3

# Error details

```
ReferenceError: expect is not defined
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
        - text: admin
    - generic [ref=e24]:
      - generic [ref=e25]: Κωδικός πρόσβασης
      - textbox "Κωδικός πρόσβασης" [required] [ref=e26]:
        - /placeholder: ••••••••••••
        - text: wrongpassword
    - paragraph [ref=e27]: Invalid credentials
    - button "Σύνδεση" [ref=e28] [cursor=pointer]
    - button "Δεν έχετε λογαριασμό; Εγγραφή" [ref=e29] [cursor=pointer]
```

# Test source

```ts
  1  | import { type Page, type Locator } from '@playwright/test';
  2  | 
  3  | export class LoginPage {
  4  |   readonly page: Page;
  5  |   readonly usernameInput: Locator;
  6  |   readonly passwordInput: Locator;
  7  |   readonly pinInput: Locator;
  8  |   readonly submitButton: Locator;
  9  |   readonly errorMessage: Locator;
  10 |   readonly demoToggle: Locator;
  11 | 
  12 |   constructor(page: Page) {
  13 |     this.page = page;
  14 |     this.usernameInput = page.getByLabel(/username|όνομα χρήστη/i);
  15 |     this.passwordInput = page.getByLabel(/password|κωδικός πρόσβασης/i);
  16 |     this.pinInput = page.getByLabel(/pin/i);
  17 |     this.submitButton = page.getByRole('button', { name: /sign in|σύνδεση/i });
  18 |     this.errorMessage = page.locator('.login-error, [data-testid="login-error"]');
  19 |     this.demoToggle = page.getByLabel(/demo mode/i);
  20 |   }
  21 | 
  22 |   async goto() {
  23 |     await this.page.goto('/');
  24 |   }
  25 | 
  26 |   async login(username: string, password: string) {
  27 |     await this.usernameInput.fill(username);
  28 |     await this.passwordInput.fill(password);
  29 |     await this.submitButton.click();
  30 |   }
  31 | 
  32 |   async loginWithPin(pin: string) {
  33 |     await this.pinInput.fill(pin);
  34 |     await this.submitButton.click();
  35 |   }
  36 | 
  37 |   async expectError() {
> 38 |     await expect(this.errorMessage).toBeVisible();
     |     ^ ReferenceError: expect is not defined
  39 |   }
  40 | }
  41 | 
```