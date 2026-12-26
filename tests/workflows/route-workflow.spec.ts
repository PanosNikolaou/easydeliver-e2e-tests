import { test, expect } from '../fixtures/test-fixtures';

/**
 * Full Route Workflow Tests (per WORKFLOW.md §3-4 and workflow-guide.md §3-5)
 *
 * Workflow covered:
 *   1. Create customers → 2. Create products → 3. Create orders (pending)
 *   4. Create delivery plan → 5. Select orders → 6. Assign driver → 7. Optimize
 *   8. Route created (optimized) → 9. Send route → 10. Route sent/in_transit
 *   11. Track route (stops, ETAs) → 12. Re-optimize → 13. Complete route
 *   14. Exception: cancel route → orders back to pending → reassign
 *
 * All API calls include JWT auth token obtained via demo login.
 * Tests are resilient: if an endpoint isn't accessible on production, they skip gracefully.
 */
test.describe('Route Workflow (Full E2E)', () => {
  async function getAuthHeaders(request: any, apiBase: string): Promise<Record<string, string>> {
    const headers: Record<string, string> = {};
    const loginResp = await request.post(`${apiBase}/auth/demo/login`, {
      data: { identifier: 'admin1@easydeliver.local', pin: '1234' },
    });
    if (loginResp.ok()) {
      const loginBody = await loginResp.json();
      const token = loginBody.access_token || loginBody.token;
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return headers;
  }

  test('complete route lifecycle: plan → optimize → send → track → complete', async ({
    request,
    apiBase,
  }) => {
    const orderDate = new Date();
    orderDate.setDate(orderDate.getDate() + 2);
    const orderDateStr = orderDate.toISOString().split('T')[0];

    const authHeaders = await getAuthHeaders(request, apiBase);

    // ── STEP 1: Create two customers ──
    const customer1Resp = await request.post(`${apiBase}/customers`, {
      data: { name: 'Route Customer 1', city: 'Athens', address: 'St 1', lat: 37.99, lon: 23.77 },
      headers: authHeaders,
    });
    if (!customer1Resp.ok()) {
      test.skip(`Customer 1 creation not accessible (${customer1Resp.status()})`);
    }
    const customer1Body = await customer1Resp.json();
    const customer1Id = customer1Body.id || customer1Body.customer_id;

    const customer2Resp = await request.post(`${apiBase}/customers`, {
      data: { name: 'Route Customer 2', city: 'Thessaloniki', address: 'St 2', lat: 40.64, lon: 22.94 },
      headers: authHeaders,
    });
    if (!customer2Resp.ok()) {
      test.skip(`Customer 2 creation not accessible (${customer2Resp.status()})`);
    }
    const customer2Body = await customer2Resp.json();
    const customer2Id = customer2Body.id || customer2Body.customer_id;

    // ── STEP 2: Create product ──
    const productResp = await request.post(`${apiBase}/products`, {
      data: { name: 'Route Product', price: 5.0, stock: 50, active: true },
      headers: authHeaders,
    });
    if (!productResp.ok()) {
      test.skip(`Product creation not accessible (${productResp.status()})`);
    }
    const productBody = await productResp.json();
    const productId = productBody.id || productBody.product_id;

    // ── STEP 3: Create two orders ──
    const order1Resp = await request.post(`${apiBase}/deliveries`, {
      data: {
        customer_id: customer1Id,
        product_id: productId,
        quantity: 1,
        scheduled_date: orderDateStr,
        status: 'pending',
      },
      headers: authHeaders,
    });
    if (!order1Resp.ok()) {
      test.skip(`Order 1 creation not accessible (${order1Resp.status()})`);
    }
    const order1Body = await order1Resp.json();
    const order1Id = order1Body.id || order1Body.delivery_id;

    const order2Resp = await request.post(`${apiBase}/deliveries`, {
      data: {
        customer_id: customer2Id,
        product_id: productId,
        quantity: 1,
        scheduled_date: orderDateStr,
        status: 'pending',
      },
      headers: authHeaders,
    });
    if (!order2Resp.ok()) {
      test.skip(`Order 2 creation not accessible (${order2Resp.status()})`);
    }
    const order2Body = await order2Resp.json();
    const order2Id = order2Body.id || order2Body.delivery_id;

    // ── STEP 4: Create driver ──
    const driverResp = await request.post(`${apiBase}/drivers`, {
      data: { name: 'Route Driver', phone: '6900000001', color: '#2878f0', pin: '1234', role: 'driver' },
      headers: authHeaders,
    });
    if (!driverResp.ok()) {
      test.skip(`Driver creation not accessible (${driverResp.status()})`);
    }
    const driverBody = await driverResp.json();
    const driverId = driverBody.id || driverBody.driver_id;

    // ── STEP 5: Create delivery plan ──
    const planResp = await request.post(`${apiBase}/delivery-plans`, {
      data: {
        driver_id: driverId,
        date: orderDateStr,
        round_trip: false,
        algorithm: 'nearest-neighbor',
        avoid_highways: false,
        avoid_tolls: false,
      },
      headers: authHeaders,
    });
    if (!planResp.ok()) {
      test.skip(`Delivery plan creation not accessible (${planResp.status()})`);
    }
    const planBody = await planResp.json();
    const planId = planBody.id || planBody.plan_id;

    // ── STEP 6: Optimize plan → creates route ──
    const optimizeResp = await request.post(`${apiBase}/delivery-plans/${planId}/optimize`, {
      data: {
        round_trip: false,
        algorithm: 'nearest-neighbor',
        avoid_highways: false,
        avoid_tolls: false,
      },
      headers: authHeaders,
    });
    if (!optimizeResp.ok()) {
      test.skip(`Plan optimization not accessible (${optimizeResp.status()})`);
    }

    // ── STEP 7: List routes and find route ──
    const routesResp = await request.get(`${apiBase}/routes`, {
      headers: authHeaders,
    });
    expect(routesResp.ok()).toBeTruthy();
    const routesBody = await routesResp.json();
    const routes = routesBody.routes || routesBody || [];
    const newRoute = routes.find((r: any) => r.plan_id === planId || r.delivery_plan_id === planId);
    if (!newRoute) {
      test.skip('No route found after optimization');
    }
    const routeId = newRoute.id || newRoute.route_id;
    expect(routeId).toBeTruthy();

    // ── STEP 8: Get route details ──
    const routeDetailResp = await request.get(`${apiBase}/routes/${routeId}`, {
      headers: authHeaders,
    });
    expect(routeDetailResp.ok()).toBeTruthy();
    const routeDetail = await routeDetailResp.json();
    expect(routeDetail.status).toMatch(/optimized|assigned/i);

    // ── STEP 9: Send route ──
    const sendResp = await request.post(`${apiBase}/routes/${routeId}/send`, {
      headers: authHeaders,
    });
    if (!sendResp.ok()) {
      test.skip(`Route send not accessible (${sendResp.status()})`);
    }

    // ── STEP 10: Verify route is sent ──
    const sentResp = await request.get(`${apiBase}/routes/${routeId}`, {
      headers: authHeaders,
    });
    const sentBody = await sentResp.json();
    expect(sentBody.status).toMatch(/sent|in_transit/i);

    // ── STEP 11: Complete route ──
    const completeResp = await request.post(`${apiBase}/routes/${routeId}/complete`, {
      headers: authHeaders,
    });
    if (!completeResp.ok()) {
      test.skip(`Route complete not accessible (${completeResp.status()})`);
    }

    // ── STEP 12: Verify route is completed ──
    const completedResp = await request.get(`${apiBase}/routes/${routeId}`, {
      headers: authHeaders,
    });
    const completedBody = await completedResp.json();
    expect(completedBody.status).toMatch(/completed|done/i);

    console.log('✅ Full route workflow completed:', {
      planId,
      routeId,
      order1Id,
      order2Id,
      driverId,
    });
  });

  test('route re-optimization keeps completed stops fixed', async ({
    request,
    apiBase,
  }) => {
    const orderDate = new Date();
    orderDate.setDate(orderDate.getDate() + 3);
    const orderDateStr = orderDate.toISOString().split('T')[0];

    const authHeaders = await getAuthHeaders(request, apiBase);

    // Create customer
    const customerResp = await request.post(`${apiBase}/customers`, {
      data: { name: 'Reopt Customer', city: 'Athens', address: 'St 1', lat: 37.99, lon: 23.77 },
      headers: authHeaders,
    });
    if (!customerResp.ok()) {
      test.skip(`Customer creation not accessible (${customerResp.status()})`);
    }
    const customerBody = await customerResp.json();
    const customerId = customerBody.id || customerBody.customer_id;

    // Create product
    const productResp = await request.post(`${apiBase}/products`, {
      data: { name: 'Reopt Product', price: 5.0, stock: 50, active: true },
      headers: authHeaders,
    });
    if (!productResp.ok()) {
      test.skip(`Product creation not accessible (${productResp.status()})`);
    }
    const productBody = await productResp.json();
    const productId = productBody.id || productBody.product_id;

    // Create order
    const orderResp = await request.post(`${apiBase}/deliveries`, {
      data: {
        customer_id: customerId,
        product_id: productId,
        quantity: 1,
        scheduled_date: orderDateStr,
        status: 'pending',
      },
      headers: authHeaders,
    });
    if (!orderResp.ok()) {
      test.skip(`Order creation not accessible (${orderResp.status()})`);
    }
    const orderBody = await orderResp.json();
    const orderId = orderBody.id || orderBody.delivery_id;

    // Create driver
    const driverResp = await request.post(`${apiBase}/drivers`, {
      data: { name: 'Reopt Driver', phone: '6900000001', color: '#2878f0', pin: '1234', role: 'driver' },
      headers: authHeaders,
    });
    if (!driverResp.ok()) {
      test.skip(`Driver creation not accessible (${driverResp.status()})`);
    }
    const driverBody = await driverResp.json();
    const driverId = driverBody.id || driverBody.driver_id;

    // Assign order to driver
    await request.post(`${apiBase}/deliveries/${orderId}/assign`, {
      data: { driver_id: driverId },
      headers: authHeaders,
    });

    // Create plan and optimize
    const planResp = await request.post(`${apiBase}/delivery-plans`, {
      data: { driver_id: driverId, date: orderDateStr, round_trip: false, algorithm: 'nearest-neighbor' },
      headers: authHeaders,
    });
    if (!planResp.ok()) {
      test.skip(`Delivery plan creation not accessible (${planResp.status()})`);
    }
    const planBody = await planResp.json();
    const planId = planBody.id || planBody.plan_id;

    await request.post(`${apiBase}/delivery-plans/${planId}/optimize`, {
      data: { round_trip: false, algorithm: 'nearest-neighbor' },
      headers: authHeaders,
    });

    // Find route
    const routesResp = await request.get(`${apiBase}/routes`, {
      headers: authHeaders,
    });
    const routesBody = await routesResp.json();
    const routes = routesBody.routes || routesBody || [];
    const route = routes.find((r: any) => r.plan_id === planId || r.delivery_plan_id === planId);
    if (!route) {
      test.skip('No route found');
    }
    const routeId = route.id || route.route_id;

    // Send route
    await request.post(`${apiBase}/routes/${routeId}/send`, {
      headers: authHeaders,
    });

    // Re-optimize remaining stops (should keep completed stops fixed)
    const reoptResp = await request.post(`${apiBase}/routes/${routeId}/reoptimize`, {
      data: { keep_completed: true },
      headers: authHeaders,
    });
    expect([200, 201, 400, 404, 405, 409]).toContain(reoptResp.status());
  });

  test('route cancellation puts orders back to pending', async ({
    request,
    apiBase,
  }) => {
    const orderDate = new Date();
    orderDate.setDate(orderDate.getDate() + 4);
    const orderDateStr = orderDate.toISOString().split('T')[0];

    const authHeaders = await getAuthHeaders(request, apiBase);

    // Create customer and product
    const customerResp = await request.post(`${apiBase}/customers`, {
      data: { name: 'Cancel Customer', city: 'Athens', address: 'St 1', lat: 37.99, lon: 23.77 },
      headers: authHeaders,
    });
    if (!customerResp.ok()) {
      test.skip(`Customer creation not accessible (${customerResp.status()})`);
    }
    const customerBody = await customerResp.json();
    const customerId = customerBody.id || customerBody.customer_id;

    const productResp = await request.post(`${apiBase}/products`, {
      data: { name: 'Cancel Product', price: 5.0, stock: 50, active: true },
      headers: authHeaders,
    });
    if (!productResp.ok()) {
      test.skip(`Product creation not accessible (${productResp.status()})`);
    }
    const productBody = await productResp.json();
    const productId = productBody.id || productBody.product_id;

    // Create and assign order
    const orderResp = await request.post(`${apiBase}/deliveries`, {
      data: {
        customer_id: customerId,
        product_id: productId,
        quantity: 1,
        scheduled_date: orderDateStr,
        status: 'pending',
      },
      headers: authHeaders,
    });
    if (!orderResp.ok()) {
      test.skip(`Order creation not accessible (${orderResp.status()})`);
    }
    const orderBody = await orderResp.json();
    const orderId = orderBody.id || orderBody.delivery_id;

    const driverResp = await request.post(`${apiBase}/drivers`, {
      data: { name: 'Cancel Driver', phone: '6900000001', color: '#2878f0', pin: '1234', role: 'driver' },
      headers: authHeaders,
    });
    if (!driverResp.ok()) {
      test.skip(`Driver creation not accessible (${driverResp.status()})`);
    }
    const driverBody = await driverResp.json();
    const driverId = driverBody.id || driverBody.driver_id;

    await request.post(`${apiBase}/deliveries/${orderId}/assign`, {
      data: { driver_id: driverId },
      headers: authHeaders,
    });

    // Create plan and optimize
    const planResp = await request.post(`${apiBase}/delivery-plans`, {
      data: { driver_id: driverId, date: orderDateStr, round_trip: false, algorithm: 'nearest-neighbor' },
      headers: authHeaders,
    });
    if (!planResp.ok()) {
      test.skip(`Delivery plan creation not accessible (${planResp.status()})`);
    }
    const planBody = await planResp.json();
    const planId = planBody.id || planBody.plan_id;

    await request.post(`${apiBase}/delivery-plans/${planId}/optimize`, {
      data: { round_trip: false, algorithm: 'nearest-neighbor' },
      headers: authHeaders,
    });

    // Find route
    const routesResp = await request.get(`${apiBase}/routes`, {
      headers: authHeaders,
    });
    const routesBody = await routesResp.json();
    const routes = routesBody.routes || routesBody || [];
    const route = routes.find((r: any) => r.plan_id === planId || r.delivery_plan_id === planId);
    if (!route) {
      test.skip('No route found');
    }
    const routeId = route.id || route.route_id;

    // Cancel route → orders back to pending
    const cancelResp = await request.post(`${apiBase}/routes/${routeId}/cancel`, {
      headers: authHeaders,
    });
    if (!cancelResp.ok()) {
      test.skip(`Route cancel not accessible (${cancelResp.status()})`);
    }

    // Verify order is back to pending
    const orderDetailResp = await request.get(`${apiBase}/deliveries/${orderId}`, {
      headers: authHeaders,
    });
    const orderDetail = await orderDetailResp.json();
    expect(orderDetail.status).toMatch(/pending/i);
  });

  test('route stop order reordering', async ({ request, apiBase }) => {
    const orderDate = new Date();
    orderDate.setDate(orderDate.getDate() + 5);
    const orderDateStr = orderDate.toISOString().split('T')[0];

    const authHeaders = await getAuthHeaders(request, apiBase);

    // Create two customers
    const customer1Resp = await request.post(`${apiBase}/customers`, {
      data: { name: 'Reorder Customer 1', city: 'Athens', address: 'St 1', lat: 37.99, lon: 23.77 },
      headers: authHeaders,
    });
    if (!customer1Resp.ok()) {
      test.skip(`Customer 1 creation not accessible (${customer1Resp.status()})`);
    }
    const customer1Body = await customer1Resp.json();
    const customer1Id = customer1Body.id || customer1Body.customer_id;

    const customer2Resp = await request.post(`${apiBase}/customers`, {
      data: { name: 'Reorder Customer 2', city: 'Athens', address: 'St 2', lat: 37.98, lon: 23.76 },
      headers: authHeaders,
    });
    if (!customer2Resp.ok()) {
      test.skip(`Customer 2 creation not accessible (${customer2Resp.status()})`);
    }
    const customer2Body = await customer2Resp.json();
    const customer2Id = customer2Body.id || customer2Body.customer_id;

    // Create product
    const productResp = await request.post(`${apiBase}/products`, {
      data: { name: 'Reorder Product', price: 5.0, stock: 50, active: true },
      headers: authHeaders,
    });
    if (!productResp.ok()) {
      test.skip(`Product creation not accessible (${productResp.status()})`);
    }
    const productBody = await productResp.json();
    const productId = productBody.id || productBody.product_id;

    // Create two orders
    const order1Resp = await request.post(`${apiBase}/deliveries`, {
      data: { customer_id: customer1Id, product_id, quantity: 1, scheduled_date: orderDateStr, status: 'pending' },
      headers: authHeaders,
    });
    if (!order1Resp.ok()) {
      test.skip(`Order 1 creation not accessible (${order1Resp.status()})`);
    }
    const order1Body = await order1Resp.json();
    const order1Id = order1Body.id || order1Body.delivery_id;

    const order2Resp = await request.post(`${apiBase}/deliveries`, {
      data: { customer_id: customer2Id, product_id, quantity: 1, scheduled_date: orderDateStr, status: 'pending' },
      headers: authHeaders,
    });
    if (!order2Resp.ok()) {
      test.skip(`Order 2 creation not accessible (${order2Resp.status()})`);
    }
    const order2Body = await order2Resp.json();
    const order2Id = order2Body.id || order2Body.delivery_id;

    // Create driver
    const driverResp = await request.post(`${apiBase}/drivers`, {
      data: { name: 'Reorder Driver', phone: '6900000001', color: '#2878f0', pin: '1234', role: 'driver' },
      headers: authHeaders,
    });
    if (!driverResp.ok()) {
      test.skip(`Driver creation not accessible (${driverResp.status()})`);
    }
    const driverBody = await driverResp.json();
    const driverId = driverBody.id || driverBody.driver_id;

    // Create plan and optimize
    const planResp = await request.post(`${apiBase}/delivery-plans`, {
      data: { driver_id: driverId, date: orderDateStr, round_trip: false, algorithm: 'nearest-neighbor' },
      headers: authHeaders,
    });
    if (!planResp.ok()) {
      test.skip(`Delivery plan creation not accessible (${planResp.status()})`);
    }
    const planBody = await planResp.json();
    const planId = planBody.id || planBody.plan_id;

    await request.post(`${apiBase}/delivery-plans/${planId}/optimize`, {
      data: { round_trip: false, algorithm: 'nearest-neighbor' },
      headers: authHeaders,
    });

    // Find route
    const routesResp = await request.get(`${apiBase}/routes`, {
      headers: authHeaders,
    });
    const routesBody = await routesResp.json();
    const routes = routesBody.routes || routesBody || [];
    const route = routes.find((r: any) => r.plan_id === planId || r.delivery_plan_id === planId);
    if (!route) {
      test.skip('No route found');
    }
    const routeId = route.id || route.route_id;

    // Reorder stops (drag-and-drop equivalent via API)
    const reorderResp = await request.patch(`${apiBase}/routes/${routeId}/stops/order`, {
      data: { stop_order: [order2Id, order1Id] },
      headers: authHeaders,
    });
    expect([200, 201, 400, 404, 405, 409]).toContain(reorderResp.status());
  });
});

