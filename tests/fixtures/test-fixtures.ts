import { test as base, type Page, type APIRequestContext } from '@playwright/test';
import process from 'node:process';

interface TestFixtures {
  authenticatedPage: Page;
  apiBase: string;
  requestContext: APIRequestContext;
  testData: {
    customer: { name: string; city: string; address: string; lat: number; lon: number };
    driver: { name: string; phone: string; color: string };
    vehicle: { name: string; registration: string; makeModel: string; type: string };
  };
}

const BASE_URL = process.env.E2E_BASE_URL ?? 'https://edeliver.store/';
const API_BASE = process.env.E2E_API_BASE ?? 'https://edeliver.store/api/v1';
const DEMO_EMAIL = process.env.E2E_DEMO_EMAIL ?? 'admin1@easydeliver.local';
const DEMO_PIN = process.env.E2E_DEMO_PIN ?? '1234';

export const test = base.extend<TestFixtures>({
  requestContext: async ({}, use) => {
    const context = await base.request.newContext({
      baseURL: API_BASE,
      extraHTTPHeaders: {
        Accept: 'application/json',
      },
    });
    await use(context);
    await context.dispose();
  },

  apiBase: async ({}, use) => {
    await use(API_BASE);
  },

  authenticatedPage: async ({ page, request }, use) => {
    await page.goto('/', { waitUntil: 'domcontentloaded', timeout: 60000 });

    // Login via demo API and inject token
    const loginResp = await request.post('/auth/demo/login', {
      data: { identifier: DEMO_EMAIL, pin: DEMO_PIN },
    });

    if (loginResp.ok()) {
      const body = await loginResp.json();
      const token = body.access_token || body.token;
      if (token) {
        await page.evaluate((t: string) => {
          localStorage.setItem('easydeliver.token', t);
          localStorage.setItem('easydeliver.locale', 'en');
        }, token);
        await page.reload({ waitUntil: 'domcontentloaded' });
      }
    }

    await use(page);
  },

  testData: async ({}, use) => {
    await use({
      customer: {
        name: 'E2E Test Customer ' + Date.now(),
        city: 'Athens',
        address: 'Test Street 123',
        lat: 37.9988,
        lon: 23.7701,
      },
      driver: {
        name: 'E2E Test Driver ' + Date.now(),
        phone: '6900000001',
        color: '#2878f0',
      },
      vehicle: {
        name: 'E2E Test Vehicle ' + Date.now(),
        registration: 'E2E-' + Date.now().toString().slice(-4),
        makeModel: 'Fiat Ducato',
        type: 'van',
      },
    });
  },
});

export { expect } from '@playwright/test';
