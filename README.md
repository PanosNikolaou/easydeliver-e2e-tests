# EasyDeliver E2E Test Suite

Playwright automation tests targeting the production EasyDeliver instance at **https://edeliver.store/**.

## Structure

```
easydeliver-e2e-tests/
├── tests/
│   ├── api/              # API contract & connectivity tests
│   │   ├── health.spec.ts        # Health check, OpenAPI, all GET endpoints
│   │   └── auth.spec.ts          # Login flow, demo mode, 2FA, errors
│   ├── auth/               # Authentication page tests
│   │   ├── login.spec.ts         # Login page UI & validation
│   │   └── register.spec.ts      # Registration page UI & validation
│   └── ui/                 # UI page tests (post-login)
│       ├── dashboard.spec.ts     # Dashboard, sidebar nav, stats
│       ├── customers.spec.ts     # Customers page
│       ├── deliveries.spec.ts    # Deliveries page
│       ├── routes.spec.ts        # Routes page
│       ├── drivers.spec.ts       # Drivers page
│       ├── fleet.spec.ts         # Fleet/Vehicles page
│       ├── products.spec.ts      # Products page
│       ├── settings.spec.ts      # Settings page (all categories)
│       ├── organization.spec.ts  # Organization page
│       └── delivery-plans.spec.ts # Delivery plans page
├── pages/                  # Page Object Models
│   ├── LandingPage.ts
│   ├── LoginPage.ts
│   ├── RegisterPage.ts
│   ├── DashboardPage.ts
│   ├── CustomersPage.ts
│   ├── DeliveriesPage.ts
│   ├── RoutesPage.ts
│   ├── DriversPage.ts
│   ├── FleetPage.ts
│   ├── ProductsPage.ts
│   ├── SettingsPage.ts
│   ├── OrganizationPage.ts
│   └── DeliveryPlansPage.ts
├── fixtures/
│   └── test-fixtures.ts    # Playwright fixtures (auth, test data, API context)
├── playwright.config.ts    # Playwright config (baseURL: https://edeliver.store/)
├── package.json
├── .github/workflows/e2e.yml   # GitHub Actions CI
└── README.md
```

## Test Coverage

### Authentication (`tests/auth/`)
| Test | What it covers |
|------|---------------|
| Login page loads | Demo toggle, username/password/pin fields, branding |
| Demo mode toggle | Pre-fills `admin` / `1234` |
| Demo login succeeds | API login + UI redirect to dashboard |
| Production login | Username + password validation |
| 2FA code field | Appears when 2FA is required |
| Empty credentials | Validation errors |
| Empty username/password | Individual field validation |
| Switch to register | Navigation from login to register |

### Registration (`tests/auth/`)
| Test | What it covers |
|------|---------------|
| Page loads | All form fields visible |
| Switch to login | Navigation from register to login |
| Create org mode | Org name field shown, join code hidden |
| Join org mode | Join code field shown, org name hidden |
| Password min length | 12-char minimum enforced |
| Passwords match | Confirm password validation |
| Org name required | Create mode validation |
| Join code required | Join mode validation |
| Email required | Field validation |
| Name required | Field validation |
| Successful registration | API + UI redirect |

### UI Pages (`tests/ui/`)
| Test | What it covers |
|------|---------------|
| Dashboard | Heading, stat cards, all sidebar nav items, demo banner, sidebar collapse |
| Customers | Nav access, heading, table, search |
| Deliveries | Nav access, heading, table |
| Routes | Nav access, heading, table, optimize button |
| Drivers | Nav access, heading, table, create button |
| Fleet | Nav access, heading, table, create button |
| Products | Nav access, heading, table, create button |
| Settings | Nav access, heading, all 6 category tabs (General, Mobile, Customer, AI, Integrations, EU) |
| Organization | Nav access, heading, users list, create user button |
| Delivery Plans | Nav access, heading, table, create button |

## Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd easydeliver-e2e-tests

# Install dependencies
npm ci

# Install Playwright browsers
npx playwright install --with-deps chromium
```

## Configuration

Set these environment variables (or GitHub Secrets for CI):

| Variable | Default | Description |
|----------|---------|-------------|
| `E2E_BASE_URL` | `https://edeliver.store/` | Production base URL |
| `E2E_API_BASE` | `https://edeliver.store/api/v1` | API base URL |
| `E2E_DEMO_EMAIL` | `admin1@easydeliver.local` | Demo admin email |
| `E2E_DEMO_PIN` | `1234` | Demo admin PIN |

## Run Tests

```bash
# All tests
npm test

# Authentication tests only
npx playwright test tests/auth

# UI page tests only
npx playwright test tests/ui

# API tests only
npx playwright test tests/api

# Smoke tests (dashboard UI)
npx playwright test tests/smoke

# Headed mode (see browser)
npm run test:headed

# Debug mode
npm run test:debug

# UI mode
npm run test:ui

# View HTML report
npm run report
```

## CI

GitHub Actions runs on every push/PR to `main`:
1. Checks out code
2. Installs Node.js + dependencies
3. Installs Chromium with system deps
4. Runs Playwright tests against `https://edeliver.store/`
5. Uploads HTML report and traces on failure

## GitHub Secrets

Add these in repo → Settings → Secrets and variables → Actions:

| Secret | Value |
|--------|-------|
| `E2E_DEMO_EMAIL` | Your demo admin email |
| `E2E_DEMO_PIN` | Your demo admin PIN |

## Notes

- These tests run against the **live production** environment — be careful with write/delete operations.
- The `authenticatedPage` fixture logs in via the demo account and injects the JWT into `localStorage`.
- All tests use the `https://edeliver.store/` base URL by default; override with `E2E_BASE_URL` for staging/other environments.
- Tests are bilingual (Greek/English) to match the EasyDeliver UI.
