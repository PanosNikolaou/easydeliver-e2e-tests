# EasyDeliver E2E Test Suite

Playwright automation tests targeting the production EasyDeliver instance at **https://edeliver.store/**.

## Structure

```
easydeliver-e2e-tests/
├── tests/
│   ├── api/              # API contract & connectivity tests
│   │   ├── health.spec.ts
│   │   └── auth.spec.ts
│   └── smoke/            # UI smoke tests
│       └── dashboard.spec.ts
├── pages/                # Page Object Models
│   ├── LandingPage.ts
│   └── LoginPage.ts
├── fixtures/
│   └── test-fixtures.ts  # Playwright fixtures (auth, test data, API context)
├── playwright.config.ts  # Playwright config (baseURL: https://edeliver.store/)
├── package.json
├── .github/workflows/e2e.yml   # GitHub Actions CI
└── README.md
```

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

# Smoke tests only (UI)
npm run test:smoke

# API tests only
npm run test:api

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

## Notes

- These tests run against the **live production** environment — be careful with write/delete operations.
- The `authenticatedPage` fixture logs in via the demo account and injects the JWT into `localStorage`.
- All tests use the `https://edeliver.store/` base URL by default; override with `E2E_BASE_URL` for staging/other environments.
