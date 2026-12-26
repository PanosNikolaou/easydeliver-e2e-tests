# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\health.spec.ts >> API Health & Connectivity >> API metadata endpoint returns version and features
- Location: tests\api\health.spec.ts:11:3

# Error details

```
SyntaxError: Unexpected token '<', "<!doctype "... is not valid JSON
```

# Test source

```ts
  1  | import { test, expect } from '../fixtures/test-fixtures';
  2  | 
  3  | test.describe('API Health & Connectivity', () => {
  4  |   test('health endpoint returns ok', async ({ request, apiBase }) => {
  5  |     const response = await request.get('/health');
  6  |     expect(response.ok()).toBeTruthy();
  7  |     const body = await response.json();
  8  |     expect(body.status).toBe('ok');
  9  |   });
  10 | 
  11 |   test('API metadata endpoint returns version and features', async ({ request, apiBase }) => {
  12 |     const response = await request.get('/');
  13 |     expect(response.ok()).toBeTruthy();
> 14 |     const body = await response.json();
     |                  ^ SyntaxError: Unexpected token '<', "<!doctype "... is not valid JSON
  15 |     expect(body.version).toBeDefined();
  16 |     expect(Array.isArray(body.features)).toBeTruthy();
  17 |   });
  18 | 
  19 |   test('OpenAPI schema is accessible', async ({ request, apiBase }) => {
  20 |     const response = await request.get('/openapi.json');
  21 |     expect(response.ok()).toBeTruthy();
  22 |     const body = await response.json();
  23 |     expect(body.openapi).toBeDefined();
  24 |     expect(body.paths).toBeDefined();
  25 |   });
  26 | 
  27 |   test('drivers endpoint returns list', async ({ request, apiBase }) => {
  28 |     const response = await request.get('/drivers');
  29 |     expect(response.ok()).toBeTruthy();
  30 |   });
  31 | 
  32 |   test('vehicles endpoint returns list', async ({ request, apiBase }) => {
  33 |     const response = await request.get('/fleet/vehicles');
  34 |     expect(response.ok()).toBeTruthy();
  35 |   });
  36 | 
  37 |   test('products endpoint returns list', async ({ request, apiBase }) => {
  38 |     const response = await request.get('/products');
  39 |     expect(response.ok()).toBeTruthy();
  40 |   });
  41 | 
  42 |   test('customers endpoint returns list', async ({ request, apiBase }) => {
  43 |     const response = await request.get('/customers');
  44 |     expect(response.ok()).toBeTruthy();
  45 |   });
  46 | 
  47 |   test('dashboard stats endpoint returns metrics', async ({ request, apiBase }) => {
  48 |     const response = await request.get('/dashboard/stats');
  49 |     expect(response.ok()).toBeTruthy();
  50 |   });
  51 | 
  52 |   test('analytics endpoint returns metrics', async ({ request, apiBase }) => {
  53 |     const response = await request.get('/analytics');
  54 |     expect(response.ok()).toBeTruthy();
  55 |   });
  56 | });
  57 | 
  58 | 
```