import { test, expect } from '../fixtures/test-fixtures';

test.describe('API Health & Connectivity', () => {
  test('health endpoint returns ok', async ({ request, apiBase }) => {
    const response = await request.get('/health');
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.status).toBe('ok');
  });

  test('API metadata endpoint returns version and features', async ({ request, apiBase }) => {
    const response = await request.get('/');
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.version).toBeDefined();
    expect(Array.isArray(body.features)).toBeTruthy();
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

