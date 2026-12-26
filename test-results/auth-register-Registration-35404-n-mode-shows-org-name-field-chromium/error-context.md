# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth\register.spec.ts >> Registration Page >> create new organization mode shows org name field
- Location: tests\auth\register.spec.ts:31:3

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
    - heading "EasyDeliver Last Mile Delivery Platform" [level=1] [ref=e15]
    - paragraph [ref=e16]: Δημιουργία λογαριασμού διαχειριστή
    - generic [ref=e17]:
      - generic [ref=e18]: Ονοματεπώνυμο
      - textbox "Ονοματεπώνυμο" [required] [ref=e19]:
        - /placeholder: Maria Papadopoulou
    - generic [ref=e20]:
      - generic [ref=e21]: Email
      - textbox "Email" [required] [ref=e22]:
        - /placeholder: name@company.com
    - generic [ref=e23]:
      - generic [ref=e24]: Τηλέφωνο (προαιρετικό)
      - textbox "Τηλέφωνο (προαιρετικό)" [ref=e25]:
        - /placeholder: "6900000000"
    - group "Εγγραφή σε οργανισμό" [ref=e26]:
      - button "Νέος οργανισμός" [pressed] [ref=e27] [cursor=pointer]
      - button "Συμμετοχή με κωδικό" [ref=e28] [cursor=pointer]
    - generic [ref=e29]:
      - generic [ref=e30]: Όνομα οργανισμού
      - textbox "Όνομα οργανισμού" [required] [ref=e31]:
        - /placeholder: π.χ. Acme Logistics
    - generic [ref=e32]:
      - generic [ref=e33]: Κωδικός πρόσβασης
      - textbox "Κωδικός πρόσβασης" [required] [ref=e34]:
        - /placeholder: Τουλάχιστον 12 χαρακτήρες
    - generic [ref=e35]:
      - generic [ref=e36]: Επιβεβαίωση κωδικού πρόσβασης
      - textbox "Επιβεβαίωση κωδικού πρόσβασης" [required] [ref=e37]:
        - /placeholder: Επαναλάβετε τον κωδικό
    - button "Εγγραφή" [ref=e38] [cursor=pointer]
    - button "Έχετε ήδη λογαριασμό; Σύνδεση" [ref=e39] [cursor=pointer]
```

# Test source

```ts
  1  | import { type Page, type Locator } from '@playwright/test';
  2  | 
  3  | export class RegisterPage {
  4  |   readonly page: Page;
  5  |   readonly heading: Locator;
  6  |   readonly nameInput: Locator;
  7  |   readonly emailInput: Locator;
  8  |   readonly phoneInput: Locator;
  9  |   readonly createOrgButton: Locator;
  10 |   readonly joinOrgButton: Locator;
  11 |   readonly orgNameInput: Locator;
  12 |   readonly joinCodeInput: Locator;
  13 |   readonly passwordInput: Locator;
  14 |   readonly confirmPasswordInput: Locator;
  15 |   readonly submitButton: Locator;
  16 |   readonly switchToLoginButton: Locator;
  17 |   readonly errorMessage: Locator;
  18 | 
  19 |   constructor(page: Page) {
  20 |     this.page = page;
  21 |     this.heading = page.locator('h1');
  22 |     this.nameInput = page.getByLabel(/full name|ονοματεπώνυμο/i);
  23 |     this.emailInput = page.getByLabel(/email/i);
  24 |     this.phoneInput = page.getByLabel(/phone|τηλέφωνο/i);
  25 |     this.createOrgButton = page.getByRole('button', { name: /new organization|νέος οργανισμός/i });
  26 |     this.joinOrgButton = page.getByRole('button', { name: /join with code|συμμετοχή με κωδικό/i });
  27 |     this.orgNameInput = page.getByLabel(/organization name|όνομα οργανισμού/i);
  28 |     this.joinCodeInput = page.getByLabel(/organization join code|κωδικός σύνδεσης οργανισμού/i);
  29 |     this.passwordInput = page.getByLabel(/password|κωδικός πρόσβασης/i).first();
  30 |     this.confirmPasswordInput = page.getByLabel(/confirm password|επιβεβαίωση κωδικού/i);
  31 |     this.submitButton = page.getByRole('button', { name: /register|εγγραφή/i });
  32 |     this.switchToLoginButton = page.getByRole('button', { name: /already have an account|έχετε ήδη λογαριασμό/i });
  33 |     this.errorMessage = page.locator('.login-error, [data-testid="login-error"]');
  34 |   }
  35 | 
  36 |   async goto() {
  37 |     await this.page.goto('/');
  38 |     // Switch to register mode if on login
  39 |     const registerBtn = this.page.getByRole('button', { name: /need an account|δεν έχετε λογαριασμό/i });
  40 |     if (await registerBtn.isVisible()) {
  41 |       await registerBtn.click();
  42 |     }
  43 |   }
  44 | 
  45 |   async expectLoaded() {
> 46 |     await expect(this.heading).toContainText(/create administrator account|δημιουργία λογαριασμού διαχειριστή/i);
     |     ^ ReferenceError: expect is not defined
  47 |   }
  48 | 
  49 |   async selectCreateOrganization() {
  50 |     await this.createOrgButton.click();
  51 |   }
  52 | 
  53 |   async selectJoinOrganization() {
  54 |     await this.joinOrgButton.click();
  55 |   }
  56 | 
  57 |   async fillName(name: string) {
  58 |     await this.nameInput.fill(name);
  59 |   }
  60 | 
  61 |   async fillEmail(email: string) {
  62 |     await this.emailInput.fill(email);
  63 |   }
  64 | 
  65 |   async fillPhone(phone: string) {
  66 |     await this.phoneInput.fill(phone);
  67 |   }
  68 | 
  69 |   async fillOrgName(name: string) {
  70 |     await this.orgNameInput.fill(name);
  71 |   }
  72 | 
  73 |   async fillJoinCode(code: string) {
  74 |     await this.joinCodeInput.fill(code);
  75 |   }
  76 | 
  77 |   async fillPassword(password: string) {
  78 |     await this.passwordInput.fill(password);
  79 |   }
  80 | 
  81 |   async fillConfirmPassword(password: string) {
  82 |     await this.confirmPasswordInput.fill(password);
  83 |   }
  84 | 
  85 |   async submit() {
  86 |     await this.submitButton.click();
  87 |   }
  88 | 
  89 |   async expectError() {
  90 |     await expect(this.errorMessage).toBeVisible();
  91 |   }
  92 | 
  93 |   async expectNoError() {
  94 |     await expect(this.errorMessage).not.toBeVisible();
  95 |   }
  96 | }
  97 | 
```