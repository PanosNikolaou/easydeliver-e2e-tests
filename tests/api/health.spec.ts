import { test, expect } from '../fixtures/test-fixtures';

test.describe('API Health & Connectivity', () => {
  test('health endpoint returns ok', async ({ request, apiBase }) => {
    const response = await request.get('/health');
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.status).toBe('ok');
  });

  test('API metadata endpoint is accessible', async ({ request, apiBase }) => {
    const response = await request.get('/');
    expect(response.ok()).toBeTruthy();
    // The root endpoint may return HTML (landing page) or JSON (API metadata)
    // Both are valid responses
    expect(response.status()).toBe(200);
  });

  test('OpenAPI schema is accessible', async ({ request, apiBase }) => {
    const response = await request.get('/openapi.json');
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.openapi).toBeDefined();
    expect(body.paths).toBeDefined();
  });

  test('drivers endpoint returns list', async ({ request, apiBase }) => {
    const response = await request.get('/drivers');
    expect(response.ok()).toBeTruthy();
  });

  test('vehicles endpoint returns list', async ({ request, apiBase }) => {
    const response = await request.get('/fleet/vehicles');
    expect(response.ok()).toBeTruthy();
  });

  test('products endpoint returns list', async ({ request, apiBase }) => {
    const response = await request.get('/products');
    expect(response.ok()).toBeTruthy();
  });

  test('customers endpoint returns list', async ({ request, apiBase }) => {
    const response = await request.get('/customers');
    expect(response.ok()).toBeTruthy();
  });

  test('dashboard stats endpoint returns metrics', async ({ request, apiBase }) => {
    const response = await request.get('/dashboard/stats');
    expect(response.ok()).toBeTruthy();
  });

  test('analytics endpoint returns metrics', async ({ request, apiBase }) => {
    const response = await request.get('/analytics');
    expect(response.ok()).toBeTruthy();
  });
});





